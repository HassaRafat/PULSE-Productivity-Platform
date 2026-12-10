import { supabase, configured } from './supabase.js';
const form = document.querySelector('#authForm');
const signupTab = document.querySelector('#signupTab');
const loginTab = document.querySelector('#loginTab');
const title = document.querySelector('#authTitle');
const subtitle = document.querySelector('#authSubtitle');
const nameField = document.querySelector('#nameField');
const submit = document.querySelector('#authSubmit');
const message = document.querySelector('#authMessage');
const resendBtn = document.querySelector('#resendBtn');
const emailRedirectTo = new URL('app.html', location.href).href;
let mode = new URLSearchParams(location.search).get('mode') === 'login' ? 'login' :
  (new URLSearchParams(location.search).get('mode') === 'signup' ? 'signup' : 'signup');
function setMode(next) {
  mode = next; signupTab.classList.toggle('active', mode === 'signup'); loginTab.classList.toggle('active', mode === 'login');
  nameField.hidden = mode === 'login'; title.textContent = mode === 'signup' ? 'Create your account' : 'Welcome back';
  subtitle.textContent = mode === 'signup' ? 'A little more focus starts here.' : 'Your workspace is right where you left it.';
  submit.innerHTML = mode === 'signup' ? 'Create account <span>↗</span>' : 'Log in <span>↗</span>';
}
signupTab.addEventListener('click', () => { setMode('signup'); message.textContent = ''; resendBtn.hidden = true; });
loginTab.addEventListener('click', () => { setMode('login'); message.textContent = ''; resendBtn.hidden = true; });
setMode(mode);
if (!configured) message.textContent = 'Setup needed: add your Supabase URL and anon key in js/config.js. See README.md.';
form.addEventListener('submit', async e => {
  e.preventDefault(); message.textContent = ''; resendBtn.hidden = true;
  if (!configured) { message.textContent = 'Connect Supabase first. Follow the setup guide in README.md.'; return; }
  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#password').value;
  submit.disabled = true; submit.textContent = 'Please wait…';
  try {
    if (mode === 'signup') {
      const fullName = document.querySelector('#fullName').value.trim();
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName }, emailRedirectTo } });
      if (error) throw error;
      if (data.session) location.href = 'app.html';
      else { message.textContent = 'Account created. Check your email to confirm your address, then log in.'; resendBtn.hidden = false; }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      location.href = 'app.html';
    }
  } catch (err) { message.textContent = err.message || 'Something went wrong. Please try again.'; if (/not confirmed/i.test(err.message || '')) resendBtn.hidden = false; }
  finally { submit.disabled = false; setMode(mode); }
});
resendBtn.addEventListener('click', async () => {
  const email = document.querySelector('#email').value.trim();
  if (!email) { message.textContent = 'Enter your email address first.'; return; }
  resendBtn.disabled = true;
  const { error } = await supabase.auth.resend({ type: 'signup', email, options: { emailRedirectTo } });
  message.textContent = error ? error.message : 'Confirmation email sent again. Check your inbox (and spam).';
  resendBtn.disabled = false;
});
