const $ = selector => document.querySelector(selector);
const panel = $('#screen');
let language = 'English';
const options = ['Database design','API design','Caching','Authentication'];
const drillChoices = [
  {name: 'External merge sort', explanation: 'This approach handles data larger than memory by sorting smaller batches and merging them from disk.'},
  {name: 'In-memory quicksort', explanation: 'In-memory quicksort requires the data to fit in RAM. It does not solve this scenario’s memory limit.'},
  {name: 'Bubble sort', explanation: 'Bubble sort needs too many comparisons for 50 million records and does not address how to process data beyond available memory.'},
  {name: 'Load everything into an array', explanation: 'Loading all records into an array exceeds the available memory before sorting can begin.'}
];
const safe = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
// Role posts live only in this tab. Shared invitations carry their own details.
const rolePosts = [];
// Sample permissions are scoped to each report and cleared on refresh.
const demoCompanies = ['Cefalo', 'Meghna Labs', 'Padma Software'];
const reportAccess = new Map();
function sharingState(params) {
  const post = params.size ? readInvitation(params) : null;
  const key = post ? JSON.stringify([post.role, [...post.skills].sort(), post.requirements]) : 'sample-report';
  if (!reportAccess.has(key)) reportAccess.set(key, {company: demoCompanies[0], granted: new Set()});
  return reportAccess.get(key);
}
function sharingScreen(params) {
  const state = sharingState(params);
  const post = params.size ? readInvitation(params) : null;
  const shared = state.granted.has(state.company);
  return '<h1>Share your report with ' + safe(state.company) + '?</h1>' +
    (post ? '<p>Report for <strong>' + safe(post.role) + '</strong></p>' : '') +
    '<p class="demo-note">Prototype: sample data. No report is sent. Access changes reset on refresh.</p>' +
    '<form id="share-report"><label for="share-company">Choose a sample company</label>' +
    '<select id="share-company" name="company">' + demoCompanies.map(company =>
      '<option' + (company === state.company ? ' selected' : '') + '>' + company + '</option>').join('') + '</select>' +
    '<label class="share-consent"><input id="share-consent" type="checkbox" required' + (shared ? ' disabled' : '') +
    '> I allow ' + safe(state.company) + ' to view this report in the demo.</label>' +
    '<button id="share-submit" disabled>' + (shared ? 'Access already granted' : 'Share report') + '</button></form>' +
    '<p id="share-status" class="share-status" role="status" aria-live="polite"></p>' +
    '<section class="report-access" aria-labelledby="access-heading"><h2 id="access-heading">Companies with access</h2>' +
    (state.granted.size ? '<ul class="access-list">' + [...state.granted].map(company =>
      '<li><div><strong>' + safe(company) + '</strong><span>Sample report access</span></div>' +
      '<button type="button" data-revoke-company="' + safe(company) + '" aria-label="Revoke access for ' +
      safe(company) + '">Revoke access</button></li>').join('') + '</ul>' :
      '<p class="access-empty">No companies have access yet. Choose a company and give consent to share this sample report.</p>') +
    '</section>' + link('student', 'Done');
}
function refreshSharing(params, message, focusId) {
  panel.innerHTML = sharingScreen(params);
  $('#share-status').textContent = message;
  document.getElementById(focusId).focus({preventScroll: true});
}
const parseRoute = () => {
  const hash = location.hash.slice(1) || 'home';
  const separator = hash.indexOf('?');
  return {
    route: separator < 0 ? hash : hash.slice(0, separator),
    params: new URLSearchParams(separator < 0 ? '' : hash.slice(separator + 1))
  };
};
const invitationParams = post => {
  const params = new URLSearchParams({role: post.role});
  post.skills.forEach(skill => params.append('skill', skill));
  if (post.requirements) params.set('requirements', post.requirements);
  return params.toString();
};
const invitationUrl = post => location.href.split('#')[0] + '#invitation?' + invitationParams(post);
function readInvitation(params) {
  const name = (params.get('role') || '').trim();
  const selected = params.getAll('skill');
  if (!name || !selected.length || selected.some(skill => !options.includes(skill))) return null;
  return {role: name, skills: [...new Set(selected)], requirements: (params.get('requirements') || '').trim()};
}
const skillChips = selected => '<ul class="role-skills" aria-label="Required skills">' +
  selected.map(skill => '<li>' + safe(skill) + '</li>').join('') + '</ul>';
const roleDetails = post => skillChips(post.skills) + (post.requirements
  ? '<p class="role-requirements">' + safe(post.requirements) + '</p>' : '');

