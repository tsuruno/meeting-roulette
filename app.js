const defaults = {
  people: 'さくら\nはる\nひなた\nあおい',
  focus: '最初に結論を伝える\nまだ話していない人に意見を聞く\n良かった点を１つ共有する\n最後に次の一歩を確認する',
  tasks: '最初に近況を話す\nみんなに質問を１つ投げる\n会議の要点をまとめる\n最後に次のアクションを確認する',
};

const modes = {
  order: { wheels: ['people'], note: '参加者全員の発表順を、重複なしで決めます。', action: '発表順を決める' },
  focus: { wheels: ['focus'], note: '今日の会議でみんなが意識することを１つ選びます。', action: 'テーマを引く' },
  pair: { wheels: ['people', 'tasks'], note: '上で担当者、下でお題を引いて「誰が何をするか」を決めます。', action: '２つのルーレットを回す' },
};
const titles = { people: '参加者', focus: '会議で意識すること', tasks: 'お題' };
const colors = ['#d3ff82', '#c8b0ff', '#ffd087', '#ffaeb9', '#93ecd7', '#a9c8ff'];
const storageKey = 'meeting-roulette:candidates:v1';
const fullTurn = 2 * Math.PI;
const maximum = 100;
const wheelContainer = document.querySelector('#wheels');
const drawButton = document.querySelector('#draw');
const result = document.querySelector('#result');
const tabs = [...document.querySelectorAll('[data-mode]')];
const warning = document.querySelector('#storage-warning');
const lists = { ...defaults };
let mode = 'pair';
let wheels = [];

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const key of Object.keys(defaults)) {
    if (typeof saved?.[key] === 'string') lists[key] = saved[key];
  }
} catch {
  warning.textContent = '保存済みの候補を読み込めませんでした。';
}

function candidates(text) {
  return [...new Set(text.split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
}

function paint(wheel, rotation = 0) {
  const context = wheel.canvas.getContext('2d');
  const radius = 294;
  const options = wheel.options;
  const segments = Math.max(1, options.length);
  const slice = fullTurn / segments;
  context.clearRect(0, 0, 600, 600);
  context.save();
  context.translate(300, 300);
  context.rotate(rotation);
  for (let index = 0; index < segments; index++) {
    const start = -Math.PI / 2 + index * slice;
    context.beginPath();
    context.moveTo(0, 0);
    context.arc(0, 0, radius, start, start + slice);
    context.closePath();
    context.fillStyle = options.length ? colors[index % colors.length] : '#504762';
    context.fill();
    context.strokeStyle = '#22202f';
    context.lineWidth = 3;
    context.stroke();
    if (options.length && segments <= 16) {
      const angle = start + slice / 2;
      context.save();
      context.rotate(angle);
      context.translate(radius * .66, 0);
      if (Math.cos(angle + rotation) < 0) context.rotate(Math.PI);
      context.fillStyle = '#211a2c';
      context.font = 'bold 31px system-ui, sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      const letters = Array.from(options[index]);
      const label = letters.length > 8 ? letters.slice(0, 7).join('') + '…' : options[index];
      context.fillText(label, 0, 0, radius * .62);
      context.restore();
    }
  }
  context.restore();
}

function updateButton() {
  drawButton.disabled = wheels.some(wheel => !wheel.options.length || wheel.options.length > maximum);
}

function refresh(wheel) {
  wheel.options = candidates(wheel.input.value);
  wheel.angle = 0;
  wheel.count.textContent = wheel.options.length > maximum
    ? `候補を ${maximum} 件以内にしてください（現在 ${wheel.options.length} 件）。`
    : `${wheel.options.length} 件の候補（空行・同じ候補は除外）`;
  paint(wheel);
}

function showMode(nextMode) {
  mode = nextMode;
  const config = modes[mode];
  tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.mode === mode)));
  document.querySelector('#mode-note').textContent = config.note;
  drawButton.textContent = config.action;
  result.textContent = 'ここに結果が出ます。';
  wheels = config.wheels.map(key => {
    const card = document.querySelector('#wheel-template').content.firstElementChild.cloneNode(true);
    card.querySelector('h2').textContent = titles[key];
    const input = card.querySelector('textarea');
    input.setAttribute('aria-label', `${titles[key]}の候補（１行に１つ）`);
    input.value = lists[key];
    const wheel = { card, input, canvas: card.querySelector('canvas'), count: card.querySelector('.count') };
    input.addEventListener('input', () => {
      lists[key] = input.value;
      try {
        localStorage.setItem(storageKey, JSON.stringify(lists));
        warning.textContent = '';
      } catch {
        warning.textContent = '候補を保存できませんでした。このページを開いている間は使えます。';
      }
      result.textContent = 'ここに結果が出ます。';
      refresh(wheel);
      updateButton();
    });
    refresh(wheel);
    return wheel;
  });
  wheelContainer.replaceChildren(...wheels.map(wheel => wheel.card));
  updateButton();
}

function shuffle(items) {
  const ordered = [...items];
  for (let index = ordered.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [ordered[index], ordered[other]] = [ordered[other], ordered[index]];
  }
  return ordered;
}

function spin(wheel, selected) {
  const slice = fullTurn / wheel.options.length;
  const target = fullTurn - (wheel.options.indexOf(selected) + .5) * slice;
  const start = wheel.angle;
  const distance = fullTurn * 4 + (target - start + fullTurn) % fullTurn;
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1150;
  return new Promise(resolve => {
    const started = performance.now();
    function frame(now) {
      const progress = duration ? Math.min((now - started) / duration, 1) : 1;
      paint(wheel, start + distance * (1 - (1 - progress) ** 3));
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        wheel.angle = target;
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
}

tabs.forEach(tab => tab.addEventListener('click', () => showMode(tab.dataset.mode)));
drawButton.addEventListener('click', async () => {
  drawButton.disabled = true;
  tabs.forEach(tab => { tab.disabled = true; });
  wheels.forEach(wheel => { wheel.input.disabled = true; });
  result.textContent = '抽選中…';
  try {
    const order = mode === 'order' ? shuffle(wheels[0].options) : [];
    const picks = order.length ? [order[0]] : wheels.map(({ options }) => options[Math.floor(Math.random() * options.length)]);
    await Promise.all(wheels.map((wheel, index) => spin(wheel, picks[index])));
    if (order.length) {
      const list = document.createElement('ol');
      for (const name of order) {
        const item = document.createElement('li');
        item.textContent = name;
        list.append(item);
      }
      result.replaceChildren(list);
    } else {
      result.textContent = picks.join(' × ');
    }
  } finally {
    tabs.forEach(tab => { tab.disabled = false; });
    wheels.forEach(wheel => { wheel.input.disabled = false; });
    updateButton();
  }
});

showMode(mode);
