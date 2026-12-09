const defaults = {
  people: 'さくら\nはる\nひなた\nあおい',
  focus: '最初に結論を伝える\nまだ話していない人に意見を聞く\n良かった点を１つ共有する\n最後に次の一歩を確認する',
  tasks: '最初に近況を話す\nみんなに質問を１つ投げる\n会議の要点をまとめる\n最後に次のアクションを確認する',
  icebreaker: '最近ちょっと嬉しかったことは？\n今の気分を天気で表すと？\n最近誰かに勧めたいものは？\n今日の自分にひと言かけるなら？',
};

const definitions = {
  order: [['people', '参加者']],
  focus: [['focus', 'テーマ']],
  pair: [['people', '参加者'], ['tasks', 'お題']],
  icebreaker: [['icebreaker', '質問']],
};
const listTitles = {
  people: '参加者',
  focus: '今日のテーマ',
  tasks: 'お題',
  icebreaker: 'アイスブレイクの質問',
};
const storageKey = 'meeting-roulette:candidates:v1';
const selectionKey = 'meeting-roulette:selection:v1';
const maximum = 100;
const drawButton = document.querySelector('#draw');
const empty = document.querySelector('#empty');
const results = document.querySelector('#results');
const resultsList = results.querySelector('.results-list');
const warning = document.querySelector('#storage-warning');
const editor = document.querySelector('#editor');
const editorTitle = document.querySelector('#editor-title');
const candidateInput = document.querySelector('#candidate-input');
const editorMessage = document.querySelector('#editor-message');
const lists = { ...defaults };
let selected = ['pair'];
let editing;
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
if (Array.isArray(savedSelection)) selected = savedSelection;

function edit(key) {
  editing = key;
  editorTitle.textContent = `${listTitles[key]}を編集`;
  candidateInput.value = lists[key];
  updateEditor();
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
      key, label, editButton,
      window: row.querySelector('.reel'),
      value: row.querySelector('.reel-value'),
      strip: row.querySelector('.reel-strip'),
      edges: [...row.querySelectorAll('.reel-edge')],
      summary: row.querySelector('.candidates'),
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
      showReel(reel, '—', reel.options[0], reel.options[1]);
      reel.summary.textContent = count ? reel.options.join('、') : '候補を追加してください';
      if (count > maximum) reel.summary.textContent = `候補を ${maximum} 件以内にしてください。 ${reel.summary.textContent}`;
      reel.summary.tabIndex = 0;
      reel.summary.setAttribute('aria-label', `${reel.label}の候補一覧`);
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
    return orderList(order);
  }

  const winners = entry.reels.map(reel => pick(reel.options));
  await Promise.all(entry.reels.map((reel, index) =>
    spin(reel, winners[index], index, reducedMotion)));
  return document.createTextNode(winners.join(' × '));
}

function showResults(entries, values, reducedMotion) {
  const sections = entries.map((entry, index) => {
    const section = document.createElement('section');
    section.className = 'result-item';
    section.dataset.kind = entry.id;
    const heading = document.createElement('h3');
    heading.textContent = entry.title;
    section.append(heading, values[index]);
    return section;
  });
  resultsList.replaceChildren(...sections);
  results.hidden = false;
  results.focus({ preventScroll: true });
  results.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });
}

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
