const $ = selector => document.querySelector(selector);
const panel = $('#screen');
let language = 'English';
const safe = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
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
    case 'employer': return '<h1>Employer dashboard</h1>'+link('home','Log out');
    default: return link('home','Return home');
  }
}

function render(){
  const route=location.hash.slice(1)||'home';
  $('#flow').classList.toggle('auth-page', /^(login|signup|reset)(-|$)/.test(route));
  $('#landing').classList.toggle('hidden',route!=='home');
  $('#student').classList.toggle('hidden',route!=='student');
  $('#flow').classList.toggle('hidden',['home','student'].includes(route));
  const back=/^(login|signup|reset|employer)/.test(route)?'home':/^(role|invite|candidate)/.test(route)?'employer':'student';
  $('#return').href='#'+back;
  $('#return').textContent={home:'Home',student:'Student dashboard',employer:'Employer dashboard'}[back];
  panel.innerHTML=['home','student'].includes(route)?'':content(route);
  window.scrollTo(0,0);
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b)return;
  if(b.matches('.login-trigger'))go('login');
  else if(b.dataset.nav)go(b.closest('#landing')?'login-'+b.dataset.nav:b.dataset.nav);
  else if(b.dataset.action)go(b.dataset.action);
  else if(b.dataset.language){
    language=b.dataset.language;
    document.querySelectorAll('[data-language]').forEach(x=>{
      x.classList.toggle('selected',x===b);
      x.setAttribute('aria-pressed',x===b);
      x.querySelector('.check')?.remove();
    });
    b.insertAdjacentHTML('beforeend','<span class="check">✓</span>');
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

  }
});
window.addEventListener('hashchange',render);
render();