// Fictional, fixed viva results for the frontend prototype. No assessment runs here.
const defaultCandidateRole = {role: 'Backend Intern', skills: [...options], requirements: ''};
const sampleCandidates = [
  {id: '0', name: 'Irin', skills: {
    'Database design': {score: 92, observation: 'Explained a normalized schema, foreign keys, and transactions that keep booking records consistent.'},
    'Caching': {score: 86, observation: 'Described cache expiry and invalidation, including how to handle stale availability data.'},
    'API design': {score: 94, observation: 'Designed clear resource endpoints with validation, pagination, and consistent error responses.'},
    'Authentication': {score: 88, observation: 'Explained password hashing, session expiry, and role checks on protected actions.'}
  }},
  {id: '1', name: 'Omer', skills: {
    'Database design': {score: 84, observation: 'Connected schema constraints and indexes to the queries needed by the application.'},
    'Caching': {score: 66, observation: 'Proposed sensible cache expiry but needed prompting to explain invalidation after a write.'},
    'API design': {score: 88, observation: 'Explained request validation, useful status codes, and predictable resource naming.'},
    'Authentication': {score: 78, observation: 'Understood session checks but gave an incomplete explanation of revoking an active session.'}
  }},
  {id: '2', name: 'Rashik', skills: {
    'Database design': {score: 83, observation: 'Clearly explained primary keys, foreign keys, and transactions for related records.'},
    'Caching': {score: 42, observation: 'Could not explain how cached results stay correct when the underlying data changes.'},
    'API design': {score: 76, observation: 'Chose appropriate REST endpoints but left error handling and pagination partly undefined.'},
    'Authentication': {score: 58, observation: 'Distinguished login from permissions but needed prompting on checks for protected actions.'}
  }},
  {id: '3', name: 'Asshifa', skills: {
    'Database design': {score: 78, observation: 'Explained the schema and common queries, with some gaps around index trade-offs.'},
    'Caching': {score: 92, observation: 'Explained cache keys, expiry, and invalidation with a clear example of handling stale reads.'},
    'API design': {score: 82, observation: 'Defined clear resource boundaries and explained validation and consistent response shapes.'},
    'Authentication': {score: 88, observation: 'Explained role-based permissions, protected routes, and the lifecycle of a user session.'}
  }}
];
const candidateSortOptions = {highest: 'Highest match', lowest: 'Lowest match', name: 'Name A–Z'};
const candidateSort = params => Object.hasOwn(candidateSortOptions, params.get('sort')) ? params.get('sort') : 'highest';
const candidateContext = params => ['role','skill','requirements'].some(key => params.has(key))
  ? readInvitation(params) : defaultCandidateRole;
const candidateRoute = (page, post, sort = 'highest') => {
  const params = new URLSearchParams(invitationParams(post));
  params.set('sort', sort);
  return page + '?' + params.toString();
};
const overallMatch = (candidate, post) => Math.round(post.skills.reduce((total, skill) => total + candidate.skills[skill].score, 0) / post.skills.length);
const matchLevel = score => score >= 80 ? {key: 'strong', label: 'Strong', icon: '✅'}
  : score >= 50 ? {key: 'partial', label: 'Partial', icon: '⚠️'} : {key: 'weak', label: 'Weak', icon: '❌'};
