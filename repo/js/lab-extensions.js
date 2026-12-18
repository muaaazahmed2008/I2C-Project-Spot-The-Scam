/* Extend the native lab without changing its account or score model. */
(() => {
  const modules = {
    sites: { title: 'Fake Website', count: 3, description: 'Compare convincing login pages and uncover deceptive addresses.' },
    chat: { title: 'Scam Chat', count: 4, description: 'Face a new scam conversation and choose the safest replies.' },
    mal: { title: 'Malware or Safe?', count: 5, description: 'Investigate fresh files, app sources and suspicious permissions.' },
    phish: { title: 'Phishing Inbox', count: 10, description: 'Investigate messages, collect evidence and make your verdict.' },
  };
  const assets = {};
  const requests = {};
  const pending = {};
  const levels = {};
  const original = { sites: startSites, chat: startChat, mal: startMal };
  const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const decode = (value) => { const el = document.createElement('textarea'); el.innerHTML = value; return el.value; };
  const image = (name) => assets[name] ? `<img src="${esc(assets[name])}" alt="${name === 'scout' ? 'Scout, your cyber analyst' : name === 'guardian' ? 'Guardian celebrates your correct answer' : 'Detective encourages another look'}" width="112" height="132">` : '';

Object.assign(assets,{"scout": "assets/images/scout.png", "guardian": "assets/images/guardian.png", "detective": "assets/images/detective.png"});
    function guide(id) {
    return `<div class="ai-guide"><span data-character="scout">${image('scout')}</span><div><span class="pg-bot-label">● SCOUT · OFFLINE TRAINING COACH</span><h3>Choose your difficulty</h3><p>${modules[id].description}</p></div></div>`;
  }
  function levelScreen(id, error = '') {
    const module = modules[id], busy = Boolean(pending[id]);
    const details = {
      easy: ['Clear warning signs', 'Build confidence with straightforward clues.'],
      medium: ['Convincing disguises', 'Separate plausible requests from suspicious details.'],
      hard: ['Subtle deception', 'Look closer at polished but misleading evidence.'],
    };
    $(`#${id}`).innerHTML = `<div class="pg-shell ${busy ? 'ai-loading' : ''}"><div class="pg-top"><div class="pg-mission"><div class="pg-emblem" aria-hidden="true">${id === 'sites' ? '🌐' : id === 'chat' ? '💬' : '🦠'}</div><div><p class="pg-kicker">OFFLINE TRAINING BOT</p><h2>${module.title}</h2></div></div><button class="pg-quit" onclick="goHome()">← Dashboard</button></div>${guide(id)}<div class="pg-levels">${Object.entries(PHISH_LEVELS).map(([key, level]) => `<button class="pg-level ${key}" onclick="generateModule('${id}','${key}')" ${busy ? 'disabled' : ''}><span class="pg-level-icon" aria-hidden="true">${level.icon}</span><b>${level.name}</b><strong>${details[key][0]}</strong><small>${details[key][1]}</small><span class="pg-level-foot">${module.count} AI ${id === 'chat' ? 'turns' : 'cases'} <span>→</span></span></button>`).join('')}</div><div class="pg-bot-status ${error ? 'ai-level-error' : ''}" role="status" aria-live="polite">${busy ? `Scout is preparing your ${module.count} ${id === 'chat' ? 'turn' : 'case'} mission…` : esc(error || 'Scout is ready. A practice mission awaits.')}</div></div>`;
  }
  function startModule(id) { requests[id] = (requests[id] || 0) + 1; levelScreen(id); }
  startSites = () => startModule('sites');
  startChat = () => startModule('chat');
  startMal = () => startModule('mal');

  window.generateModule = async (id, difficulty) => {
    if (!original[id] || !PHISH_LEVELS[difficulty] || pending[id]) return;
    pending[id] = true;
    const request = requests[id] = (requests[id] || 0) + 1;
    levelScreen(id);
    let error = '';
    try {
      if (!window.spotTheScamAI?.training) throw new Error('Scout is connecting. Please try again shortly.');
      const result = await window.spotTheScamAI.training({ module: id, difficulty });
      if (!result.ok) throw new Error(result.error);
      if (request !== requests[id] || $(`#${id}`).hidden) return;
      levels[id] = difficulty;
      if (id === 'sites') SITES.splice(0, SITES.length, ...result.cases.map(c => ({ name: c.title, real: c.primary, fake: c.secondary, why: c.explanation })));
      if (id === 'mal') MF.splice(0, MF.length, ...result.cases.map(c => ({ n: c.title, src: c.primary, p: c.secondary, bad: c.unsafe ? 1 : 0, why: c.explanation })));
      if (id === 'chat') CH.splice(0, CH.length, ...result.cases.map(c => ({ b: c.messages.map(decode), o: c.options.map(o => [o.text, o.points, o.explanation]), identity: c.title })));
      original[id]();
      if (id === 'chat') {
        const sender = $('#chat .pg-msghead b');
        if (sender) sender.innerHTML = result.cases[0].title;
        $('#chat .pg-brief p').textContent = 'An unexpected message has arrived. Choose the safest reply at each turn.';
      }
    } catch (failure) { error = failure.message || 'Scout could not prepare this mission. Please try again.'; }
    finally {
      pending[id] = false;
      if (!$(`#${id}`).hidden && $(`#${id} .pg-levels`)) levelScreen(id, error);
    }
  };

  const nativePhishLevels = drawPhishLevels;
  drawPhishLevels = (error = '') => {
    nativePhishLevels(error);
    const intro = $('#phish .pg-level-intro');
    if (intro) intro.outerHTML = guide('phish');
  };

  function mountCoach(id) {
    const section = $(`#${id}`), body = section.querySelector('.pg-body');
    if (!body || section.querySelector('.ai-coach')) return;
    const kicker = section.querySelector('.pg-kicker');
    if (kicker && id !== 'phish') kicker.textContent = 'SCOUT · OFFLINE PRACTICE MISSION';
    const tag = section.querySelector('.pg-mission h2');
    if (tag && levels[id]) tag.insertAdjacentHTML('beforeend', `<span class="ai-level-tag">${PHISH_LEVELS[levels[id]].name}</span>`);
    const coach = document.createElement('details');
    coach.className = 'ai-coach';
    coach.innerHTML = `<summary><span data-character="scout">${image('scout')}</span><span>Ask Scout<small>Your offline training coach</small></span><span class="ai-chevron" aria-hidden="true">›</span></summary><form><input aria-label="Question for Scout" placeholder="What should I look for?" maxlength="500" required><button class="pg-btn-alt" type="submit" aria-label="Send question" title="Send question">↑</button></form><div class="ai-coach-output" role="status" aria-live="polite"></div>`;
    body.appendChild(coach);
    coach.querySelector('form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = coach.querySelector('input'), send = coach.querySelector('button'), output = coach.querySelector('.ai-coach-output');
      const question = input.value.trim();
      if (!question || send.disabled) return;
      send.disabled = true; output.textContent = 'Scout is thinking…';
      const visible = section.querySelector('.pg-message, .pg-sites-grid');
      try {
        if (!window.spotTheScamAI?.ask) throw new Error('Scout is connecting. Please try again.');
        const result = await window.spotTheScamAI.ask({ module: id, question, context: (visible?.textContent || '').slice(0, 4000) });
        output.textContent = result.ok ? result.answer : result.error;
      } catch (failure) { output.textContent = failure.message || 'Scout is unavailable. Your mission is still ready.'; }
      finally { send.disabled = false; }
    });
  }
  const observer = new MutationObserver(() => {
    for (const id of Object.keys(modules)) mountCoach(id);
  });
  for (const id of Object.keys(modules)) observer.observe($(`#${id}`), { childList: true, subtree: true });

  const nativeFX = fx;
  fx = (correct) => {
    nativeFX(correct);
    if (correct) window.unlockCelebration?.playCorrect();
    queueMicrotask(() => {
      const section = [...document.querySelectorAll('main > section')].find(el => !el.hidden);
      if (!section || !modules[section.id]) return;
      section.querySelector('.ai-feedback')?.remove();
      const character = correct ? 'guardian' : 'detective';
      const feedback = `<div class="ai-feedback ${correct ? 'correct' : 'incorrect'}" role="status"><span data-character="${character}">${image(character)}</span><div><b>${correct ? 'Guardian · Great judgment!' : 'Detective · Let’s look closer.'}</b><small>${correct ? 'You spotted the safest move. Keep it up.' : 'Every clue is a chance to learn. Review the evidence below.'}</small></div></div>`;
      const target = section.querySelector('#pfb, #sfb, #mfb');
      if (target) target.insertAdjacentHTML('afterbegin', feedback);
      else section.querySelector('.pg-message')?.insertAdjacentHTML('afterend', feedback);
      if (target) target.scrollIntoView({ block: 'nearest', behavior: RM ? 'instant' : 'smooth' });
    });
  };

  // Ignore stale submissions after a turn is answered, including double clicks.
  const nativePick = pick;
  let lastChat, lastTurn = -1;
  pick = (index) => {
    if (!C || !CH[C.i]?.o[index] || (C === lastChat && C.i === lastTurn)) return;
    lastChat = C; lastTurn = C.i;
    nativePick(index);
  };
})();
