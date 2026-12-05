// Static demo only. All repositories, interviews and assessments below are samples.
// No network requests, browser storage, microphone access or AI integrations.
const $ = selector => document.querySelector(selector);
const panel = $('#screen');
const safe = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const link = (route, label, style = 'button') => `<a class="${style}" href="#${safe(route)}">${label}</a>`;
const words = (English, Bangla, Mixed) => ({English, Bangla, Mixed});
const languages = ['English', 'Bangla', 'Mixed'];
const languageLabel = value => value === 'Bangla' ? 'বাংলা' : value === 'Mixed' ? 'Bangla + English' : 'English';
const languageTag = value => value === 'Bangla' ? 'bn' : value === 'Mixed' ? 'bn' : 'en';
const selectOptions = (values, selected) => values.map(([value, label]) => `<option value="${safe(value)}"${value === selected ? ' selected' : ''}>${safe(label)}</option>`).join('');
const skills = ['Database design', 'API design', 'Caching', 'Authentication'];
const chips = values => `<ul class="skill-chips">${values.map(value => `<li>${safe(value)}</li>`).join('')}</ul>`;
const level = score => score >= 80 ? 'strong' : score >= 50 ? 'partial' : 'weak';
const meter = (score, label) => `<div class="meter ${level(score)}" role="meter" aria-label="${safe(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${score}"><span style="width:${score}%"></span></div>`;
const sampleSource = [
  "const slotKey = room.id + ':' + selectedTime;",
  'const canBook = availableSlots.includes(slotKey);',
  '',
  'if (!canBook) {',
  "  showMessage('Choose another time slot.');",
  '}'
].join('\n');
const sampleCode = `<figure class="code-panel"><figcaption>Sample only · src/booking.js</figcaption><pre><code>${safe(sampleSource)}</code></pre></figure>`;

const companies = [
  {id: 'meghna', name: 'Meghna Labs', tagline: 'Reliable products, clear trade-offs.', priorities: ['Data consistency and dependable APIs', 'Explaining alternatives before choosing', 'Practical failure handling'], focus: 'Database design'},
  {id: 'padma', name: 'Padma Software', tagline: 'Make it work. Then make it scale.', priorities: ['Finding bottlenecks with evidence', 'Caching and performance trade-offs', 'Knowing what changes at higher traffic'], focus: 'Caching'},
  {id: 'jamuna', name: 'Jamuna Digital', tagline: 'Build trust into every interaction.', priorities: ['Secure access and permissions', 'Clear API boundaries', 'Explaining decisions from the user’s perspective'], focus: 'Authentication'}
];
const roles = [
  {id: 'backend', name: 'Backend Intern', skills: [...skills], requirements: 'Explain your choices using a small booking project. Focus on reasoning and practical trade-offs.', seeded: true},
  {id: 'api', name: 'API Engineer', skills: ['API design', 'Authentication'], requirements: 'Design predictable interfaces and explain how permissions are checked.', seeded: true}
];
const practiceRoles = ['Backend Intern', 'Backend Engineer'];