const matchBar = (score, label) => '<div class="match-meter ' + matchLevel(score).key + '" role="meter" aria-label="' +
  safe(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + score + '" aria-valuetext="' + score +
  '%"><span aria-hidden="true" style="width:' + score + '%"></span></div>';
const sortedCandidates = (post, sort) => [...sampleCandidates].sort((a, b) => {
  const byName = a.name.localeCompare(b.name);
  if (sort === 'name') return byName;
  const difference = overallMatch(b, post) - overallMatch(a, post);
  return (sort === 'lowest' ? -difference : difference) || byName;
});
const candidateError = message => '<p class="kicker">Sample match reports</p><h1>This report isn’t available.</h1><p>' +
  message + '</p>' + link('employer', 'Back to employer dashboard');

function candidateList(params) {
  const post = candidateContext(params);
  if (!post) return candidateError('The role details in this link are incomplete or invalid. Open candidates from a role post again.');
  const sort = candidateSort(params);
  return '<p class="kicker">Employer workspace · Sample results</p><div class="candidates-heading"><div><h1>Meet your candidates.</h1>' +
    '<p>See how their reasoning matches the skills you need.</p></div><span class="candidate-total">4 candidates</span></div>' +
    '<section class="candidate-role-context" aria-label="Role requirements"><h2>' + safe(post.role) + '</h2>' + skillChips(post.skills) + '</section>' +
    '<div class="candidates-toolbar"><p id="candidate-results-status" role="status">4 sample results · ' + candidateSortOptions[sort] + '</p>' +
    '<label for="candidate-sort">Sort by <select id="candidate-sort">' + Object.entries(candidateSortOptions).map(([value, label]) =>
      '<option value="' + value + '"' + (value === sort ? ' selected' : '') + '>' + label + '</option>').join('') + '</select></label></div>' +
    '<div class="candidate-grid">' + sortedCandidates(post, sort).map(candidate => {
      const match = overallMatch(candidate, post);
      return '<article class="candidate-card"><div class="candidate-identity"><span class="candidate-avatar" aria-hidden="true">' + candidate.name[0] +
        '</span><div><h2>' + candidate.name + '</h2><p>Sample candidate · Viva complete</p></div></div>' +
        '<div class="candidate-overall"><div><span>Overall match</span><strong>' + match + '%</strong></div>' + matchBar(match, candidate.name + ' overall match') + '</div>' +
        '<ul class="candidate-skill-bars" aria-label="' + candidate.name + ' required skill matches">' + post.skills.map(skill =>
          '<li><div><span>' + safe(skill) + '</span><b>' + candidate.skills[skill].score + '%</b></div>' +
          matchBar(candidate.skills[skill].score, candidate.name + ' ' + skill) + '</li>').join('') + '</ul>' +
        '<a class="candidate-report-link" aria-label="View report for ' + candidate.name + '" href="#' +
        safe(candidateRoute('candidate-' + candidate.id, post, sort)) + '">View report <span aria-hidden="true">↗</span></a></article>';
    }).join('') + '</div><p class="demo-note">All candidates, scores, and observations are sample data. Overall match is the average of the required skill scores.</p>';
}

function candidateReport(id, params) {
  const post = candidateContext(params);
  if (!post) return candidateError('The role details in this link are incomplete or invalid. Open candidates from a role post again.');
  const candidate = sampleCandidates.find(candidate => candidate.id === id);
  if (!candidate) return '<p class="kicker">Sample match reports</p><h1>Candidate not found.</h1><p>Choose one of the four sample candidates to view their report.</p>' +
    link(candidateRoute('candidates', post, candidateSort(params)), 'Back to candidates');
  const match = overallMatch(candidate, post);
  return '<p class="kicker">Candidate match report · Sample report</p><div class="candidate-report-heading"><div class="candidate-identity">' +
    '<span class="candidate-avatar" aria-hidden="true">' + candidate.name[0] + '</span><div><h1>' + candidate.name + '</h1><p>Candidate for <strong>' +
    safe(post.role) + '</strong></p></div></div><span class="verification-badge">Verified · Supervised by IIT, DU</span></div>' +
    '<section class="match-summary" aria-label="Overall role match"><div><span>Overall match</span><strong>' + match + '%</strong></div>' +
    '<div><h2>How the skills line up</h2><p>Average of ' + post.skills.length + ' required skill' + (post.skills.length === 1 ? '' : 's') +
    ' for this role.</p>' + matchBar(match, candidate.name + ' overall match') + '</div></section>' +
    (post.requirements ? '<details class="candidate-requirements"><summary>Additional role requirements</summary><p class="role-requirements">' + safe(post.requirements) + '</p></details>' : '') +
    '<div class="report-skills-heading"><h2>Required skill breakdown</h2><p>✅ Strong 80–100 · ⚠️ Partial 50–79 · ❌ Weak below 50</p></div>' +
    '<div class="candidate-report-skills">' + post.skills.map(skill => {
      const result = candidate.skills[skill];
      const level = matchLevel(result.score);
      return '<section class="report-skill"><div class="report-skill-heading"><h3>' + safe(skill) + '</h3><strong>' + result.score +
        '%</strong><span class="match-level ' + level.key + '"><span aria-hidden="true">' + level.icon + '</span> ' + level.label + '</span></div>' +
        matchBar(result.score, skill + ' match') + '<p>' + safe(result.observation) + '</p></section>';
    }).join('') + '</div><p class="demo-note">Sample report · The scores, observations, and supervision badge illustrate the prototype. No actual assessment or verification has taken place.</p>' +
    link(candidateRoute('candidates', post, candidateSort(params)), '← Back to candidates');
}

const shareControls = post => '<div class="invite-share"><label>Viva invite link<input class="invite-url" readonly aria-label="Viva invite link for ' +
  safe(post.role) + '" value="' + safe(invitationUrl(post)) + '"></label><div class="role-actions">' +
  '<button type="button" data-copy-invite>Copy link</button><a class="role-secondary" href="' +
  safe('#invitation?' + invitationParams(post)) + '">Preview invitation ↗</a></div>' +
  '<p class="copy-status" role="status" aria-live="polite"></p></div>';

function employerDashboard() {
  return '<div class="employer-heading"><div><p class="kicker">Employer workspace</p><h1>Find the thinking<br>behind the skills.</h1>' +
    '<p>Define a role. Invite students to explain their work.</p></div><a class="role-primary" href="#role">+ Create role</a></div>' +
    '<div class="role-section-heading"><h2>Your role posts <span class="role-count">' + rolePosts.length + '</span></h2>' +
    '<a href="#candidates">Sample candidates ↗</a></div>' +
    (rolePosts.length ? '<div class="role-posts">' + [...rolePosts].reverse().map(post =>
      '<article class="role-post"><div class="post-byline"><span class="employer-avatar" aria-hidden="true">E</span>' +
      '<div><strong>Your employer workspace</strong><span>Viva invitation · Demo post</span></div></div>' +
      '<h2>' + safe(post.role) + '</h2>' + roleDetails(post) + '<a class="role-secondary" href="#' +
      safe(candidateRoute('candidates', post)) + '">View candidates →</a>' + shareControls(post) + '</article>').join('') + '</div>' :
      '<section class="roles-empty"><span class="empty-role-icon" aria-hidden="true">＋</span><h2>Your next hire starts with a role.</h2>' +
      '<p>Add the skills you’re looking for, then share a viva invitation with students.</p><a class="role-primary" href="#role">Create your first role</a></section>') +
    '<p class="demo-note">Frontend demo · Posts stay in this tab until refresh. Copy an invite to share it.</p>' +
    '<div class="employer-account"><a href="#login">Switch role</a><a href="#home">Log out</a></div>';
}

function roleForm() {
  return '<p class="kicker">A role, a few skills, a conversation</p><h1>Who are you looking for?</h1>' +
    '<p class="role-intro">Give students a clear picture of the role before their viva.</p><form id="role">' +
    '<label for="role-name">Role name <span class="field-hint">Required</span></label>' +
    '<input id="role-name" name="role" required maxlength="100" placeholder="e.g. Backend Intern" aria-describedby="role-error">' +
    '<fieldset class="skill-picker" aria-describedby="skills-hint role-error"><legend>Required skills</legend>' +
    '<p id="skills-hint">Choose at least one skill for this role.</p><div class="skill-options">' +
    options.map(skill => '<label><input type="checkbox" name="skill" value="' + skill + '"><span>' + skill + '</span></label>').join('') +
    '</div></fieldset><label for="role-requirements">Additional requirements <span class="field-hint">Optional</span></label>' +
    '<textarea id="role-requirements" name="requirements" maxlength="1000" placeholder="What should students know? For example: comfortable with REST APIs and SQL."></textarea>' +
    '<p id="role-error" class="form-error" role="alert"></p><div class="role-actions"><button>Generate invite link →</button>' +
    '<a class="role-secondary" href="#employer">Cancel</a></div></form><p class="demo-note">Demo only · Generating a link also adds a post to your employer dashboard.</p>';
}

function invitationScreen(params) {
  const post = readInvitation(params);
  if (!post) return '<p class="kicker">Viva invitation</p><h1>This invitation is incomplete.</h1>' +
    '<p>The role name or required skills are missing or invalid. Ask the employer to copy the full invite link.</p>' + link('home', 'Return home');
  return '<span class="invitation-badge">You’re invited</span><p class="kicker">Role-based viva · Frontend demo</p>' +
    '<h1>' + safe(post.role) + '</h1><p>Show the thinking behind your code.</p><h2>What the employer is looking for</h2>' +
    roleDetails(post) + '<div class="invitation-next"><h2>Your next step</h2><p>Preview a technical viva where you explain the decisions behind your work.</p>' +
    link('verified?' + invitationParams(post), 'Continue to demo viva →') + '</div>' +
    '<p class="demo-note">This is a sample invitation. No application or answer is sent to an employer.</p>';
}

async function copyInvite(button) {
  const container = button.closest('.invite-share');
  const input = container.querySelector('.invite-url');
  const status = container.querySelector('.copy-status');
  try {
    await navigator.clipboard.writeText(input.value);
    button.textContent = 'Copied!';
    status.textContent = 'Link copied. Share it by email, WhatsApp, or anywhere you like.';
  } catch {
    input.focus();
    input.select();
    button.textContent = 'Copy link';
    status.textContent = 'Copy the selected link using Ctrl+C, ⌘C, or your device’s Copy action.';
  }
}

// Sample data for the static mockup. The code below is display text, not project code.
const sampleCode = {
  schema: ['server/db/schema.sql', [
    '-- One row per confirmed booking',
    'CREATE TABLE bookings (',
    '  id         SERIAL PRIMARY KEY,',
    '  user_id    INT NOT NULL REFERENCES users(id),',
    '  room_id    INT NOT NULL REFERENCES rooms(id),',
    '  starts_at  TIMESTAMPTZ NOT NULL,',
    '  UNIQUE (room_id, starts_at)',
    ');'
  ]],
  pool: ['server/db.js', [
    "import pg from 'pg';",
    '',
    '// Shared connection pool for every request',
    'export const pool = new pg.Pool({ max: 10 });'
  ]]
};
const vivaQuestion = 'Why did you choose PostgreSQL over MongoDB here?';
const banglaSwitch = '<span lang="bn">আর unique constraint থাকায় database নিজেই double booking আটকে দেয়, তাই app-এ আলাদা check লিখতে হয়নি।</span>';
const feedback = {
  skills: [['Alternatives',8,'Strong'],['Trade-offs',7,'Strong'],['Scale',4,'Weak'],['Security',6,'Partial'],['AI judgement',7,'Partial']],
  moments: [
    {level:'strong', label:'Strong · Alternatives', title:'Used a unique constraint so the database itself blocks double bookings', time:'00:06',
     ask:vivaQuestion, quote:'Bookings need strict consistency: one room, one slot, one booking. '+banglaSwitch, code:'schema', line:7},
    {level:'weak', label:'Weak · Scale', title:'Missed the real bottleneck when traffic grows 100×', time:'05:12',
     ask:'Traffic grows 100×. What breaks first?', quote:'We’d add more servers behind a load balancer.', code:'pool', line:4}
  ],
  strongAnswer: [
    'The pool allows only 10 database connections, so requests start queuing there long before the servers run out.',
    'Connection pooling with PgBouncer, or tuning <code>max</code> to what PostgreSQL can handle.',
    'An index on <code>(room_id, starts_at)</code> so availability checks stay fast as bookings grow.',
    'Caching room availability, since reads far outnumber bookings.',
    'A load test to find the real limit instead of guessing.'
  ]
};
const codeBlock = (key, marked) => {
  const [file, lines] = sampleCode[key];
  return '<figure class="code-panel"><figcaption>'+file+'</figcaption><pre>'+
    lines.map((line, i) => '<span class="code-line'+(marked.includes(i+1)?' marked':'')+'"><span class="ln">'+(i+1)+'</span>'+safe(line)+'</span>').join('')+
    '</pre></figure>';
};
const micIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1 M12 19v3"/></svg>';
let timer;
const link = (route,label) => '<a class="choice" href="#'+route+'">'+label+'</a>';
const go = route => { location.hash = route; };
const field = (label,type='text') => '<label>'+label+'<input type="'+type+'" required autocomplete="off"></label>';

function account(kind,signup) {
  const title = kind === 'student' ? 'Student' : 'Employer';
  return '<h1>'+title+' '+(signup?'sign up':'login')+'</h1><p>Demo only. Use made-up details.</p><form id="account">'+
    (signup ? field('Full name')+field(kind==='student'?'University':'Company') : '')+
    field('Email','email')+field('Password','password')+
    '<button>'+(signup?'Create demo account':'Log in')+'</button></form>'+
    link(kind,'Continue with demo account')+
    link((signup?'login-':'signup-')+kind,signup?'Already registered? Log in':'Create an account')+
    (signup?'':link('reset-'+kind,'Forgot password?'))+link('login','Switch role');
}

function content(route, params = new URLSearchParams()) {
  const [page,arg] = route.split('-');
  switch(page) {
    case 'login': return arg ? account(arg,false) : '<h1>Log in</h1>'+link('login-student','Student →')+link('login-employer','Employer →');
    case 'signup': return account(arg,true);
    case 'reset': return '<h1>Reset password</h1><p>Preview the reset flow with a sample email.</p><form id="reset">'+field('Email','email')+'<button>Request reset link</button></form>'+link('login-'+arg,'Back to login');
    case 'employer': return employerDashboard();
    case 'role': return roleForm();
    case 'invite': {
      const post = rolePosts.find(post => post.id === params.get('id'));
      if (!post) return '<h1>This demo post is no longer in this tab.</h1><p>Refreshing clears local posts. Previously copied invitations still work.</p>'+link('role','Create a role');
      return '<span class="invitation-badge">✓ Ready to share</span><p class="kicker">Your role post has been created</p><h1>'+safe(post.role)+'</h1>'+roleDetails(post)+
        shareControls(post)+'<p class="demo-note">Send this link to students by email, WhatsApp, or any channel you prefer.</p>'+link('employer','Back to dashboard');
    }
    case 'invitation': return invitationScreen(params);
    case 'candidates': return candidateList(params);
    case 'candidate': return candidateReport(route.slice('candidate-'.length), params);
    case 'mock': return '<div class="viva-head"><p class="kicker">Mock viva · Practice</p>'+
      '<span class="q-count">Question 3 of 8</span><span class="steps" aria-hidden="true">'+'<i class="done"></i>'.repeat(3)+'<i></i>'.repeat(5)+'</span>'+
      '<span class="chip" id="viva-timer" role="timer" aria-label="Time elapsed">06:24</span><span class="chip">'+language+'</span></div>'+
      '<div class="viva"><div class="viva-main"><p class="ai-label">AI interviewer asks</p><h1>'+vivaQuestion+'</h1>'+
      '<ol class="transcript" aria-label="Transcript">'+
        '<li class="turn ai"><span class="who">AI · 00:00</span><p>'+vivaQuestion+'</p></li>'+
        '<li class="turn student"><span class="who">You · 00:06</span><p>Bookings need strict consistency: one room, one slot, one booking. '+banglaSwitch+'</p><span class="switch-tag">Switched to Bangla · no effect on score</span></li>'+
        '<li class="turn devil"><span class="who">Devil’s advocate · 00:41</span><p>But MongoDB would make schema changes easier. Why not?</p></li>'+
      '</ol><div class="viva-controls"><button class="mic" type="button" aria-pressed="false">'+micIcon+'<span>Tap to answer</span></button>'+
      '<a class="choice finish" href="#report">Finish viva → See feedback</a></div></div>'+
      '<aside class="viva-code" aria-label="Related code">'+codeBlock('schema',[4,5,6,7])+'<p class="code-note">The AI is asking about lines 4–7.</p></aside></div>';
    case 'report': return '<p class="kicker">Feedback report · Mock viva · Practice, private to you</p>'+
      '<h1>Clear reasoning about your data. Scale needs work.</h1>'+
      '<h2>Score per skill</h2><ul class="skills">'+feedback.skills.map(([name,score,level])=>
        '<li class="'+level.toLowerCase()+'"><span class="skill-name">'+name+'</span><span class="bar" role="img" aria-label="'+score+' out of 10"><i style="width:'+score*10+'%"></i></span>'+
        '<b>'+score+'/10</b><span class="lvl">'+level+'</span></li>').join('')+'</ul>'+
      '<h2>Key moments</h2><p class="hint">Open a moment to see your answer and the code it refers to.</p>'+feedback.moments.map((m,i)=>
        '<details class="moment '+m.level+'"'+(i?' open':'')+'><summary><span class="moment-label">'+m.label+'</span><span class="moment-title">'+m.title+'</span>'+
        '<span class="moment-chips"><span class="chip">Transcript '+m.time+'</span><span class="chip">'+sampleCode[m.code][0]+' · line '+m.line+'</span></span></summary>'+
        '<div class="moment-body"><p class="moment-ask"><b>AI:</b> '+m.ask+'</p><blockquote><b>You:</b> '+m.quote+'</blockquote>'+codeBlock(m.code,[m.line])+'</div></details>').join('')+
      '<section class="strong-answer"><h2>A strong answer would cover…</h2><p>For “'+feedback.moments[1].ask+'”</p><ul>'+
        feedback.strongAnswer.map(x=>'<li>'+x+'</li>').join('')+'</ul></section>'+
      '<a class="choice practise" href="#drills">Practise this weakness →</a>';
    case 'practice': return '<h1>Practice arena</h1><p>Explore brain-drain</p>'+['React','Node.js','PostgreSQL'].map((x,i)=>'<details><summary>'+x+'</summary><p>'+['How would you handle a failed booking in the interface?','How does the API handle simultaneous requests?','Which constraint prevents duplicate bookings?'][i]+'</p><textarea aria-label="Practice answer" placeholder="Explain your approach"></textarea></details>').join('');
    case 'drills': return '<p class="target-tag">Targets your weak area: Scale · from your mock viva</p><h1>How would you sort 50 million records that exceed available memory?</h1>' +
      '<form id="drill"><fieldset class="drill-options"><legend>Choose an approach</legend>' + drillChoices.map((choice, index) =>
        '<label><input required type="radio" name="method" value="' + index + '"> ' + choice.name + '</label>').join('') +
      '</fieldset><label for="drill-reason">Why?<textarea id="drill-reason" name="reason" required aria-describedby="drill-hint"></textarea></label>' +
      '<p id="drill-hint" class="demo-note">Explain how your approach handles the memory limit. This demo compares your choice with a sample explanation; it does not grade your writing.</p>' +
      '<button>Compare reasoning</button></form><section id="drill-feedback" class="drill-feedback" aria-labelledby="drill-result" hidden></section>';
    case 'verified': return '<h1>Verified viva</h1>' +
      (params.size ? '<p>Assessment for <strong>' + safe(readInvitation(params).role) + '</strong></p>' : '') +
      '<p>Enter the OTP sent to your proctor. Your proctor will provide the code when you’re ready to begin.</p>' +
      '<h2>Assessment rules</h2><ul><li><strong>Timed:</strong> complete the viva within the session time limit.</li>' +
      '<li><strong>One attempt:</strong> submit your answers in a single session.</li>' +
      '<li><strong>No retries:</strong> you cannot restart a submitted assessment.</li></ul>' +
      '<p class="demo-note" id="proctor-demo">Prototype: sample data. No OTP is sent. Use demo code <strong>123456</strong>. ' +
      'The time limit and attempt restrictions are illustrative and are not enforced in this demo.</p>' +
      '<form id="otp"><label for="proctor-code">Proctor OTP<input id="proctor-code" name="proctorCode" required ' +
      'pattern="123456" inputmode="numeric" autocomplete="one-time-code" maxlength="6" ' +
      'aria-describedby="proctor-demo" title="Use demo code 123456"></label><button>Open sample session</button></form>';
    case 'session': return (params.size ? '<p class="kicker">'+safe(readInvitation(params).role)+'</p>' : '')+'<h1>Explain one design decision you would reconsider.</h1><p>Sample session · Your answer stays in this demo.</p><form id="session"><textarea required aria-label="Your answer"></textarea><button>Finish sample session</button></form>';
    case 'share': return sharingScreen(params);
    default: return link('home','Return home');
  }
}

function render(){
  document.querySelector(".account-menu").open = false;
  const {route, params} = parseRoute();
  const sortFocused = route === 'candidates' && document.activeElement?.id === 'candidate-sort';
  const reportContext = route.startsWith('candidate-') ? candidateContext(params) : null;
  $('#flow').classList.toggle('auth-page', /^(login|signup|reset)(-|$)/.test(route));
  $('#flow').classList.toggle('wide', route==='mock');
  $('#flow').classList.toggle('medium', route==='report');
  $('#flow').classList.toggle('employer-page', ['employer','role','invite','invitation','candidates'].includes(route) || route.startsWith('candidate-'));
  $('#flow').classList.toggle('candidate-page', route === 'candidates' || route.startsWith('candidate-'));
  $('#landing').classList.toggle('hidden',route!=='home');
  $('#student').classList.toggle('hidden',route!=='student');
  $('#flow').classList.toggle('hidden',['home','student'].includes(route));
  const back=reportContext?'candidates':route==='invitation'||/^(login|signup|reset|employer)/.test(route)?'home':/^(role|invite|candidate)/.test(route)?'employer':'student';
  $('#return').href='#'+(reportContext ? candidateRoute('candidates', reportContext, candidateSort(params)) : back);
  const backLink = $('#return');
  const label = {home:'Home',student:'Student dashboard',employer:'Employer dashboard',candidates:'All candidates'}[back];
  backLink.title = label;
  backLink.setAttribute('aria-label',label);
  backLink.innerHTML = back === 'home'
    ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/></svg>'
    : label;
  const invalidViva = ['verified','session','share'].includes(route) && params.size && !readInvitation(params);
  panel.innerHTML=['home','student'].includes(route)?'':invalidViva ? invitationScreen(params) : content(route, params);
  const focusTarget = panel.querySelector(sortFocused ? '#candidate-sort' : 'h1');
  if (focusTarget) {
    if (!sortFocused) focusTarget.tabIndex = -1;
    focusTarget.focus({preventScroll:true});
  }
  clearInterval(timer);
  if(route==='mock'){
    let seconds=6*60+24;
    timer=setInterval(()=>{
      seconds++;
      $('#viva-timer').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
    },1000);
  }
  window.scrollTo(0,0);
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-revoke-company')) {
    const {route, params} = parseRoute();
    if (route !== 'share') return;
    const company = b.dataset.revokeCompany;
    sharingState(params).granted.delete(company);
    refreshSharing(params, 'Demo access revoked for ' + company + '.', 'share-company');
  }
  else if(b.hasAttribute('data-copy-invite')) { copyInvite(b); }
  else if(b.matches('.mic')){
    const listening=b.getAttribute('aria-pressed')!=='true';
    b.setAttribute('aria-pressed',listening);
    b.querySelector('span').textContent=listening?'Listening… tap to stop':'Tap to answer';
  }
  else if(b.matches('.login-trigger'))go('login');
  else if(b.dataset.nav)go(b.closest('#landing')?'login-'+b.dataset.nav:b.dataset.nav);
  else if(b.dataset.action)go(b.dataset.action);
  else if(b.dataset.language){
    language=b.dataset.language;
    document.querySelectorAll('[data-language]').forEach(x=>{
      x.classList.toggle('selected',x===b);
      x.setAttribute('aria-pressed',x===b);

    });

  }
});
panel.addEventListener('input', event => {
  if (!event.target.closest('#drill')) return;
  $('#drill-reason').setCustomValidity('');
  $('#drill-feedback').hidden = true;
  $('#drill button').textContent = 'Compare reasoning';
});
panel.addEventListener('change', event => {
  if (event.target.id === 'share-company') {
    const {params} = parseRoute();
    sharingState(params).company = event.target.value;
    refreshSharing(params, '', 'share-company');
    return;
  }
  if (event.target.id === 'share-consent') {
    $('#share-submit').disabled = !event.target.checked;
    return;
  }
  if (event.target.id !== 'candidate-sort') return;
  const {params} = parseRoute();
  const post = candidateContext(params);
  if (post) go(candidateRoute('candidates', post, event.target.value));
});
panel.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  const {route, params} = parseRoute();
  const arg=route.split('-')[1];
  const vivaSuffix = params.size ? '?' + params.toString() : '';
  const data=new FormData(form);
  switch(form.id){
    case 'share-report': {
      const state = sharingState(params);
      if (!$('#share-consent').checked || !demoCompanies.includes(data.get('company'))) break;
      state.granted.add(data.get('company'));
      refreshSharing(params, 'Demo access granted to ' + data.get('company') + '. No report was sent.', 'share-company');
      break;
    }
    case 'account': form.reset();go(arg);break;
    case 'reset': form.textContent='This is where a reset email would be sent. No email was sent.';break;
    case 'role': {
      const name = data.get('role').trim();
      const selected = data.getAll('skill');
      const error = $('#role-error');
      $('#role-name').removeAttribute('aria-invalid');
      form.querySelector('fieldset').removeAttribute('aria-invalid');
      if (!name) {
        error.textContent = 'Enter a role name, such as Backend Intern.';
        $('#role-name').setAttribute('aria-invalid', 'true');
        $('#role-name').focus();
        break;
      }
      if (!selected.length) {
        error.textContent = 'Choose at least one required skill.';
        form.querySelector('fieldset').setAttribute('aria-invalid', 'true');
        form.querySelector('[name="skill"]').focus();
        break;
      }
      const post = {id: String(rolePosts.length + 1), role: name, skills: selected, requirements: data.get('requirements').trim()};
      rolePosts.push(post);
      go('invite?id=' + post.id);
      break;
    }
    case 'drill': {
      const reason = data.get('reason').trim();
      if (!reason) {
        $('#drill-reason').setCustomValidity('Explain why you chose this approach.');
        $('#drill-reason').reportValidity();
        break;
      }
      const choice = drillChoices.find((choice, index) => String(index) === data.get('method'));
      if (!choice) break;
      const correct = choice === drillChoices[0];
      const result = $('#drill-feedback');
      result.innerHTML = '<h2 id="drill-result" tabindex="-1">' + (correct ? 'Correct choice: external merge sort' : 'Reconsider your approach') +
        '</h2><p><strong>Your choice:</strong> ' + choice.name + '</p><p>' + choice.explanation + '</p>' +
        '<h3>Why external merge sort fits</h3><p>Read batches that fit in memory, sort each batch, and write it to disk. ' +
        'Then merge the sorted batches using limited memory. The trade-off is extra disk I/O and temporary storage.</p>' +
        '<h3>Your reasoning</h3><p class="drill-reasoning"></p><h3>Compare your explanation</h3>' +
        '<p>Did you explain the memory limit, sorting in batches, merging, and the disk I/O trade-off? ' +
        'Compare those points with your answer, then revise it if anything is missing.</p>';
      result.querySelector('.drill-reasoning').textContent = reason;
      result.hidden = false;
      form.querySelector('button').textContent = 'Compare again';
      $('#drill-result').focus({preventScroll: true});
      result.scrollIntoView({block: 'nearest'});
      break;
    }
    case 'otp':go('session'+vivaSuffix);break;
    case 'session':go('share'+vivaSuffix);break;
  }
});
window.addEventListener('hashchange',render);
render();
