const defaults = {
  people: 'さくら\nはる\nひなた\nあおい',
  focus: '最初に結論を伝える\nまだ話していない人に意見を聞く\n良かった点を１つ共有する\n最後に次の一歩を確認する',
  tasks: '最初に近況を話す\nみんなに質問を１つ投げる\n会議の要点をまとめる\n最後に次のアクションを確認する',
};

const definitions = {
  order: { title: '発表順', reels: [['people', '参加者']] },
  focus: { title: '今日のテーマ', reels: [['focus', 'テーマ']] },
  pair: { title: '担当 × お題', reels: [['people', '担当'], ['tasks', 'お題']] },
};
const listTitles = { people: '参加者', focus: '今日のテーマ', tasks: 'お題' };
const storageKey = 'meeting-roulette:candidates:v1';
const selectionKey = 'meeting-roulette:selection:v1';
const maximum = 100;
const drawButton = document.querySelector('#draw');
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

const cards = Object.entries(definitions).map(([id, definition]) => {
  const card = document.querySelector('#draw-template').content.firstElementChild.cloneNode(true);
  card.querySelector('h2').textContent = definition.title;
  const checkbox = card.querySelector('input');
  checkbox.setAttribute('aria-label', `${definition.title}を今回使う`);
  checkbox.checked = selected.includes(id);
  const reels = definition.reels.map(([key, label]) => {
    const row = document.querySelector('#reel-template').content.firstElementChild.cloneNode(true);
    row.querySelector('.reel-label').textContent = label;
    const editButton = row.querySelector('.edit');
    editButton.setAttribute('aria-label', `${definition.title}の${label}を編集`);
    editButton.addEventListener('click', () => edit(key));
    card.querySelector('.reels').append(row);
    return {
      key, label, editButton,
      window: row.querySelector('.reel'),
      value: row.querySelector('.reel-value'),
      summary: row.querySelector('.candidates'),
    };
  });
  checkbox.addEventListener('change', () => {
    save(selectionKey, cards.filter(entry => entry.checkbox.checked).map(entry => entry.id));
    updateButton();
  });
  return { id, card, checkbox, reels, outcome: card.querySelector('.outcome') };
});

document.querySelector('#draws').append(...cards.map(entry => entry.card));

function refresh(key) {
  for (const card of cards) {
    if (!card.reels.some(reel => reel.key === key)) continue;
    card.outcome.replaceChildren();
    for (const reel of card.reels) {
      reel.options = candidates(lists[reel.key]);
      const count = reel.options.length;
      reel.value.textContent = '—';
      reel.value.removeAttribute('title');
      reel.summary.textContent = count ? reel.options.join('、') : '候補を追加してください';
      if (count > maximum) reel.summary.textContent = `候補を ${maximum} 件以内にしてください。 ${reel.summary.textContent}`;
      if (reel.summary.scrollHeight > reel.summary.clientHeight) {
        reel.summary.tabIndex = 0;
        reel.summary.setAttribute('aria-label', `${reel.label}の候補一覧`);
      } else {
        reel.summary.removeAttribute('tabindex');
        reel.summary.removeAttribute('aria-label');
      }
    }
  }
  updateButton();
}

function updateButton() {
  const active = cards.filter(entry => entry.checkbox.checked);
  const ready = active.length && active.every(entry =>
    entry.reels.every(reel => reel.options?.length && reel.options.length <= maximum));
  drawButton.disabled = spinning || !ready;
  drawButton.textContent = spinning ? '抽選中…' : '選んだ抽選を回す';
}

candidateInput.addEventListener('input', updateEditor);
document.querySelector('#cancel').addEventListener('click', () => editor.close());
editor.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  if (lists[editing] !== candidateInput.value) {
    lists[editing] = candidateInput.value;
    save(storageKey, lists);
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

function spin(reel, winner, duration) {
  reel.value.removeAttribute('title');
  return new Promise(resolve => {
    function finish() {
      reel.window.removeAttribute('data-spinning');
      reel.value.textContent = winner;
      reel.value.title = winner;
      resolve();
    }
    if (!duration) {
      finish();
      return;
    }
    reel.window.setAttribute('data-spinning', '');
    reel.value.textContent = pick(reel.options);
    const interval = setInterval(() => {
      reel.value.textContent = pick(reel.options);
    }, 90);
    setTimeout(() => {
      clearInterval(interval);
      finish();
    }, duration);
  });
}

async function draw(entry, reducedMotion) {
  const order = entry.id === 'order' ? shuffle(entry.reels[0].options) : [];
  const winners = order.length ? [order[0]] : entry.reels.map(reel => pick(reel.options));
  entry.outcome.replaceChildren();
  await Promise.all(entry.reels.map((reel, index) =>
    spin(reel, winners[index], reducedMotion ? 0 : 810 + 270 * index)));
  if (order.length) {
    const list = document.createElement('ol');
    for (const name of order) {
      const item = document.createElement('li');
      item.textContent = name;
      list.append(item);
    }
    entry.outcome.append(list);
  } else {
    entry.outcome.textContent = winners.join(' × ');
  }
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
  setSpinning(true);
  try {
    await Promise.all(active.map(entry => draw(entry, reducedMotion)));
  } finally {
    setSpinning(false);
  }
});

Object.keys(lists).forEach(refresh);