// Each prompt and sample answer has its own authored language variants.
const questionBank = {
  'Database design': {
    skill: 'Database design',
    prompt: words('Your booking project shows available time slots. How would you prevent two people from booking the same slot?', 'আপনার বুকিং প্রজেক্টে খালি সময় দেখানো হয়। দুজন যেন একই সময়ে একই স্লট বুক করতে না পারেন, সেটা কীভাবে নিশ্চিত করবেন?', 'আপনার booking project-এ দুজন একসঙ্গে একই slot book করলে কী হবে? Data consistency কীভাবে রাখবেন?'),
    answer: words('The availability check in the interface helps the user, but it cannot prevent simultaneous bookings. I would enforce one booking per room and time slot with a database constraint and handle a conflict with a clear message.', 'ইন্টারফেসে খালি সময় দেখালেও একই সঙ্গে দুজন বুক করতে পারেন। তাই রুম ও সময়ের জন্য ডেটাবেসে একক বুকিংয়ের নিয়ম রাখব। সংঘর্ষ হলে ব্যবহারকারীকে অন্য সময় বেছে নিতে বলব।', 'Frontend-এর check একা যথেষ্ট না। Database-এ room আর time slot-এর ওপর unique constraint রাখব, যাতে double booking না হয়। Conflict হলে user-কে অন্য slot বেছে নিতে বলব।'),
    followup: words('How would you test two requests arriving at exactly the same time?', 'ঠিক একই সময়ে দুটি অনুরোধ এলে আপনার সমাধান কাজ করে কি না, কীভাবে পরীক্ষা করবেন?', 'একই সময়ে দুইটা request এলে constraint কাজ করছে কি না কীভাবে test করবেন?'),
    deeper: words('I would send concurrent requests for the same slot and assert that only one booking succeeds. I would also test the conflict response and whether the interface refreshes availability.', 'একই স্লটের জন্য একসঙ্গে দুটি অনুরোধ পাঠিয়ে দেখব কেবল একটি বুকিং সফল হয় কি না। অন্য অনুরোধে সঠিক বার্তা আসে এবং ইন্টারফেসের তথ্য হালনাগাদ হয় কি না, সেটাও পরীক্ষা করব।', 'একই slot-এর জন্য concurrent requests চালাব। একটা success আর অন্যটা conflict হওয়া উচিত। UI availability refresh করছে কি না সেটাও check করব।')
  },
  'API design': {
    skill: 'API design',
    prompt: words('How would you design the booking request and explain a failed booking to the interface?', 'বুকিংয়ের অনুরোধ কীভাবে সাজাবেন এবং বুকিং ব্যর্থ হলে ইন্টারফেসকে কী তথ্য জানাবেন?', 'Booking API-এর request কেমন হবে? Booking fail করলে frontend-কে কী response দেবেন?'),
    answer: words('I would use a booking resource with a room, time slot, and authenticated user. I would validate inputs and return a consistent error shape, distinguishing an unavailable slot from an invalid request.', 'বুকিংয়ের অনুরোধে রুম, সময় ও লগইন করা ব্যবহারকারীর পরিচয় থাকবে। ভুল তথ্য ও ইতিমধ্যে বুক হওয়া স্লটের জন্য আলাদা, পরিষ্কার বার্তা দেব। সব ত্রুটির তথ্য একই কাঠামোতে রাখব।', 'Booking request-এ room আর slot থাকবে; user identity session থেকে আসবে। Input validate করব। Invalid input আর unavailable slot-এর জন্য আলাদা status, কিন্তু consistent error format রাখব।'),
    followup: words('What happens if a user retries after a slow response and the first request already succeeded?', 'প্রথম অনুরোধ সফল হলেও উত্তর আসতে দেরি হলে ব্যবহারকারী আবার চেষ্টা করতে পারেন। তখন কী করবেন?', 'Slow response দেখে user retry করল, কিন্তু first request success হয়েছে। Duplicate booking কীভাবে ঠেকাবেন?'),
    deeper: words('I would give retries the same request identifier so they resolve to the original result. The interface should show a pending state and fetch the confirmed result instead of creating another booking.', 'আবার পাঠানো অনুরোধে একই শনাক্তকারী রাখব, যাতে আগের ফলই পাওয়া যায়। ইন্টারফেসে অপেক্ষার অবস্থা দেখাব এবং নতুন বুকিং তৈরির বদলে নিশ্চিত ফলটি দেখাব।', 'Retry-তে same idempotency key ব্যবহার করব, যেন আগের result ফেরত আসে। UI pending state দেখাবে; নতুন booking তৈরি করবে না।')
  },
  'Caching': {
    skill: 'Caching',
    prompt: words('Which booking data would you cache, and how would you avoid showing stale availability?', 'বুকিংয়ের কোন তথ্য ক্যাশে রাখবেন? পুরোনো তথ্যের কারণে ভুল খালি সময় দেখানো কীভাবে কমাবেন?', 'Booking project-এর কোন data cache করবেন? Stale availability কীভাবে handle করবেন?'),
    answer: words('I would cache room descriptions and short-lived availability reads. A confirmed booking should invalidate related availability entries. The final booking decision must use the authoritative data, not the cached display.', 'রুমের বিবরণ ও অল্প সময়ের জন্য খালি স্লটের তথ্য ক্যাশে রাখব। বুকিং নিশ্চিত হলে সংশ্লিষ্ট ক্যাশ মুছে দেব। শেষ সিদ্ধান্ত নেওয়ার সময় মূল ডেটাবেসের তথ্যই ব্যবহার করব।', 'Room details আর short-lived availability cache করব। Booking confirm হলে related cache invalidate করব। Final booking check অবশ্যই source of truth থেকে হবে, cached UI থেকে না।'),
    followup: words('Traffic grows tenfold. What would you measure before adding more servers?', 'ট্রাফিক দশ গুণ বাড়লে আরও সার্ভার যোগ করার আগে কী পরিমাপ করবেন?', 'Traffic 10× হলে server বাড়ানোর আগে কোন metrics দেখবেন?'),
    deeper: words('I would measure latency, database query time, connection usage, and cache hit rate. I would run a load test, identify the actual bottleneck, and compare improvements with the added cost and invalidation complexity.', 'উত্তরের সময়, ডেটাবেসের কুয়েরির সময়, সংযোগের ব্যবহার ও ক্যাশ কতবার কাজে লাগছে তা মাপব। চাপ দিয়ে পরীক্ষা করে আসল বাধা খুঁজব। খরচ ও ক্যাশ হালনাগাদের জটিলতাও বিবেচনা করব।', 'Latency, query time, connection usage আর cache hit rate দেখব। Load test করে bottleneck বের করব, তারপর cost আর invalidation complexity মাথায় রেখে change করব।')
  },
  'Authentication': {
    skill: 'Authentication',
    prompt: words('A user changes a booking ID in the URL. How would you prevent access to someone else’s booking?', 'ঠিকানায় বুকিংয়ের পরিচিতি বদলে দিলে অন্যের বুকিং দেখা বা বদলানো কীভাবে আটকাবেন?', 'User URL-এ booking ID বদলে দিল। অন্যের booking access করা কীভাবে prevent করবেন?'),
    answer: words('Being logged in is not enough. Every protected operation must check that the booking belongs to the current user or that the user has an explicit permitted role. Hiding a button in the interface does not enforce access.', 'শুধু লগইন থাকলেই হবে না। প্রতিটি সুরক্ষিত কাজের আগে বুকিংটি ব্যবহারকারীর নিজের কি না অথবা তাঁর অনুমতি আছে কি না যাচাই করতে হবে। কেবল বোতাম লুকিয়ে রাখলে নিরাপত্তা নিশ্চিত হয় না।', 'Login থাকলেই permission থাকে না। প্রতিটি protected action-এ ownership বা allowed role check করতে হবে। Frontend-এ button hide করলেই access control হয় না।'),
    followup: words('How would you test the boundary between a regular user and an administrator?', 'সাধারণ ব্যবহারকারী ও প্রশাসকের অনুমতির সীমা কীভাবে পরীক্ষা করবেন?', 'Regular user আর admin-এর permissions boundary কীভাবে test করবেন?'),
    deeper: words('I would test the same operation as the owner, another user, an administrator, and a logged-out visitor. Each case should match the documented permission rules, including direct requests that bypass the interface.', 'মালিক, অন্য ব্যবহারকারী, প্রশাসক ও লগআউট থাকা অবস্থায় একই কাজ পরীক্ষা করব। ইন্টারফেস এড়িয়ে সরাসরি অনুরোধ পাঠালেও অনুমতির নিয়ম ঠিকমতো মানা হচ্ছে কি না দেখব।', 'Owner, অন্য user, admin আর logged-out visitor হিসেবে same operation test করব। UI bypass করে direct request দিলেও permission rules enforce হওয়া চাই।')
  }
};
const companyQuestions = {
  meghna: {
    skill: 'Reasoning and alternatives',
    prompt: words('Meghna Labs sample: Why choose a relational database for this booking project? What alternative did you consider?', 'মেঘনা ল্যাবসের নমুনা প্রশ্ন: এই বুকিং প্রজেক্টের জন্য সম্পর্কভিত্তিক ডেটাবেস কেন বেছে নেবেন? অন্য কী বিকল্প ভেবেছেন?', 'Meghna Labs sample: Booking project-এ relational database কেন? কোন alternative consider করেছেন?'),
    answer: words('Bookings have related users, rooms, and time slots. Transactions and constraints make consistency easier to express. A document database could be useful for flexible content, but I would weigh that flexibility against the booking rules.', 'বুকিংয়ে ব্যবহারকারী, রুম ও সময়ের মধ্যে সম্পর্ক থাকে। লেনদেন ও নিয়ম দিয়ে তথ্যের সামঞ্জস্য রাখা সহজ হয়। পরিবর্তনশীল বিষয়বস্তুর জন্য নথিভিত্তিক ডেটাবেস কাজে লাগতে পারে, তবে বুকিংয়ের নিয়মের সঙ্গে তার সুবিধা তুলনা করব।', 'User, room আর slot related, তাই transactions আর constraints সুবিধা দেয়। Flexible content-এর জন্য document database ভাবা যায়, কিন্তু booking consistency-এর trade-off দেখেই choose করব।')
  },
  padma: {
    skill: 'Performance trade-offs',
    prompt: words('Padma Software sample: The availability page becomes slow at peak time. What would you investigate first?', 'পদ্মা সফটওয়্যারের নমুনা প্রশ্ন: ব্যস্ত সময়ে খালি স্লটের পাতা ধীর হয়ে যায়। প্রথমে কী খুঁজে দেখবেন?', 'Padma Software sample: Peak time-এ availability page slow। প্রথমে কী investigate করবেন?'),
    answer: words('I would trace a slow request and measure database time before adding infrastructure. I would check repeated queries, missing indexes, and connection limits, then test whether caching improves the measured bottleneck.', 'একটি ধীর অনুরোধের পথ দেখে ডেটাবেসে কত সময় যাচ্ছে তা মাপব। একই কুয়েরি বারবার হচ্ছে কি না, সূচক আছে কি না ও সংযোগের সীমা দেখব। তারপর ক্যাশ সত্যিই সমস্যাটি কমায় কি না পরীক্ষা করব।', 'আগে slow request trace করব। Query time, missing indexes, repeated calls আর connection limits দেখব। Bottleneck confirm করে cache বা অন্য optimization test করব।')
  },
  jamuna: {
    skill: 'Secure product thinking',
    prompt: words('Jamuna Digital sample: How should the booking interface behave when a user’s session expires halfway through?', 'যমুনা ডিজিটালের নমুনা প্রশ্ন: বুকিংয়ের মাঝখানে ব্যবহারকারীর লগইনের মেয়াদ শেষ হলে ইন্টারফেস কীভাবে কাজ করবে?', 'Jamuna Digital sample: Booking-এর মাঝখানে session expire হলে UX আর security কীভাবে balance করবেন?'),
    answer: words('I would preserve non-sensitive choices locally in the current view, explain that sign-in is needed, and recheck availability after sign-in. I would not treat an expired session as permission to complete the booking.', 'বর্তমান পাতায় অসংবেদনশীল পছন্দগুলো রেখে আবার লগইন করতে বলব। লগইনের পরে স্লটটি এখনও খালি আছে কি না দেখব। মেয়াদ শেষ হওয়া পরিচয় দিয়ে বুকিং সম্পন্ন করব না।', 'Current view-তে non-sensitive choices রাখব, login দরকার সেটা clearly বলব। Login-এর পরে availability recheck করব। Expired session দিয়ে booking allow করব না।')
  }
};
const skillExamples = {
  'Database design': {score: 86, observation: 'Example: connects booking consistency to constraints and transactions.', strength: 'Makes consistency rules explicit.', gap: 'Explore concurrent requests and recovery after a conflict.'},
  'API design': {score: 80, observation: 'Example: explains validation and predictable error responses.', strength: 'Connects API decisions to the interface.', gap: 'Explain safe retries when the original result is unknown.'},
  'Caching': {score: 64, observation: 'Example: identifies useful cached reads; invalidation needs more detail.', strength: 'Separates cached display data from final booking decisions.', gap: 'Describe cache keys, expiry, and invalidation after writes.'},
  'Authentication': {score: 73, observation: 'Example: distinguishes a signed-in user from an authorised user.', strength: 'Recognises ownership checks on protected actions.', gap: 'Test role boundaries and session expiry explicitly.'}
};
const practiceExamples = {
  'Technical understanding': {score: 86, observation: 'Example: ties data consistency to constraints rather than only interface checks.'},
  'Reasoning': {score: 82, observation: 'Example: explains the decision and compares a plausible alternative.'},
  'Trade-offs': {score: 68, observation: 'Example: identifies benefits; costs and failure cases need more detail.'}
};
const seededCandidates = [
  {id: 'sample-irin', name: 'Irin', scores: [92, 94, 86, 88]},
  {id: 'sample-omer', name: 'Omer', scores: [84, 88, 66, 78]},
  {id: 'sample-rashik', name: 'Rashik', scores: [83, 76, 42, 58]},
  {id: 'sample-asshifa', name: 'Asshifa', scores: [78, 82, 92, 88]}
];
const drillChoices = [
  {name: 'External merge sort', explanation: 'Sort batches that fit in memory, write them to disk, then merge the sorted batches. The trade-off is additional disk I/O and temporary storage.'},
  {name: 'In-memory quicksort', explanation: 'The complete dataset does not fit in memory, so sorting it all in memory cannot solve this case.'},
  {name: 'Bubble sort', explanation: 'Too many comparisons, and it does not address the memory limit.'},
  {name: 'Load everything into an array', explanation: 'This exceeds the memory limit before sorting begins.'}
];

