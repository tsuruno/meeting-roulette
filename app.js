const defaults = {
  people: 'さくら\nはる\nひなた\nあおい',
  orderPrompt: '今朝早く起きた人から\nスマホの充電残量が少ない人から\n今日最初に飲み物を飲んだのが早い人から\n次の誕生日が近い人から\n今日、家を出るのが早かった人から',
  focus: '最初に結論を伝える\nまだ話していない人に意見を聞く\n良かった点を１つ共有する\n最後に次の一歩を確認する',
  icebreaker: '最近ちょっと嬉しかったことは？\n今の気分を天気で表すと？\n最近誰かに勧めたいものは？\n今日の自分にひと言かけるなら？',
};

const definitions = {
  facilitator: [['people', '参加者']],
  order: [['people', '参加者']],
  'order-prompt': [['orderPrompt', 'このお題で発表順を決める']],
  focus: [['focus', 'テーマ']],
  icebreaker: [['people', '話す人'], ['icebreaker', '質問']],
};
const listTitles = {
  people: '参加者',
  orderPrompt: '順番を決めるお題',
  focus: '今日のテーマ',
  icebreaker: 'アイスブレイクの質問',
};
const storageKey = 'meeting-roulette:candidates:v1';
const selectionKey = 'meeting-roulette:selection:v1';
const maximum = 100;
const drawButton = document.querySelector('#draw');
const empty = document.querySelector('#empty');
const results = document.querySelector('#results');
const resultsList = results.querySelector('.results-list');
const copyButton = document.querySelector('#copy-results');
const copyStatus = document.querySelector('#copy-status');
const warning = document.querySelector('#storage-warning');
const editor = document.querySelector('#editor');
const editorTitle = document.querySelector('#editor-title');
const candidateInput = document.querySelector('#candidate-input');
const editorMessage = document.querySelector('#editor-message');
const lists = { ...defaults };
let selected = ['facilitator'];
let editing;
let pointerStartedOutside = false;
let resultsText = '';
let spinning = false;

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    warning.textContent = 'ブラウザーの保存データを読み込めませんでした。';
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    warning.textContent = '';
  } catch {
    warning.textContent = 'ブラウザーに保存できませんでした。このページを開いている間は使えます。';
  }
}

function candidates(text) {
  return [...new Set(text.split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
}

const savedLists = load(storageKey);
for (const key of Object.keys(lists)) {
  if (typeof savedLists?.[key] === 'string') lists[key] = savedLists[key];
}
const savedSelection = load(selectionKey);
if (Array.isArray(savedSelection)) {
  selected = savedSelection.filter(id => Object.hasOwn(definitions, id));
  if (!selected.length && savedSelection.includes('pair')) selected.push('facilitator');
}

function edit(key) {
  editing = key;
  editorTitle.textContent = `${listTitles[key]}を編集`;
  candidateInput.value = lists[key];
  updateEditor();
  pointerStartedOutside = false;
  editor.showModal();
}

function updateEditor() {
  const count = candidates(candidateInput.value).length;
  editorMessage.textContent = `${count} 件の候補（最大 ${maximum} 件。空行・重複は除外）`;
  candidateInput.setCustomValidity(count > maximum ? `${maximum} 件以内にしてください。` : '');
}

const cards = [...document.querySelectorAll('[data-draw]')].map(card => {
  const id = card.dataset.draw;
  const title = card.querySelector('h2').textContent;
  const checkbox = document.querySelector(`.selector input[value="${id}"]`);
  checkbox.checked = selected.includes(id);
  const reels = definitions[id].map(([key, label]) => {
    const row = document.querySelector('#reel-template').content.firstElementChild.cloneNode(true);
    row.querySelector('.reel-label').textContent = label;
    const editButton = row.querySelector('.edit');
    editButton.setAttribute('aria-label', `${title}の${label}を編集`);
    editButton.addEventListener('click', () => edit(key));
    card.querySelector('.reels').append(row);
    return {
      key, editButton,
      window: row.querySelector('.reel'),
      value: row.querySelector('.reel-value'),
      strip: row.querySelector('.reel-strip'),
      edges: [...row.querySelectorAll('.reel-edge')],
      error: row.querySelector('.reel-error'),
    };
  });
  checkbox.addEventListener('change', () => {
    save(selectionKey, cards.filter(entry => entry.checkbox.checked).map(entry => entry.id));
    results.hidden = true;
    updateSelection();
  });
  return { id, title, card, checkbox, reels };
});

function refresh(key) {
  for (const card of cards) {
    if (!card.reels.some(reel => reel.key === key)) continue;
    for (const reel of card.reels) {
      reel.options = candidates(lists[reel.key]);
      const count = reel.options.length;
      resetOrderReel(reel);
      reel.window.removeAttribute('data-landed');
      showReel(reel, '—');
      const message = count > maximum ? `候補を ${maximum} 件以内にしてください。` : '編集から候補を追加してください。';
      reel.error.hidden = count > 0 && count <= maximum;
      reel.error.textContent = reel.error.hidden ? '' : message;
    }
  }
  updateButton();
}

function updateSelection() {
  for (const entry of cards) entry.card.hidden = !entry.checkbox.checked;
  empty.hidden = cards.some(entry => entry.checkbox.checked);
  updateButton();
}

function updateButton() {
  const active = cards.filter(entry => entry.checkbox.checked);
  const ready = active.length && active.every(entry =>
    entry.reels.every(reel => reel.options?.length && reel.options.length <= maximum));
  drawButton.disabled = spinning || !ready;
  drawButton.textContent = spinning ? '抽選中…' : '選んだスロットを回す';
}

candidateInput.addEventListener('input', updateEditor);
document.querySelector('#cancel').addEventListener('click', () => editor.close());

function isBackdrop(event) {
  if (event.target !== editor) return false;
  const { left, right, top, bottom } = editor.getBoundingClientRect();
  return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
}

editor.addEventListener('pointerdown', event => { pointerStartedOutside = isBackdrop(event); });
editor.addEventListener('click', event => {
  if (pointerStartedOutside && isBackdrop(event)) editor.close();
  pointerStartedOutside = false;
});
editor.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  if (lists[editing] !== candidateInput.value) {
    lists[editing] = candidateInput.value;
    save(storageKey, lists);
    results.hidden = true;
    refresh(editing);
  }
  editor.close();
});

