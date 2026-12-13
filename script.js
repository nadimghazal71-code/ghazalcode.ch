// The two URLs also work as ordinary static pages, without this script.
const language = () => document.documentElement.lang.slice(0, 2);
const selector = s => document.querySelector(s);
const page = code => code === 'de' ? '/de/' : '/';

function remember(code) {
  try { localStorage.setItem('lang', code); } catch { /* Storage may be disabled. */ }
}

function initialLanguage() {
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  let code = language();
  if (requested === 'de' || requested === 'en') {
    code = requested;
    remember(code);
  } else if (url.pathname === '/') {
    try { if (localStorage.getItem('lang') === 'de') code = 'de'; } catch {}
  }
  if (code !== language()) {
    url.pathname = page(code);
    location.replace(url);
    return false;
  }
  return true;
}

function showTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.tagName === 'DETAILS') target.open = true;
  target.scrollIntoView();
}

// Swap both the static body and localised metadata. No contact data in storage.
async function changeLanguage(url, push) {
  const form = selector('form');
  if (form.querySelector('button').disabled) return;
  try {
    const response = await fetch(url);
    if (!response.ok) throw Error('Page unavailable');
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    if (!doc.querySelector('#projects') || !form.isConnected) return;
    const nextForm = doc.querySelector('form');
    for (const name of ['name', 'email', 'message']) {
      nextForm.elements[name].value = form.elements[name].value;
    }
    doc.querySelector('#amount').value = selector('#amount').value;
    for (const details of document.querySelectorAll('details[open]')) {
      doc.getElementById(details.id).open = true;
    }
    const meta = 'meta[property],meta[name="description"],meta[name^="twitter"],link[rel="canonical"]';
    document.head.querySelectorAll(meta).forEach(el => el.remove());
    document.head.append(...doc.head.querySelectorAll(meta));
    document.title = doc.title;
    document.documentElement.lang = doc.documentElement.lang;
    document.body.replaceWith(doc.body);
    if (push) history.pushState(null, '', url);
    remember(language());
    enhance();
    showTarget();
    selector('.switch [aria-current]').focus({ preventScroll: true });
  } catch {
    location.assign(url);
  }
}

function navigation() {
  const toggle = selector('#menu');
  const nav = selector('#nav');
  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  toggle.onclick = () => menu(!nav.classList.contains('open'));
  document.body.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      menu(false);
      toggle.focus();
    }
  });
  document.body.addEventListener('click', e => {
    if (!toggle.contains(e.target)) menu(false);
  });
  for (const link of document.querySelectorAll('.switch a')) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.lang === language()) return;
      const url = new URL(location.href);
      url.pathname = page(link.lang);
      url.searchParams.set('lang', link.lang);
      changeLanguage(url, true);
    };
  }
}

function preview() {
  const amount = selector('#amount');
  const result = selector('#result');
  function check() {
    const raw = amount.value.trim().replace(',', '.');
    let state = 'good';
    if (!/^-?\d+(\.\d{1,2})?$/.test(raw)) state = 'invalid';
    else if (Number(raw) < 0.01) state = 'low';
    else if (Number(raw) > 999999999.99) state = 'high';
    amount.setAttribute('aria-invalid', String(state !== 'good'));
    result.className = state === 'good' ? 'ok' : 'error';
    result.textContent = result.dataset[state];
  }
  selector('.demo-controls').hidden = false;
  amount.oninput = check;
  selector('#zero').onclick = () => { amount.value = '0.00'; check(); };
  selector('#reset').onclick = () => { amount.value = amount.defaultValue; check(); };
  check();

  // The preview is independent of progress in the live app.
  const exercises = document.querySelectorAll('.exercise');
  exercises[0].hidden = false;
  exercises.forEach((exercise, index) => {
    const choices = exercise.querySelectorAll('.choices button');
    const output = exercise.querySelector('output');
    const pair = exercise.querySelector('.feedback span');
    const next = exercise.querySelector('.feedback button');
    const question = exercise.querySelector('strong');
    const sentence = question.textContent;
    for (const button of choices) {
      button.onclick = () => {
        const correct = button.textContent === exercise.dataset.answer;
        button.className = correct ? 'right' : 'wrong';
        output.textContent = correct ? output.dataset.ok : output.dataset.retry;
        if (!correct) return;
        question.textContent = sentence.replace('___', exercise.dataset.answer);
        for (const choice of choices) choice.disabled = true;
        pair.hidden = next.hidden = false;
        next.focus({ preventScroll: true });
      };
    }
    const initial = output.textContent;
    next.onclick = () => {
      exercise.hidden = true;
      question.textContent = sentence;
      output.textContent = initial;
      pair.hidden = next.hidden = true;
      for (const choice of choices) {
        choice.disabled = false;
        choice.className = '';
      }
      const following = exercises[(index + 1) % exercises.length];
      following.hidden = false;
      following.querySelector('strong').focus({ preventScroll: true });
    };
  });

  const views = selector('.views');
  views.hidden = false;
  const tabs = views.querySelectorAll('button');
  tabs.forEach((button, index) => {
    button.onclick = () => {
      tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(index === i)));
      views.querySelectorAll('p').forEach((p, i) => { p.hidden = index !== i; });
    };
  });
}

function contact() {
  const form = selector('form');
  const submit = form.querySelector('button');
  const status = form.querySelector('[role="status"]');
  form.hidden = false;
  form.onsubmit = async event => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    if (fields._honey || submit.disabled) return;
    submit.disabled = true;
    status.textContent = form.dataset.loading;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, _subject: 'New message from ghazalcode.ch',
                               _template: 'table', _captcha: 'false' }),
        signal: AbortSignal.timeout(20000)
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw Error('Relay failed');
      status.textContent = form.dataset.ok;
      form.reset();
    } catch {
      status.textContent = form.dataset.fail;
    } finally {
      submit.disabled = false;
    }
  };
}

function headerName() {
  selector('.logo b').hidden = window.scrollY < 200;
}

function enhance() {
  headerName();
  document.body.classList.add('js');
  navigation();
  preview();
  contact();
}

if (initialLanguage()) {
  enhance();
  window.addEventListener('scroll', headerName, { passive: true });
  window.addEventListener('hashchange', showTarget);
  window.addEventListener('popstate', () => {
    if (location.pathname !== page(language())) changeLanguage(new URL(location.href), false);
  });
  document.fonts.ready.then(showTarget);
}
