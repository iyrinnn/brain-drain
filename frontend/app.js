const $ = selector => document.querySelector(selector);
const panel = $('#screen');
let language = 'English';
let role = 'Backend Intern';
let skills = ['Database design','API design'];
const options = ['Database design','API design','Caching','Authentication'];
const safe = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');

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
  ]]
};
const vivaQuestion = 'Why did you choose PostgreSQL over MongoDB here?';
const banglaSwitch = '<span lang="bn">আর unique constraint থাকায় database নিজেই double booking আটকে দেয়, তাই app-এ আলাদা check লিখতে হয়নি।</span>';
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

function content(route) {
  const [page,arg] = route.split('-');
  const n = Number(arg)||0;
  switch(page) {
    case 'login': return arg ? account(arg,false) : '<h1>Log in</h1>'+link('login-student','Student →')+link('login-employer','Employer →');
    case 'signup': return account(arg,true);
    case 'reset': return '<h1>Reset password</h1><p>Preview the reset flow with a sample email.</p><form id="reset">'+field('Email','email')+'<button>Request reset link</button></form>'+link('login-'+arg,'Back to login');
    case 'employer': return '<h1>Employer dashboard</h1>'+link('role','Define a role')+link('candidates','Review candidates')+link('login','Switch role')+link('home','Log out');
    case 'role': return '<h1>Define a role</h1><form id="role"><label>Role name<input required name="role" value="'+safe(role)+'"></label><strong>Required skills</strong>'+options.map(x=>'<label><input type="checkbox" name="skill" value="'+x+'" '+(skills.includes(x)?'checked':'')+'> '+x+'</label>').join('')+'<button>Generate invite link</button></form>';
    case 'invite': return '<h1>'+safe(role)+'</h1><p>'+skills.join(' · ')+'</p><label>Local demo invite<input readonly value="'+safe(location.href.split('#')[0]+'#verified')+'"></label>'+link('verified','Preview invitation')+link('candidates','View candidates');
    case 'candidates': return '<h1>Candidates</h1><p>'+safe(role)+' · Sample matches</p>'+['Irin · 92%','Omer · 81%','Rashik · 74%'].map((x,i)=>link('candidate-'+i,x)).join('');
    case 'candidate': return '<h1>'+['Irin','Omer','Rashik'][n]+'</h1><p>Sample match report</p>'+skills.map((x,i)=>'<p>'+x+' — '+['Strong','Partial','Needs practice'][(i+n)%3]+'</p>').join('')+link('candidates','All candidates');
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
    case 'report': return '<h1>Feedback report</h1><p>The full feedback report is coming in the next update of this mockup.</p>'+link('student','Back to dashboard');
    case 'practice': return '<h1>Practice arena</h1><p>Explore brain-drain</p>'+['React','Node.js','PostgreSQL'].map((x,i)=>'<details><summary>'+x+'</summary><p>'+['How would you handle a failed booking in the interface?','How does the API handle simultaneous requests?','Which constraint prevents duplicate bookings?'][i]+'</p><textarea aria-label="Practice answer" placeholder="Explain your approach"></textarea></details>').join('');
    case 'drills': return '<h1>How would you sort 50 million records that exceed available memory?</h1><form id="drill">'+['External merge sort','In-memory quicksort','Bubble sort','Load everything into an array'].map(x=>'<label><input required type="radio" name="method"> '+x+'</label>').join('')+'<label>Why?<textarea required></textarea></label><button>Compare reasoning</button></form>';
    case 'verified': return '<h1>Verified viva</h1><p>Timed · One attempt · No retries</p><form id="otp"><label>Proctor code<input required pattern="123456" inputmode="numeric" title="Use demo code 123456"></label>Demo code 123456<button>Open sample session</button></form>';
    case 'session': return '<h1>Explain one design decision you would reconsider.</h1><form id="session"><textarea required aria-label="Your answer"></textarea><button>Finish sample session</button></form>';
    case 'share': return '<h1>Share your report with Cefalo?</h1><label><input type="checkbox"> Allow access in this demo</label>'+link('student','Done');
    default: return link('home','Return home');
  }
}

function render(){
  document.querySelector(".account-menu").open = false;
  const route=location.hash.slice(1)||'home';
  $('#flow').classList.toggle('auth-page', /^(login|signup|reset)(-|$)/.test(route));
  $('#flow').classList.toggle('wide', route==='mock');
  $('#landing').classList.toggle('hidden',route!=='home');
  $('#student').classList.toggle('hidden',route!=='student');
  $('#flow').classList.toggle('hidden',['home','student'].includes(route));
  const back=/^(login|signup|reset|employer)/.test(route)?'home':/^(role|invite|candidate)/.test(route)?'employer':'student';
  $('#return').href='#'+back;
  const backLink = $('#return');
  const label = {home:'Home',student:'Student dashboard',employer:'Employer dashboard'}[back];
  backLink.title = label;
  backLink.setAttribute('aria-label',label);
  backLink.innerHTML = back === 'home'
    ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/></svg>'
    : label;
  panel.innerHTML=['home','student'].includes(route)?'':content(route);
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
  if(b.matches('.mic')){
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
panel.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  const arg=location.hash.split('-')[1];
  const data=new FormData(form);
  switch(form.id){
    case 'account': form.reset();go(arg);break;
    case 'reset': form.textContent='This is where a reset email would be sent. No email was sent.';break;
    case 'role': role=data.get('role');skills=data.getAll('skill');go('invite');break;
    case 'drill': form.querySelector('button').textContent='Review again';if(!form.querySelector('output'))form.insertAdjacentHTML('beforeend','<output>External merge sort sorts smaller batches in memory, writes them to disk, then merges them. The trade-off is extra disk I/O.</output>');break;
    case 'otp':go('session');break;
    case 'session':go('share');break;
  }
});
window.addEventListener('hashchange',render);
render();