function shuffle(items) {
  const ordered = [...items];
  for (let index = ordered.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [ordered[index], ordered[other]] = [ordered[other], ordered[index]];
  }
  return ordered;
}

function pick(options) {
  return options[Math.floor(Math.random() * options.length)];
}

function showReel(reel, center, top = '', bottom = '') {
  reel.value.textContent = center;
  reel.edges[0].textContent = top;
  reel.edges[1].textContent = bottom;
}

async function spin(reel, winner, reelIndex, reducedMotion) {
  reel.window.removeAttribute('data-landed');
  if (!reducedMotion) {
    const options = reel.options;
    const steps = [72, 72, 78, 85, 100, 122, 154, 210, 300];
    if (reelIndex) steps.unshift(72, 72, 72);
    const winnerIndex = options.indexOf(winner);
    const at = offset => options[((winnerIndex + offset) % options.length + options.length) % options.length];
    reel.window.setAttribute('data-spinning', '');
    for (const [index, duration] of steps.entries()) {
      const offset = index - steps.length + 1;
      showReel(reel, at(offset), at(offset - 1), at(offset + 1));
      await reel.strip.animate(
        [{ transform: 'translateY(33.333%)' }, { transform: 'translateY(0)' }],
        { duration, easing: index === steps.length - 1 ? 'cubic-bezier(.1,.7,.3,1)' : 'linear' }
      ).finished;
    }
    reel.window.removeAttribute('data-spinning');
  }
  showReel(reel, winner);
  reel.window.setAttribute('data-landed', '');
}

function orderList(names) {
  const list = document.createElement('ol');
  for (const name of names) {
    const item = document.createElement('li');
    item.textContent = name;
    list.append(item);
  }
  return list;
}

function resetOrderReel(reel) {
  reel.window.querySelector('.reel-order')?.remove();
  reel.strip.hidden = false;
}

async function draw(entry, reducedMotion) {
  if (entry.id === 'order') {
    const reel = entry.reels[0];
    const order = shuffle(reel.options);
    resetOrderReel(reel);
    await spin(reel, order[0], 0, reducedMotion);
    const list = orderList(order);
    list.className = 'reel-order';
    list.setAttribute('aria-label', '発表順');
    list.tabIndex = 0;
    reel.strip.hidden = true;
    reel.window.append(list);
    return order;
  }

  const winners = entry.reels.map(reel => pick(reel.options));
  await Promise.all(entry.reels.map((reel, index) =>
    spin(reel, winners[index], index, reducedMotion)));
  return winners.join(' × ');
}

function showResults(entries, values, reducedMotion) {
  const sections = entries.map((entry, index) => {
    const section = document.createElement('section');
    section.className = 'result-item';
    section.dataset.kind = entry.id;
    const heading = document.createElement('h3');
    heading.textContent = entry.title;
    const value = values[index];
    section.append(heading, Array.isArray(value) ? orderList(value) : value);
    return section;
  });
  const blocks = entries.map((entry, index) => {
    const value = values[index];
    const lines = Array.isArray(value) ? value.map((name, rank) => `${rank + 1}. ${name}`).join('\n') : value;
    return `${entry.title}\n${lines}`;
  });
  resultsText = `抽選結果\n\n${blocks.join('\n\n')}`;
  copyStatus.hidden = true;
  resultsList.replaceChildren(...sections);
  results.hidden = false;
  results.focus({ preventScroll: true });
  results.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });
}

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(resultsText);
    copyStatus.textContent = '抽選結果をコピーしました。';
  } catch {
    copyStatus.textContent = 'コピーできませんでした。結果のテキストを選択してコピーしてください。';
  }
  copyStatus.hidden = false;
});

function setSpinning(value) {
  spinning = value;
  for (const entry of cards) {
    entry.checkbox.disabled = value;
    entry.reels.forEach(reel => { reel.editButton.disabled = value; });
  }
  updateButton();
}

drawButton.addEventListener('click', async () => {
  const active = cards.filter(entry => entry.checkbox.checked);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  results.hidden = true;
  setSpinning(true);
  try {
    const values = await Promise.all(active.map(entry => draw(entry, reducedMotion)));
    showResults(active, values, reducedMotion);
  } finally {
    setSpinning(false);
  }
});

Object.keys(lists).forEach(refresh);

updateSelection();