// Sessions and setup drafts never leave this page and are deliberately not persisted.
const drafts = new Map();
const sessions = new Map();
let sequence = 0;
let roleSequence = 0;
let candidateRepository = null;
let latestPractice = null;
const parseRoute = () => {
  const hash = location.hash.slice(1) || 'home';
  const separator = hash.indexOf('?');
  return {route: separator < 0 ? hash : hash.slice(0, separator), params: new URLSearchParams(separator < 0 ? '' : hash.slice(separator + 1))};
};
function go(route) {
  if (location.hash === '#' + route) render();
  else location.hash = route;
}
const roleById = id => roles.find(role => role.id === id);
const companyById = id => companies.find(company => company.id === id) || companies[0];
const sessionRoute = session => (session.mode === 'screening' ? 'screening-report' : 'practice-report') + '?id=' + session.id;
const roleRoute = (page, role, extra = {}) => page + '?' + new URLSearchParams({role: role.id, ...extra}).toString();
function workspace(mode, current) {
  const company = mode === 'screening';
  const navLink = (route, label, active) => `<a href="#${route}"${active ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<nav class="workspace-nav" aria-label="Workspace navigation"><span class="workspace-name">${company ? 'Company workspace / B2B' : 'Candidate workspace / B2C'}</span>${navLink(company ? 'employer' : 'candidate', 'Overview', current === 'overview')}${navLink(company ? 'role' : 'mock-setup', company ? 'Create role' : 'Mock interview', current === 'setup')}${navLink('home', 'Switch workspace ↗')}</nav>`;
}
function missing(message, mode = 'screening') {
  return `${workspace(mode)}<div class="page-heading"><div><span class="eyebrow">Demo state</span><h1>This demo isn’t available.</h1><p class="intro">${safe(message)}</p></div></div>${link(mode === 'screening' ? 'employer' : 'mock-setup', mode === 'screening' ? 'Back to company workspace' : 'Set up a mock interview')}`;
}
function homeScreen() {
  return `<section class="hero"><div><span class="eyebrow">Technical interviews, with room for your language</span><h1>Good thinking.<br>In your<br><em>own words.</em></h1><p class="intro">A better first conversation. Help companies screen technical talent, and help candidates practise with the code they’ve built.</p><div class="actions">${link('employer', 'For companies <span aria-hidden="true">↗</span>')}${link('candidate', 'Practise interviews <span aria-hidden="true">↗</span>', 'button secondary')}</div><p class="language-caption"><strong>বাংলা · English · A little of both.</strong><br>Let technical reasoning lead the conversation.</p></div><aside class="preview-card" aria-label="Scripted mixed-language interview preview"><div class="preview-top"><span>THE FIRST CONVERSATION</span><span class="badge">Scripted preview</span></div><h2>“Two people book the same slot.<br>What happens next?”</h2><div class="preview-answer"><span class="preview-avatar" aria-hidden="true">I</span><p lang="bn">Frontend-এর check একা যথেষ্ট না। Database-এ unique constraint রাখব, যাতে double booking না হয়।</p></div><div class="preview-bottom">Clear reasoning. Language can flow naturally.</div></aside></section><section class="grid-two pathway-grid" aria-label="Two ways to use Jukti"><article class="card pathway"><span class="eyebrow">01 / For companies</span><h2>Give interviewers<br>their time back.</h2><p>Preview an AI-led initial screening at your office. Set the role, hear the candidate’s thinking, and give your hiring team a structured report to review.</p><div class="pathway-steps">Role & skills → On-site interview → Screening report</div><div class="actions">${link('employer', 'Explore company screening →', 'text-link')}</div></article><article class="card pathway"><span class="eyebrow">02 / For candidates</span><h2>Your code.<br>Your next interview.</h2><p>Connect a repository and rehearse with questions about your decisions, shaped by a sample company’s interview priorities.</p><div class="pathway-steps">Repository → Company-style practice → Feedback</div><div class="actions">${link('candidate', 'Explore interview practice →', 'text-link')}</div></article></section><section class="principle"><h2>Understand the idea behind the answer.</h2><p>The proposed fine-tuned model would understand Bangla, English, and mixed speech. This frontend demonstrates that experience with authored transcripts and sample reports. No live AI or speech processing runs here.</p></section>`;
}
function repositoryOverview(repo) {
  if (!repo) return '<p class="muted">Connect a repository in interview setup to preview questions about your code.</p>';
  return `<div class="repo-connected"><span class="repo-status">✓ Connected for this demo</span><h3>${safe(repo.label)}</h3><p>${repo.source === 'sample' ? 'Sample booking project · React · Node.js · PostgreSQL' : 'URL saved as a label only. The overview and code are the fixed sample booking project, not an analysis of your repository.'}</p><p>Sample context: a room-booking interface, availability reads, and competing booking requests.</p></div>`;
}
function candidateDashboard() {
  const completed = [...sessions.values()].filter(session => session.mode === 'practice' && session.completed);
  return `${workspace('practice', 'overview')}<div class="page-heading"><div><span class="eyebrow">Your next step, practised</span><h1>Bring your code.<br>Build your confidence.</h1><p class="intro">Practise explaining decisions in Bangla, English, or both. Get ready for the way a company thinks.</p></div><span class="badge">Private practice · B2C</span></div><div class="grid-two"><section class="card feature-card"><span class="eyebrow">Company-style mock interviews</span><h2>One repository.<br>A new perspective.</h2><p>Choose a sample company, connect your repository, and work through three questions about your code and your thinking.</p>${link('mock-setup', 'Set up a mock interview ↗', 'button warm')}</section><section class="card"><div class="card-heading"><h2>Your repository</h2><span class="badge">Simulated connection</span></div>${repositoryOverview(candidateRepository)}${sampleCode}<div class="actions">${link('mock-setup', candidateRepository ? 'Change repository →' : 'Connect in setup →', 'text-link')}</div></section><section class="card tool-card"><div><h3>Repository practice</h3><p>Explore decisions in the sample booking project.</p></div>${link('practice', 'Explore ↗', 'button secondary small')}</section><section class="card tool-card"><div><h3>Judgement drills</h3><p>Compare approaches and explain the trade-offs.</p></div>${link('drills', 'Try a drill ↗', 'button secondary small')}</section></div>${completed.length ? `<section class="report-section"><h2>Your practice sessions</h2><div class="grid-two">${completed.map(session => `<article class="card"><span class="eyebrow">Completed demo</span><h3>${safe(session.company.name)}</h3><p class="muted">${safe(session.roleName)} · ${languageLabel(session.language)}</p><div class="actions">${link(sessionRoute(session), 'View private feedback →', 'button secondary small')}</div></article>`).join('')}</div></section>` : ''}<p class="demo-note">Practice stays private in this tab. Repository connections, interviews, and feedback are simulated. Refreshing clears your progress.</p>`;
}
function screeningCompletions(roleId) {
  return [...sessions.values()].filter(session => session.mode === 'screening' && session.completed && session.roleId === roleId);
}
function companyDashboard() {
  const count = [...sessions.values()].filter(session => session.mode === 'screening' && session.completed).length;
  return `${workspace('screening', 'overview')}<div class="page-heading"><div><span class="eyebrow">Initial screening, at your office</span><h1>Less screening time.<br>More useful conversations.</h1><p class="intro">Let candidates explain their thinking first. Give your interviewers a structured starting point for the next round.</p></div>${link('role', '+ Create role')}</div><div class="metric-strip"><div class="metric"><strong>${roles.length}</strong><span>Demo roles</span></div><div class="metric"><strong>${count}</strong><span>Sessions completed in this tab</span></div><div class="metric"><strong>3</strong><span>Questions per demo interview</span></div></div><div class="card-heading"><h2>Your screening roles</h2><span class="badge">Company-run · On-site</span></div><div class="grid-two">${roles.map(role => `<article class="card role-card"><div class="role-top"><span class="badge">${role.seeded ? 'Sample role' : 'Your demo role'}</span><span class="small muted">${screeningCompletions(role.id).length} completed here</span></div><h2>${safe(role.name)}</h2>${chips(role.skills)}<p class="role-requirements">${safe(role.requirements)}</p><div class="actions">${link(roleRoute('screening-setup', role), 'Start on-site screening ↗', 'button small')}${link(roleRoute('candidates', role), 'View candidates →', 'button secondary small')}</div></article>`).join('')}</div><p class="demo-note">Sample candidates are prepared examples. New sessions appear under their own role when completed. No invitations, recording, or automated hiring decisions are made.</p>`;
}
function roleForm() {
  return `${workspace('screening', 'setup')}<div class="page-heading"><div><span class="eyebrow">Define the first conversation</span><h1>What matters for this role?</h1><p class="intro">Your required skills lead the screening. The candidate’s repository provides supporting context.</p></div></div><div class="setup-layout"><form id="role-form" class="card form-stack"><label for="role-name">Role name<input id="role-name" name="name" required maxlength="100" placeholder="e.g. Backend Intern"></label><fieldset aria-describedby="skills-hint role-error"><legend>Required skills</legend><p id="skills-hint" class="small muted">Choose at least one skill.</p><div class="skill-picker">${skills.map(skill => `<label><input type="checkbox" name="skill" value="${skill}">${skill}</label>`).join('')}</div></fieldset><label for="requirements">Additional requirements <span class="field-hint">Optional</span><textarea id="requirements" name="requirements" maxlength="1000" placeholder="What should candidates be ready to explain?"></textarea></label><p id="role-error" class="form-error" role="alert"></p><div class="actions"> <button class="button" type="submit">Create screening role →</button>${link('employer', 'Cancel', 'button secondary')}</div></form><aside class="card"><span class="eyebrow">At the company</span><h2>A focused first round.</h2><p class="intro">A staff member sets up the candidate at the company’s premises. The candidate connects a repository, chooses a language, and works through the interview.</p><p class="demo-note">Custom requirements are displayed as context only. Sample questions and scores use the selected skills; free text is not analysed.</p></aside></div>`;
}
function setupContext(params, route) {
  const mode = route === 'screening-setup' ? 'screening' : 'practice';
  const role = mode === 'screening' ? roleById(params.get('role') || 'backend') : null;
  if (mode === 'screening' && !role) return null;
  const key = mode === 'practice' ? 'practice' : 'screening:' + role.id;
  if (!drafts.has(key)) drafts.set(key, {name: '', company: companies[0].id, roleName: practiceRoles[0], language: 'Mixed', repoInput: mode === 'practice' && candidateRepository?.source === 'url' ? candidateRepository.url : '', repo: mode === 'practice' ? candidateRepository : null});
  return {mode, role, key, draft: drafts.get(key)};
}
function companyProfile(company) {
  return `<span class="sample-label">Fictional company · Illustrative priorities</span><h3>${safe(company.name)}</h3><p>${safe(company.tagline)}</p><ul>${company.priorities.map(priority => `<li>${safe(priority)}</li>`).join('')}</ul><p class="demo-note">These are authored examples, not verified questions or hiring criteria from an actual company.</p>`;
}
function setupScreen(params, route) {
  const context = setupContext(params, route);
  if (!context) return missing('This role no longer exists in the current tab. Refreshing clears custom roles.');
  const {mode, role, draft} = context;
  const screening = mode === 'screening';
  return `${workspace(mode, screening ? null : 'setup')}<div class="page-heading"><div><span class="eyebrow">${screening ? 'Company-run / On-site screening' : 'Private practice / Mock interview'}</span><h1>${screening ? 'Set up the first conversation.' : 'Make practice feel relevant.'}</h1><p class="intro">${screening ? `Candidate screening for ${safe(role.name)}. Role requirements guide the questions; repository context brings them to life.` : 'Bring your repository, choose a sample company, and practise explaining the decisions behind your code.'}</p></div></div><div class="setup-layout"><form id="setup-form" class="card form-stack"><section class="setup-section"><h2><span class="section-number">01</span>${screening ? 'Candidate & role' : 'Company & role'}</h2>${screening ? `<label for="candidate-name">Candidate name<input id="candidate-name" name="name" value="${safe(draft.name)}" required maxlength="80" placeholder="Candidate’s name"></label>${chips(role.skills)}<p class="role-requirements">${safe(role.requirements)}</p>` : `<div class="form-row"><label for="company-select">Sample company<select id="company-select" name="company">${selectOptions(companies.map(company => [company.id, company.name]), draft.company)}</select></label><label for="practice-role">Technical role<select id="practice-role" name="roleName">${selectOptions(practiceRoles.map(name => [name, name]), draft.roleName)}</select></label></div>`}</section><section class="setup-section"><h2><span class="section-number">02</span>Connect a repository</h2><p class="small muted" id="repo-hint">Use a GitHub, GitLab, or Bitbucket repository URL, or try the sample. No repository is fetched or analysed.</p><div class="repo-controls"><label for="repo-url">Repository URL<input id="repo-url" name="repoInput" type="url" maxlength="300" value="${safe(draft.repoInput)}" placeholder="https://github.com/owner/repository" aria-describedby="repo-hint repo-error"></label><button class="button secondary" type="button" data-action="connect-repo">Connect demo</button></div><div class="repo-actions"><span class="muted">or</span><button type="button" class="text-link" data-action="sample-repo">Use sample repository →</button></div><p id="repo-error" class="form-error" role="alert"></p><div id="repo-overview" aria-live="polite">${draft.repo ? repositoryOverview(draft.repo) : ''}</div></section><section><h2 style="font-size:21px;margin-bottom:18px"><span class="section-number">03</span>Speak naturally</h2><label for="interview-language">Interview language<select id="interview-language" name="language">${selectOptions(languages.map(value => [value, languageLabel(value)]), draft.language)}</select><small>Questions and sample answers follow your language choice. Accent and English fluency are not scored.</small></label></section><p id="setup-error" class="form-error" role="alert"></p><div class="actions between">${link(screening ? 'employer' : 'candidate', 'Back to overview', 'button secondary')}<button class="button" type="submit">${screening ? 'Begin on-site screening' : 'Start mock interview'} →</button></div><p class="demo-note">Three questions · Scripted speech preview · No microphone needed<br>Setup and progress stay in this tab and reset on refresh.</p></form><aside class="setup-aside stack"><section class="card company-profile" id="company-profile">${screening ? `<span class="eyebrow">Role-led screening</span><h2>${safe(role.name)}</h2>${chips(role.skills)}<p>The hiring team reviews a sample skill breakdown, reasoning, answer excerpts, and follow-up questions.</p><p class="demo-note">This session takes place at the company. It does not require a proctor code.</p>` : companyProfile(companyById(draft.company))}</section><section class="card"><span class="eyebrow">Repository context</span><h2>A booking project, explained.</h2><p class="muted">The sample explores availability, competing requests, and access rules. Every entered URL uses this same illustrative code.</p>${sampleCode}</section></aside></div>`;
}
function validRepository(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const parts = url.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.search || url.hash || !['github.com', 'gitlab.com', 'bitbucket.org'].includes(host) || parts.length < 2 || (host !== 'gitlab.com' && parts.length !== 2) || parts.some(part => !/^[a-zA-Z0-9_.-]+$/.test(part))) return null;
    return {url: url.href, label: parts.join('/'), source: 'url'};
  } catch { return null; }
}
function questionsFor(mode, role, company, roleName) {
  const deep = entry => ({skill: entry.skill, prompt: entry.followup, answer: entry.deeper});
  if (mode === 'practice') {
    const focus = questionBank[company.focus];
    return [questionBank[roleName === 'Backend Engineer' ? 'API design' : 'Database design'], companyQuestions[company.id], deep(focus)];
  }
  const chosen = role.skills.map(skill => questionBank[skill]);
  const third = chosen.length === 1 ? {
    skill: role.skills[0] + ' · Alternatives',
    prompt: words(`For ${role.skills[0].toLowerCase()}, what alternative would you consider, and what trade-off would change your decision?`, `${role.skills[0]} বিষয়ে অন্য কোন সমাধান ভাববেন? কোন সুবিধা বা সীমাবদ্ধতা আপনার সিদ্ধান্ত বদলে দিতে পারে?`, `${role.skills[0]}-এর জন্য কোন alternative ভাববেন? কোন trade-off আপনার decision বদলাবে?`),
    answer: words('I would compare a simpler approach with one that adds stronger guarantees. The simpler option may cost less to build, but I would check failure cases, correctness, and maintenance before choosing.', 'সহজ একটি সমাধানের সঙ্গে বেশি নিশ্চয়তা দেয় এমন সমাধান তুলনা করব। সহজটি তৈরিতে খরচ কম হতে পারে, তবে ব্যর্থতার পরিস্থিতি, সঠিক ফল ও রক্ষণাবেক্ষণ বিবেচনা করে বেছে নেব।', 'Simple approach আর stronger guarantees দেয় এমন approach compare করব। Build cost কম হলেও failure cases, correctness আর maintenance দেখেই decide করব।')
  } : chosen[2] ? {...chosen[2]} : deep(chosen[chosen.length - 1]);
  if (chosen[3]) {
    third.prompt = Object.fromEntries(languages.map(lang => [lang, third.prompt[lang] + ' ' + chosen[3].followup[lang]]));
    third.answer = Object.fromEntries(languages.map(lang => [lang, third.answer[lang] + ' ' + chosen[3].deeper[lang]]));
    third.skill += ' + ' + chosen[3].skill;
  }
  return [chosen[0], chosen[1] || deep(chosen[0]), third];
}
function beginSession(context) {
  const {mode, role, draft} = context;
  const company = companyById(draft.company);
  const id = 'session-' + ++sequence;
  const session = {id, mode, roleId: role?.id, roleName: role?.name || draft.roleName, requiredSkills: [...(role?.skills || [])], requirements: role?.requirements || '', name: mode === 'screening' ? draft.name.trim() : 'You', company: mode === 'practice' ? company : null, language: draft.language, repo: {...draft.repo}, questions: questionsFor(mode, role, company, draft.roleName), answers: ['', '', ''], index: 0, completed: false, speaking: false};
  sessions.set(id, session);
  if (mode === 'practice') candidateRepository = {...draft.repo};
  go('interview?' + new URLSearchParams({id, mode}));
}
function transcript(session) {
  const answered = session.questions.map((question, index) => session.answers[index].trim() ? `<li><span class="who">Question ${index + 1} · ${safe(question.skill)}</span><p lang="${languageTag(session.language)}">${safe(question.prompt[session.language])}</p><span class="who" style="margin-top:12px">${session.mode === 'screening' ? safe(session.name) : 'You'} · Answer</span><p lang="${languageTag(session.language)}">${safe(session.answers[index])}</p></li>` : '').join('');
  return answered || '<li>No answers yet. Use a sample answer or type your own.</li>';
}
function interviewScreen(params) {
  const session = sessions.get(params.get('id'));
  if (!session) return missing('This session is no longer in memory. Refreshing clears interview progress.', params.get('mode') === 'screening' ? 'screening' : 'practice');
  if (session.completed) return `${workspace(session.mode)}<div class="page-heading"><div><span class="eyebrow">Session complete</span><h1>Your demo report is ready.</h1><p class="intro">This completed session is preserved in this tab. Start a new session to practise again.</p></div></div>${link(sessionRoute(session), 'Open report →')}`;
  const {index, language} = session;
  const question = session.questions[index];
  return `${workspace(session.mode)}<div class="interview-top"><span class="eyebrow">${session.mode === 'screening' ? 'On-site company screening' : 'Private mock interview'}</span><span class="badge">${languageLabel(language)} · Scripted demo</span></div><p class="session-context">${session.mode === 'screening' ? safe(session.name) : safe(session.company.name) + ' sample style'} / ${safe(session.roleName)} / ${safe(session.repo.label)}</p><div class="interview-layout"><section class="card question-card"><div class="progress-meta"><span>Question ${index + 1} of 3 · ${safe(question.skill)}</span><span class="progress-track" aria-label="Question ${index + 1} of 3">${[0, 1, 2].map(step => `<i class="${step <= index ? 'done' : ''}"></i>`).join('')}</span></div><span class="eyebrow" style="margin-top:25px">AI interviewer · Sample prompt</span><h1 lang="${languageTag(language)}">${safe(question.prompt[language])}</h1><form id="interview-form" class="interview-form"><label for="interview-answer">Your answer <span class="field-hint">Type, or use the sample below</span></label><textarea id="interview-answer" name="answer" required maxlength="5000" lang="${languageTag(language)}" aria-describedby="speech-status interview-error" placeholder="Explain your decision and why it fits…">${safe(session.answers[index])}</textarea><div class="sample-controls"><button type="button" class="button secondary small" data-action="simulate-speech" aria-pressed="${session.speaking}">${session.speaking ? 'Stop simulated speaking' : 'Simulate speaking'}</button><button type="button" class="button secondary small" data-action="sample-answer">Use sample answer</button></div><p id="speech-status" class="speech-status" role="status">${session.speaking ? 'Speaking preview only. No audio is captured. Use a sample answer or type your response.' : 'No microphone is used. Sample answers demonstrate the selected language.'}</p><p id="interview-error" class="form-error" role="alert"></p><div class="actions between"><button class="button secondary" type="button" data-action="previous-question"${index === 0 ? ' disabled' : ''}>← Previous</button><button class="button" type="submit">${index === 2 ? 'Finish & view report' : 'Next question'} →</button></div></form><details class="transcript"><summary>Your transcript so far</summary><ol id="transcript-entries">${transcript(session)}</ol></details></section><aside class="interview-aside stack"><section class="card"><span class="eyebrow">Supporting context</span><h2>Your sample repository</h2><p class="small muted" style="margin-top:10px">${safe(session.repo.label)} · Sample code, not repository analysis</p>${sampleCode}<p class="demo-note">The interface check is a starting point. Explain what else the system needs.</p></section><section class="callout"><strong>Thinking comes first.</strong><p>Explain your decision, why it fits, and one trade-off. Language can be Bangla, English, or mixed. English fluency and accent are not scored.</p></section></aside></div>`;
}
function sampleSession(role, candidate) {
  const questions = questionsFor('screening', role, companies[0], 'Backend Intern');
  return {id: candidate.id, mode: 'screening', roleId: role.id, roleName: role.name, requiredSkills: role.skills, requirements: role.requirements, name: candidate.name, language: 'Mixed', repo: {label: 'room-booking-demo', source: 'sample'}, questions, answers: questions.map(question => question.answer.Mixed), completed: true, seeded: true, scores: Object.fromEntries(skills.map((skill, index) => [skill, candidate.scores[index]]))};
}
function candidatesFor(role) {
  return [...(role.seeded ? seededCandidates.map(candidate => sampleSession(role, candidate)) : []), ...screeningCompletions(role.id)];
}
const resultSkills = session => session.mode === 'screening' ? Object.fromEntries(session.requiredSkills.map(skill => [skill, {...skillExamples[skill], score: session.scores?.[skill] ?? skillExamples[skill].score}])) : practiceExamples;
const overall = session => {
  const values = Object.values(resultSkills(session));
  return Math.round(values.reduce((sum, result) => sum + result.score, 0) / values.length);
};
function candidateList(params) {
  const role = roleById(params.get('role') || 'backend');
  if (!role) return missing('The selected role is not available. Open candidates from a current role.');
  const sort = ['highest', 'lowest', 'name'].includes(params.get('sort')) ? params.get('sort') : 'highest';
  const candidates = candidatesFor(role).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (sort === 'lowest' ? overall(a) - overall(b) : overall(b) - overall(a)) || a.name.localeCompare(b.name));
  return `${workspace('screening')}<div class="page-heading"><div><span class="eyebrow">Company screening / Candidates</span><h1>Meet the thinking behind the CV.</h1><p class="intro">${safe(role.name)} · ${candidates.length} demo results</p></div>${link(roleRoute('screening-setup', role), 'Start on-site screening ↗')}</div>${chips(role.skills)}${role.requirements ? `<p class="role-requirements">${safe(role.requirements)}</p>` : ''}<div class="toolbar"><p class="small muted">${role.seeded ? 'Prepared examples and sessions completed here' : 'Sessions completed for this role in this tab'}</p><label for="candidate-sort">Sort by<select id="candidate-sort">${selectOptions([['highest', 'Highest sample match'], ['lowest', 'Lowest sample match'], ['name', 'Name A–Z']], sort)}</select></label></div><div class="grid-two">${candidates.map(session => `<article class="card candidate-card"><div class="candidate-top"><span class="avatar" aria-hidden="true">${safe(session.name.slice(0, 1).toUpperCase())}</span><div><h2>${safe(session.name)}</h2><p>${session.seeded ? 'Prepared sample candidate' : 'Completed in this tab'} · On-site demo</p></div></div><div class="candidate-score"><span>Sample role match</span><strong class="score">${overall(session)}%</strong></div>${meter(overall(session), session.name + ' sample match')}${chips(session.requiredSkills)}${link(roleRoute('candidate-report', role, {id: session.id, sort}), 'View screening report ↗', 'button secondary small')}</article>`).join('')}</div>${candidates.length ? '' : `<div class="empty-state"><h2>No screenings completed yet.</h2><p>Start an on-site demo for this role. Completed sessions will appear here.</p></div>`}<p class="demo-note">Scores are fixed sample assessments, not evaluations of entered answers. Results are for demonstration and do not make hiring decisions.</p><div class="actions">${link('employer', '← Back to company workspace', 'button secondary')}</div>`;
}
function reportScreen(session, params = new URLSearchParams()) {
  const screening = session.mode === 'screening';
  const results = resultSkills(session);
  const role = screening ? roleById(session.roleId) : null;
  const sort = ['highest', 'lowest', 'name'].includes(params.get('sort')) ? params.get('sort') : 'highest';
  return `${workspace(session.mode)}<div class="page-heading"><div><span class="eyebrow">${screening ? 'Company screening report / On-site demo' : 'Private practice feedback / For you'}</span><h1>${screening ? safe(session.name) : 'Good reasoning starts a conversation.'}</h1><p class="intro">${safe(session.roleName)}${screening ? '' : ' · ' + safe(session.company.name) + ' sample style'} · ${languageLabel(session.language)}</p></div><span class="badge ${screening ? '' : 'success'}">${screening ? 'Company-run · Sample report' : 'Private to this demo tab'}</span></div><div class="callout"><strong>Illustrative assessment, not an evaluation of your answers.</strong><p>Scores, strengths, gaps, and observations are fixed sample data. Answer excerpts below reflect this demo session. No model analysed or graded these responses.</p></div><section class="report-banner"><div><small>${screening ? 'Sample role match' : 'Sample practice score'}</small><strong>${overall(session)}%</strong></div><div><h2>${screening ? 'A starting point for the hiring team.' : 'Make the decision. Explain the trade-off.'}</h2><p>${screening ? 'Review the candidate’s explanations alongside the role requirements. Use the follow-up questions to guide a human conversation.' : 'This example feedback shows how technical understanding, reasoning, and trade-offs could be discussed after your practice.'}</p></div></section>${session.requirements ? `<section class="callout"><strong>Additional role requirements</strong><p class="prewrap">${safe(session.requirements)}</p><p class="small muted">Displayed as context; not scored or analysed.</p></section>` : ''}<section class="report-section"><h2>${screening ? 'Required-skill breakdown' : 'Practice breakdown'}</h2><p class="small muted">Strong: 80–100 · Partial: 50–79 · Needs work: below 50. Overall is the rounded average.</p><div class="report-skills">${Object.entries(results).map(([skill, result]) => `<article class="card skill-result"><div class="skill-result-header"><h3>${safe(skill)}</h3><strong class="score">${result.score}%</strong></div>${meter(result.score, skill + ' sample score')}<p>${safe(result.observation)}</p></article>`).join('')}</div></section><section class="report-section"><div class="grid-two"><article class="card"><h3>Illustrative strengths</h3><ul>${(screening ? session.requiredSkills.map(skill => skillExamples[skill].strength) : ['Links code decisions to the problem being solved.', 'Compares alternatives instead of naming a tool alone.', 'Explains technical ideas in the chosen language.']).map(text => `<li>${safe(text)}</li>`).join('')}</ul></article><article class="card"><h3>${screening ? 'Gaps to explore' : 'What to practise next'}</h3><ul>${(screening ? session.requiredSkills.map(skill => skillExamples[skill].gap) : ['Give one concrete cost or limitation for each choice.', 'Describe a failure case and how you would test it.', 'Measure the bottleneck before proposing more infrastructure.']).map(text => `<li>${safe(text)}</li>`).join('')}</ul></article></div></section><section class="report-section"><h2>Answer excerpts & reasoning</h2><p class="small muted">${session.seeded ? 'Prepared transcript for this sample candidate.' : 'Your saved responses, shown without automatic interpretation.'} Repository: ${safe(session.repo.label)} · Sample code context.</p>${session.questions.map((question, index) => `<details class="answer-moment"${index === 0 ? ' open' : ''}><summary lang="${languageTag(session.language)}"><span>0${index + 1}</span>${safe(question.prompt[session.language])}</summary><blockquote lang="${languageTag(session.language)}">${safe(session.answers[index])}</blockquote></details>`).join('')}</section><section class="report-section card"><h3>${screening ? 'Suggested follow-up questions' : 'Try these follow-ups next time'}</h3><ul>${(screening ? session.requiredSkills.map(skill => questionBank[skill]) : [questionBank[session.company.focus], questionBank['API design']]).map(question => `<li lang="${languageTag(session.language)}">${safe(question.followup[session.language])}</li>`).join('')}</ul></section><section class="report-section callout"><strong>Communication: clarity, separately from technical substance.</strong><p>Example coaching: state the decision, explain the reason, and name a trade-off. Accent, English fluency, and switching between Bangla and English do not change these sample scores.</p></section><div class="actions">${screening ? link(roleRoute('candidates', role, {sort}), '← Back to candidates', 'button secondary') + link(roleRoute('screening-setup', role), 'Screen another candidate →') : `<button class="button" data-action="practise-again" data-session="${session.id}" type="button">Practise again →</button>${link('mock-setup', 'Change company', 'button secondary')}${link('candidate', 'Back to your overview', 'text-link')}`}</div><p class="demo-note">${screening ? 'No hiring decision is made or report sent. ' : 'No report is shared with companies. '}Refreshing clears this session.</p>`;
}
function practiceScreen() {
  return `${workspace('practice')}<div class="page-heading"><div><span class="eyebrow">Secondary practice / Repository decisions</span><h1>Explore the thinking behind the code.</h1><p class="intro">These prompts use the sample booking project. Your entered repository is not scanned.</p></div>${link('mock-setup', 'Start a mock interview →')}</div>${sampleCode}<div class="stack" style="margin-top:24px">${['Database design', 'API design', 'Authentication'].map((skill, index) => `<details class="practice-topic"><summary>${skill}</summary><p>${safe(questionBank[skill].prompt.English)}</p><label for="practice-${index}">Your reasoning<textarea id="practice-${index}" maxlength="5000" placeholder="Explain the decision, the alternative, and the trade-off…"></textarea></label><p class="small muted">Self-directed practice. No automatic grading.</p></details>`).join('')}</div><div class="actions">${link('candidate', '← Back to your overview', 'button secondary')}</div>`;
}
function drillsScreen() {
  return `${workspace('practice')}<div class="page-heading"><div><span class="eyebrow">Judgement drill / Scale</span><h1>More data than memory.<br>What’s your approach?</h1><p class="intro">How would you sort 50 million records that exceed available memory?</p></div></div><form id="drill-form" class="card form-stack"><fieldset><legend>Choose an approach</legend><div class="stack" style="gap:10px">${drillChoices.map((choice, index) => `<label class="drill-option"><input type="radio" name="method" value="${index}" required>${choice.name}</label>`).join('')}</div></fieldset><label for="drill-reason">Explain why<textarea id="drill-reason" name="reason" required maxlength="5000"></textarea></label><p id="drill-error" class="form-error" role="alert"></p><button class="button" type="submit">Compare reasoning →</button><p class="demo-note">Compare your approach with a fixed explanation. Your writing is not graded.</p></form><section id="drill-feedback" class="card drill-feedback" hidden></section><div class="actions">${link('candidate', '← Back to your overview', 'button secondary')}</div>`;
}
function content(route, params) {
  switch (route) {
    case 'home': return homeScreen();
    case 'candidate': return candidateDashboard();
    case 'employer': return companyDashboard();
    case 'role': return roleForm();
    case 'mock-setup': case 'screening-setup': return setupScreen(params, route);
    case 'interview': return interviewScreen(params);
    case 'candidates': return candidateList(params);
    case 'candidate-report': {
      const role = roleById(params.get('role'));
      const session = role && candidatesFor(role).find(candidate => candidate.id === params.get('id'));
      return session ? reportScreen(session, params) : missing('Choose a current role and candidate to open a screening report.');
    }
    case 'practice-report': case 'screening-report': {
      const session = sessions.get(params.get('id'));
      const mode = route === 'screening-report' ? 'screening' : 'practice';
      return session?.completed && session.mode === mode ? reportScreen(session, params) : missing('The completed report is not available in this tab. Refreshing clears session data.', mode);
    }
    case 'practice': return practiceScreen();
    case 'drills': return drillsScreen();
    default: return `<div class="page-heading" style="margin-top:60px"><div><span class="eyebrow">Find your next conversation</span><h1>Choose your workspace.</h1><p class="intro">This link belongs to an earlier demo or an unavailable screen.</p><div class="actions">${link('employer', 'For companies')}${link('candidate', 'Practise interviews', 'button secondary')}</div></div></div>`;
  }
}
function render(options = {}) {
  const {route: rawRoute, params} = parseRoute();
  const aliases = {student: 'candidate', mock: 'mock-setup', 'login-employer': 'employer', 'login-student': 'candidate', verified: 'screening-setup'};
  const route = aliases[rawRoute] || (rawRoute === 'report' && latestPractice ? 'practice-report' : rawRoute);
  if (rawRoute === 'report' && latestPractice) params.set('id', latestPractice);
  panel.innerHTML = content(route, params);
  panel.classList.toggle('landing', route === 'home');
  const activeSession = route === 'interview' && sessions.get(params.get('id'));
  const companyWorkspace = ['employer', 'role', 'screening-setup', 'candidates', 'candidate-report', 'screening-report'].includes(route) || activeSession?.mode === 'screening';
  document.querySelectorAll('[data-workspace]').forEach(anchor => {
    const active = route !== 'home' && anchor.dataset.workspace === (companyWorkspace ? 'employer' : 'candidate');
    if (active) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  const heading = panel.querySelector('h1');
  document.title = (heading?.textContent.trim() || 'Technical interviews') + ' · Jukti';
  const target = options.focusId ? document.getElementById(options.focusId) : heading;
  if (target) {
    if (!options.focusId) target.tabIndex = -1;
    target.focus({preventScroll: true});
  }
  if (!options.focusId) window.scrollTo(0, 0);
}
function currentSetup() {
  const {route, params} = parseRoute();
  return setupContext(params, route === 'verified' ? 'screening-setup' : route);
}
function syncDraft() {
  if (!$('#setup-form')) return null;
  const context = currentSetup();
  if (!context) return null;
  const form = new FormData($('#setup-form'));
  for (const key of ['name', 'company', 'roleName', 'language', 'repoInput']) if (form.has(key)) context.draft[key] = form.get(key);
  return context;
}
function showRepoError(message) {
  $('#repo-error').textContent = message;
  $('#repo-url').setAttribute('aria-invalid', 'true');
  $('#repo-url').focus();
}
function updateRepository(repo) {
  const context = syncDraft();
  if (!context) return;
  context.draft.repo = repo;
  $('#repo-overview').innerHTML = repo ? repositoryOverview(repo) : '';
  $('#repo-error').textContent = '';
  $('#repo-url').removeAttribute('aria-invalid');
  $('#setup-error').textContent = '';
}
panel.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'connect-repo') {
    const context = syncDraft();
    if (!context) return;
    const repo = validRepository(context.draft.repoInput.trim());
    if (!repo) { showRepoError('Enter a complete HTTPS repository URL, such as https://github.com/owner/repository.'); return; }
    updateRepository(repo);
  } else if (action === 'sample-repo') {
    const context = syncDraft();
    if (!context) return;
    context.draft.repoInput = '';
    $('#repo-url').value = '';
    updateRepository({source: 'sample', label: 'room-booking-demo', url: ''});
  } else if (action === 'practise-again') {
    const previous = sessions.get(button.dataset.session);
    if (!previous || previous.mode !== 'practice') return;
    const draft = {...drafts.get('practice'), name: '', company: previous.company.id, roleName: previous.roleName, language: previous.language, repo: {...previous.repo}};
    drafts.set('practice', draft);
    beginSession({mode: 'practice', draft});
  } else {
    const {params} = parseRoute();
    const session = sessions.get(params.get('id'));
    if (!session || session.completed || !$('#interview-answer')) return;
    if (action === 'sample-answer') {
      session.answers[session.index] = session.questions[session.index].answer[session.language];
      session.speaking = false;
      $('#interview-answer').value = session.answers[session.index];
      $('#interview-error').textContent = '';
      $('#speech-status').textContent = 'Sample answer added in ' + languageLabel(session.language) + '. You can edit it before continuing.';
      const mic = $('[data-action="simulate-speech"]');
      mic.setAttribute('aria-pressed', 'false');
      mic.textContent = 'Simulate speaking';
      $('#transcript-entries').innerHTML = transcript(session);
      $('#interview-answer').focus();
    } else if (action === 'simulate-speech') {
      session.speaking = !session.speaking;
      button.setAttribute('aria-pressed', String(session.speaking));
      button.textContent = session.speaking ? 'Stop simulated speaking' : 'Simulate speaking';
      $('#speech-status').textContent = session.speaking ? 'Speaking preview only. No audio is captured. Use a sample answer or type your response.' : 'Simulation stopped. No audio was recorded or transcribed.';
    } else if (action === 'previous-question' && session.index > 0) {
      session.answers[session.index] = $('#interview-answer').value;
      session.index--;
      session.speaking = false;
      render();
    }
  }
});
panel.addEventListener('input', event => {
  if (event.target.closest('#setup-form')) {
    const context = syncDraft();
    if (context && event.target.id === 'repo-url') updateRepository(null);
    if ($('#setup-error')) $('#setup-error').textContent = '';
  }
  if (event.target.id === 'interview-answer') {
    const session = sessions.get(parseRoute().params.get('id'));
    if (session && !session.completed) {
      session.answers[session.index] = event.target.value;
      $('#interview-error').textContent = '';
      $('#transcript-entries').innerHTML = transcript(session);
    }
  }
  if (event.target.closest('#drill-form')) {
    $('#drill-feedback').hidden = true;
    $('#drill-error').textContent = '';
  }
});
panel.addEventListener('change', event => {
  if (event.target.closest('#setup-form')) {
    const context = syncDraft();
    if (context?.mode === 'practice' && event.target.id === 'company-select') $('#company-profile').innerHTML = companyProfile(companyById(context.draft.company));
  }
  if (event.target.id === 'candidate-sort') {
    const {params} = parseRoute();
    const role = roleById(params.get('role') || 'backend');
    if (!role) return;
    history.replaceState(null, '', '#' + roleRoute('candidates', role, {sort: event.target.value}));
    render({focusId: 'candidate-sort'});
  }
});
panel.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  if (form.id === 'role-form') {
    const name = data.get('name').trim();
    const selected = data.getAll('skill').filter(skill => skills.includes(skill));
    const error = $('#role-error');
    form.querySelector('fieldset').removeAttribute('aria-invalid');
    $('#role-name').removeAttribute('aria-invalid');
    if (!name) {
      error.textContent = 'Enter a role name.';
      $('#role-name').setAttribute('aria-invalid', 'true');
      $('#role-name').focus();
      return;
    }
    if (!selected.length) {
      error.textContent = 'Choose at least one required skill.';
      form.querySelector('fieldset').setAttribute('aria-invalid', 'true');
      form.querySelector('[name="skill"]').focus();
      return;
    }
    roles.push({id: 'custom-' + ++roleSequence, name, skills: [...new Set(selected)], requirements: data.get('requirements').trim(), seeded: false});
    go('employer');
  } else if (form.id === 'setup-form') {
    const context = syncDraft();
    if (!context) return;
    if (context.mode === 'screening' && !context.draft.name.trim()) {
      $('#setup-error').textContent = 'Enter the candidate’s name.';
      $('#candidate-name').focus();
      return;
    }
    if (!context.draft.repo) {
      showRepoError('Connect a valid repository URL or choose the sample repository before starting.');
      return;
    }
    if (!languages.includes(context.draft.language)) return;
    beginSession(context);
  } else if (form.id === 'interview-form') {
    const session = sessions.get(parseRoute().params.get('id'));
    if (!session || session.completed) return;
    const answer = data.get('answer').trim();
    if (!answer) {
      $('#interview-error').textContent = 'Type an answer or use the sample answer before continuing.';
      $('#interview-answer').focus();
      return;
    }
    session.answers[session.index] = answer;
    session.speaking = false;
    if (session.index < 2) { session.index++; render(); }
    else {
      session.completed = true;
      if (session.mode === 'practice') latestPractice = session.id;
      else drafts.delete('screening:' + session.roleId);
      go(sessionRoute(session));
    }
  } else if (form.id === 'drill-form') {
    const reason = data.get('reason').trim();
    if (!reason) { $('#drill-error').textContent = 'Explain why you chose this approach.'; $('#drill-reason').focus(); return; }
    const chosen = drillChoices[Number(data.get('method'))];
    if (!chosen) return;
    const result = $('#drill-feedback');
    result.innerHTML = `<h2 id="drill-result" tabindex="-1">${chosen === drillChoices[0] ? 'A fitting choice: external merge sort.' : 'Reconsider the memory limit.'}</h2><p><strong>Your choice:</strong> ${safe(chosen.name)}</p><p>${safe(chosen.explanation)}</p><h3>Why external merge sort fits</h3><p>${safe(drillChoices[0].explanation)}</p><h3>Your reasoning</h3><p class="prewrap">${safe(reason)}</p><h3>Compare your explanation</h3><p>Did you explain batches, merging, the memory limit, and the disk I/O trade-off? Your writing is shown for self-review; it is not automatically graded.</p>`;
    result.hidden = false;
    $('#drill-result').focus();
  }
});
window.addEventListener('hashchange', () => render());
render();
