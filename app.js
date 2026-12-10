const previousDefaults = {
  people: 'さくら\nはる\nひなた\nあおい',
  orderPrompt: '今朝早く起きた人から\nスマホの充電残量が少ない人から\n今日最初に飲み物を飲んだのが早い人から\n次の誕生日が近い人から\n今日、家を出るのが早かった人から',
  focus: '最初に結論を伝える\nまだ話していない人に意見を聞く\n良かった点を１つ共有する\n最後に次の一歩を確認する',
  icebreaker: '最近ちょっと嬉しかったことは？\n今の気分を天気で表すと？\n最近誰かに勧めたいものは？\n今日の自分にひと言かけるなら？',
};

const previousOrderPrompt = `${previousDefaults.orderPrompt}
今年の誕生日がもう過ぎた人から
名前の読みが五十音順で早い人から
名字の読みが五十音順で後ろの人から
名前の読みの文字数が少ない人から
今朝のアラームを最初にセットした時刻が早い人から
今日はじめて外の空気を吸ったのが早い人から
今日最初に「おはよう」と言った時刻が早い人から
朝ごはんを食べ終わったのが早い人から
今日最初にスマホを見たのが遅い人から
昨日最後に時計を見たのが早い人から
昨日の夕食が早かった人から
昨夜よく眠れたと感じる人から
この会議に入ったのが早い人から
今日すでに参加した会議が少ない人から
この会議のあとに予定が早く始まる人から
今日すでに歩いた時間が長い人から
今日外にいた時間が短い人から
今朝いちばん寒いと感じた人から
今日いちばん暑いと感じた人から
今日雨に出会ったのが早い人から
今日空を見上げた回数が多い人から
今いる場所が明るいと感じる人から
今いる場所が静かだと感じる人から
今手元にある飲み物が温かい人から
最後に水を飲んだのが最近の人から
今日お茶を飲んだ杯数が多い人から
今日果物を食べたのが早い人から
最後に音楽を聴いたのが最近の人から
最後に本を開いたのが最近の人から
最後に映画を見たのが最近の人から
最後に料理をしたのが最近の人から
最後にペンで文字を書いたのが最近の人から
最後に写真を撮ったのが最近の人から
最後に電車に乗ったのが最近の人から
最後に虹を見たのが最近の人から
今着ている服の色数が少ない人から
今日身につけているものに黄色がある人から
机の上のペンの本数が少ない人から
今日使ったマグカップの数が多い人から
今ぱっと思い浮かべた動物の名前が五十音順で早い人から
好きな季節で春・夏・秋・冬の順
今食べたいものの名前が短い人から
今日の気分を０〜10で表して大きい数字の人から
１〜100で思い浮かべた数字が50に近い人から
手元にある時計を見ずに５秒を数えて、正確だった人から`;

const previousFocus = `${previousDefaults.focus}
会議のゴールを最初にそろえる
今日決めたいことを最初に一つ挙げる
決める話と共有だけの話を分ける
最初の発言を30秒にまとめる
発言は一度に一つの論点にする
話の最後に何を相談したいか添える
専門用語を使ったら短く言い換える
具体例を一つ添えて説明する
数字を出すときは比較対象を添える
分かっている事実と仮説を分けて話す
分からないことをその場で一つ質問する
曖昧な言葉が出たら意味をそろえる
話の前提を一つ確認する
相手の話を一度要約してから返す
発言を遮らず最後まで聞く
意見を求めたら少し待ってみる
最初に質問してから自分の意見を話す
似ている意見は重ねず、違う点を補う
賛成するときは理由も一言添える
反対するときは懸念を具体的に伝える
反対意見に対して何があれば解消するか聞く
うまくいく条件を一つ挙げる
うまくいかなかった場合を一つ考える
参加できていない人の視点を想像する
使う人にとって何が変わるか考える
複数案があるときは先に比較軸を決める
時間をかける論点を一つに絞る
話がそれたらあとで扱うリストに入れる
決める材料が足りないときは必要な情報を言う
意見が割れたら共通点から確認する
結論を急がず、全員が一度考える時間を取る
一番小さく試せる案を考える
途中で残り時間と優先順位を確認する
次の議題に移る前に要点を一言でそろえる
決まったことと保留したことを分ける
保留した項目をいつ見直すか決める
困っていることを言いやすい空気をつくる
誰かの提案に一つ付け足してみる
議論の相手ではなく課題に焦点を当てる
途中で認識のずれがないか聞く
最後に誰が何をするか言葉にする
期限が必要なアクションには期限を添える
会議にいなかった人へ伝える内容をそろえる
次回までに確認することを一つ挙げる
会議を早く終えられるなら切り上げる
最後に一言で会議の結論を確認する`;

const ifThenFocus = `もし会議が始まったら、今日決めたいことを一文で確認する
もし自分の報告の番になったら、結論を一文で伝えてから理由を話す
もし前回からの進捗を聞かれたら、変わった点を一つ挙げる
もし発表が30秒を超えたら、残りは要点一つに絞る
もし報告と相談の両方があるなら、冒頭でどちらを先に話すか伝える
もし進捗が止まっていたら、止まっている理由と欲しい助けを一つずつ伝える
もし話が長くなりそうなら、最初に所要時間を伝える
もし具体例を求められたら、直近の事例を一つ挙げる
もし数字を出すなら、前回の値か目標値も添える
もし専門用語を使ったら、その直後に普段の言葉で言い換える
もし意味が曖昧な言葉が出たら、「ここでいう○○は何を指しますか」と聞く
もし意見の前提が見えなかったら、「何を前提にしていますか」と聞く
もし推測を話すなら、「ここからは仮説です」と先に伝える
もし答えが分からなかったら、分かる人か確認先を一つ挙げる
もし質問が一度に二つ浮かんだら、先に答えが必要な方だけを聞く
もし相手の話を遮りたくなったら、聞きたい点をメモして発言が終わるまで待つ
もし相手が話し終えたら、返事の前に要点を一文で言い返す
もし質問して沈黙が続いたら、自分で答える前に５秒待つ
もし同じ人が続けて発言したら、まだ発言していない人に話す機会を渡す
もし口頭では意見が出なかったら、チャットかメモで一言ずつ集める
もし賛成したら、どの点に賛成か一つ伝える
もし反対したくなったら、反対する理由を具体的な懸念一つに絞って伝える
もし懸念が出たら、「何が分かれば解消しますか」と聞く
もし別の案が出たら、先に比較の基準を一つ決める
もし選択肢が二つ以上残ったら、利用者にとって何が違うか一つずつ挙げる
もし意見が割れたら、まず全員が同意している点を一つ確認する
もし議論が堂々巡りになったら、新しく分かったことがあるか聞く
もし結論を急いでいると気づいたら、全員で30秒考える時間を取る
もしメリットばかりが挙がったら、うまくいかない条件を一つ聞く
もしリスクばかりが挙がったら、小さく試せる案を一つ出す
もし判断材料が足りなかったら、追加で調べる情報を一つ決める
もし欠席者の判断が必要になったら、誰が何を確認するか決める
もし話が議題から外れたら、別件としてメモして元の議題に戻る
もし新しい議題が出たら、今日扱うか次回に回すかその場で決める
もし残り時間が半分になったら、残りの議題の優先順位を確認する
もし予定時間を超えそうなら、延長するか持ち越すか参加者に聞く
もし次の議題に移るなら、直前の決定を一文で読み上げる
もし決定を口にしたら、議事メモにも同じ一文を書く
もし決めきれない項目が残ったら、次にいつ見直すか決める
もし誰かが助けを求めたら、引き受けられる作業を一つ申し出る
もし誰かが役立つ情報を共有したら、何が役立ったか本人に一言伝える
もし担当が「みんな」になったら、最初に動く人を一人決める
もし次の作業が決まったら、担当者と期限を一緒に確認する
もし期限が「なるべく早く」になったら、日付か時刻に置き換える
もし次の行動が大きすぎたら、今日着手できる一歩に分ける
もし終了まであと２分になったら、決定事項と保留事項を分けて読み上げる
もし会議を予定より早く終えられそうなら、残りの議題があるか一度だけ確認する
もし会議の最後に時間が余ったら、今日役立った発言を一つ挙げる
もし欠席者にも共有が必要なら、会議後に結論と次の行動を一文ずつ送る
もし終了前にやることが複数残ったら、最初に着手することを一つ確認する`;

const legacyOrderChallenges = new Map([
  ['１〜20の数字をチャットか紙に出して、小さい順', {
    question: '１〜20から数字を一つ選び、全員同時に出してください',
    rule: '数字が小さい人から話します。',
  }],
  ['１〜100で選んだ数字が50に近い順', {
    question: '１〜100から数字を一つ選び、全員同時に出してください',
    rule: '選んだ数字が50に近い人から話します。',
  }],
  ['じゃんけんで勝った人から', {
    question: 'みんなでじゃんけんをしてください',
    rule: '勝った人から話します。',
  }],
  ['じゃんけんで負けた人から', {
    question: 'みんなでじゃんけんをしてください',
    rule: '負けた人から話します。',
  }],
  ['好きな曜日で月曜から日曜の順', {
    question: '好きな曜日を一つ挙げてください',
    rule: '月曜日から日曜日の順に話します。',
  }],
  ['好きな季節で春・夏・秋・冬の順', {
    question: '好きな季節を一つ挙げてください',
    rule: '春、夏、秋、冬の順に話します。',
  }],
  ['好きな色を一つ挙げ、色名の五十音順', {
    question: '好きな色を一つ挙げてください',
    rule: '色の名前の五十音順に話します。',
  }],
  ['好きな動物を一つ挙げ、動物名の五十音順', {
    question: '好きな動物を一つ挙げてください',
    rule: '動物の名前の五十音順に話します。',
  }],
  ['今食べたいものを一つ挙げ、名前が短い順', {
    question: '今食べたいものを一つ挙げてください',
    rule: '食べたいものの名前をひらがなで数え、文字数が少ない人から話します。',
  }],
  ['好きな果物を一つ挙げ、名前の五十音順', {
    question: '好きな果物を一つ挙げてください',
    rule: '果物の名前の五十音順に話します。',
  }],
  ['好きなおにぎりの具を一つ挙げ、名前の五十音順', {
    question: '好きなおにぎりの具を一つ挙げてください',
    rule: '具の名前の五十音順に話します。',
  }],
  ['好きな飲み物を一つ挙げ、名前の五十音順', {
    question: '好きな飲み物を一つ挙げてください',
    rule: '飲み物の名前の五十音順に話します。',
  }],
  ['朝はパン派、白ごはん派、その他の順', {
    question: '朝ごはんはパン派、白ごはん派、それともその他ですか？',
    rule: 'パン派、白ごはん派、その他の順に話します。',
  }],
  ['朝型派から夜型派の順', {
    question: '朝型と夜型なら、どちらに近いですか？',
    rule: '朝型に近い人から夜型に近い人の順に話します。',
  }],
  ['あんこはこしあん派、つぶあん派、その他の順', {
    question: 'あんこはこしあん派、つぶあん派、それともその他ですか？',
    rule: 'こしあん派、つぶあん派、その他の順に話します。',
  }],
  ['おやつは甘い派、しょっぱい派、その他の順', {
    question: 'おやつは甘い派、しょっぱい派、それともその他ですか？',
    rule: '甘い派、しょっぱい派、その他の順に話します。',
  }],
  ['好きなものを一つ挙げ、名前の最後の文字の五十音順', {
    question: '好きなものを一つ挙げてください',
    rule: '挙げたものの名前を、最後の文字の五十音順に並べます。',
  }],
]);

const previousOrderDefaults = `今朝早く起きた人から
スマホの充電残量が少ない人から
誕生日を１月１日から月日順に
次の誕生日が近い人から
名前の読みの五十音順
名字の読みを五十音の逆順に
呼ばれたい名前の文字数が少ない人から
会議に入った順
話したい人から挙手順
ファシリが最初に話し、その人が次の人を指名する
前回最後に話した人から。その後は前回と同じ順
前回と逆の順番
${[...legacyOrderChallenges.keys()].join('\n')}
チームに入った時期が新しい人から`;

const reverseOrderOptions = new Map([
  ['今朝早く起きた人から', '今朝遅く起きた人から'],
  ['スマホの充電残量が少ない人から', 'スマホの充電残量が多い人から'],
  ['誕生日を１月１日から月日順に', '誕生日を12月31日から月日の逆順に'],
  ['次の誕生日が近い人から', '次の誕生日が遠い人から'],
  ['名前の読みの五十音順', '名前の読みを五十音の逆順に'],
  ['名字の読みを五十音の逆順に', '名字の読みの五十音順'],
  ['呼ばれたい名前の文字数が少ない人から', '呼ばれたい名前の文字数が多い人から'],
  ['会議に入った順', '会議に入ったのが遅い人から'],
  ['話したい人から挙手順', '全員が一人ずつ挙手してください ｜ 最後に挙手した人から、挙手と逆の順番で話します。'],
  ['１〜20の数字をチャットか紙に出して、小さい順', '数字が大きい人から話します。'],
  ['１〜100で選んだ数字が50に近い順', '選んだ数字が50から遠い人から話します。'],
  ['好きな曜日で月曜から日曜の順', '日曜日から月曜日へ、逆順に話します。'],
  ['好きな季節で春・夏・秋・冬の順', '冬、秋、夏、春の順に話します。'],
  ['好きな色を一つ挙げ、色名の五十音順', '色の名前を五十音の逆順に並べて話します。'],
  ['好きな動物を一つ挙げ、動物名の五十音順', '動物の名前を五十音の逆順に並べて話します。'],
  ['今食べたいものを一つ挙げ、名前が短い順', '食べたいものの名前をひらがなで数え、文字数が多い人から話します。'],
  ['好きな果物を一つ挙げ、名前の五十音順', '果物の名前を五十音の逆順に並べて話します。'],
  ['好きなおにぎりの具を一つ挙げ、名前の五十音順', '具の名前を五十音の逆順に並べて話します。'],
  ['好きな飲み物を一つ挙げ、名前の五十音順', '飲み物の名前を五十音の逆順に並べて話します。'],
  ['好きなものを一つ挙げ、名前の最後の文字の五十音順', '挙げたものの名前を、最後の文字の五十音の逆順に並べます。'],
  ['チームに入った時期が新しい人から', 'チームに入った時期が古い人から'],
]);

function formatOrderChallenge(question, rule) {
  return `${question} ｜ ${rule}`;
}

const expandedOrderPrompts = previousOrderDefaults.split('\n').flatMap(prompt => {
  const challenge = legacyOrderChallenges.get(prompt);
  const reverse = reverseOrderOptions.get(prompt);
  if (!challenge) return reverse ? [prompt, reverse] : [prompt];

  const line = formatOrderChallenge(challenge.question, challenge.rule);
  return reverse ? [line, formatOrderChallenge(challenge.question, reverse)] : [line];
});

const retiredOrderPrompts = new Set(
  [...previousOrderPrompt.split('\n'), ...previousOrderDefaults.split('\n'), ...expandedOrderPrompts]
    .filter(prompt => /五十音|文字数|名前が短い/.test(prompt))
);

const defaults = {
  ...previousDefaults,
  orderPrompt: expandedOrderPrompts.filter(prompt => !retiredOrderPrompts.has(prompt)).join('\n'),
  focus: `最初に結論を伝える
まだ話していない人に意見を聞く
昨日工夫したことを一つ共有する
今日のゴールを共有する
最初になぜこの会をやっているのか言語化してみる
話の最後に何を相談したいか添える
専門用語を使ったら短く言い換える
具体例を一つ添えて説明する
分かっている事実と仮説を分けて話す
分からないことを一人一つ質問する
曖昧な言葉が出たら意味をそろえる
相手の話を一度要約してから返す
発言を遮らず最後まで聞く
意見を求めたら少し待ってみる
最初に質問してから自分の意見を話す
似ている意見は重ねず、違う点を補う
賛成するときは理由も一言添える
反対するときは懸念を具体的に伝える
反対意見に対して何があれば解消するか聞く
うまくいかなかった場合を一つ考える
今のタスクが終わったら誰がどう嬉しいのか、最初に説明してみる
複数案があるときは先に比較軸を決める
意見が割れたら共通点から確認する
結論を急がず、全員が一度考える時間を取る
一番小さく試せる案を考える
困っていることを言いやすい空気をつくる
誰かの提案に一つ付け足してみる
議論の相手ではなく課題に焦点を当てる
途中で認識のずれがないか聞く
最後に誰が何をするか言葉にする
期限が必要なアクションには期限を添える
最後に一言で会議の結論を確認する`,
  icebreaker: `${previousDefaults.icebreaker}
最近おいしかった食べ物は？
今日の朝ごはんは何だった？
今飲みたいものは？
自分へのちょっとしたごほうびは？
よく使う絵文字は？
最近見つけた小さな時短術は？
作業を始めるときにすることは？
最近手放してすっきりしたものは？
最近あって助かった道具は？
机の上にいつも置いているものは？
よく使うキーボードショートカットは？
今の気分に合う曲は？
何度でも聴ける曲は？
思わず見入ってしまう動画のジャンルは？
子どもの頃よく遊んだ遊びは？
昔と今で好きなものが変わったことは？
季節の変わり目を何で感じる？
一番好きな時間帯は？
雨の日に楽しんでいることは？
晴れた日にしたくなることは？
最近散歩して見つけたものは？
次に散歩するならどんな場所がいい？
１時間だけ自由な時間があったら何をする？
１日だけ試してみたい仕事は？
今から習うならどんなことがいい？
ちょっとだけ得意なことは？
最近初めてやってみたことは？
最近聞いて「へえ」と思った話は？
最近覚えた便利な言葉は？
つい話したくなる好きなテーマは？
朝に一つだけ習慣を足すなら？
今週中に小さく楽しみにしていることは？
毎日一つだけ無料になるなら何を選ぶ？
どこでもドアが今あったら最初にどこへ行く？
自分の今日の状態を料理にたとえると？
今日を動物にたとえると？
今の気分を色で表すと？
自分に合いそうな架空の部活動は？
好きな香りは？
落ち着く音は？
好きなコンビニの定番商品は？
おにぎりなら何の具を選ぶ？
自分だけの小さなこだわりは？
最近誰かに教えてもらって良かったことは？
このチームにおすすめしたい休憩の過ごし方は？
今日の気分に合う会議のBGMは？`,
};

const definitions = {
  facilitator: [['people', '参加者']],
  timekeeper: [['people', '参加者']],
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
const icebreakerKey = 'meeting-roulette:icebreaker-reels:v1';
const maximum = 100;
const orderPromptFormat = 3;
const otherRole = { facilitator: 'timekeeper', timekeeper: 'facilitator' };
const drawButton = document.querySelector('#draw');
const empty = document.querySelector('#empty');
const roleWarning = document.querySelector('#role-warning');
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
let orderRuleRevealed = false;
const completed = new Map();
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

function parseOrderChallenge(value) {
  const divider = value.indexOf('｜');
  if (divider < 0) return undefined;
  const question = value.slice(0, divider).trim();
  const rule = value.slice(divider + 1).trim();
  return question && rule ? { question, rule } : undefined;
}

function migrateOrderPrompts(text, legacyFormat) {
  return text.split(/\r?\n/)
    .filter(line => !retiredOrderPrompts.has(line.trim()))
    .map(line => {
      const challenge = legacyFormat ? legacyOrderChallenges.get(line.trim()) : undefined;
      return challenge ? formatOrderChallenge(challenge.question, challenge.rule) : line;
    }).join('\n');
}

const savedLists = load(storageKey);
const legacyOrderFormat = ![2, orderPromptFormat].includes(savedLists?.orderPromptFormat);
const needsOrderMigration = savedLists?.orderPromptFormat !== orderPromptFormat;
for (const key of Object.keys(lists)) {
  const saved = savedLists?.[key];
  // Older versions stored every list together, including untouched defaults.
  const wasDefault = key === 'orderPrompt'
    ? legacyOrderFormat && [previousDefaults.orderPrompt, previousOrderPrompt, previousOrderDefaults].includes(saved)
    : saved === previousDefaults[key] || (key === 'focus' && (saved === previousFocus || saved === ifThenFocus));
  if (typeof saved === 'string' && !wasDefault) {
    lists[key] = key === 'orderPrompt' && needsOrderMigration ? migrateOrderPrompts(saved, legacyOrderFormat) : saved;
  }
}
const icebreakerSelection = load(icebreakerKey);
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
  const items = candidates(candidateInput.value);
  editorMessage.textContent = `${items.length} 件の候補（最大 ${maximum} 件。空行・重複は除外）`;
  let error = items.length > maximum ? `${maximum} 件以内にしてください。` : '';
  if (editing === 'orderPrompt') {
    editorMessage.textContent += ' 後で並べ方を見せる場合は「最初に出す文 ｜ 後で見せる並べ方」の形で書きます。';
    if (!error && items.some(item => item.includes('｜') && !parseOrderChallenge(item))) {
      error = '「｜」の前に最初に出す文、後ろに並べ方を書いてください。';
    }
  }
  candidateInput.setCustomValidity(error);
}

const cards = [...document.querySelectorAll('[data-draw]')].map(card => {
  const id = card.dataset.draw;
  const title = card.querySelector('h2').textContent;
  const runButton = document.createElement('button');
  runButton.type = 'button';
  runButton.className = 'draw-one';
  runButton.textContent = '回す';
  runButton.setAttribute('aria-label', `${title}を回す`);
  card.querySelector('.draw-header').append(runButton);
  const checkbox = document.querySelector(`.selector input[value="${id}"]`);
  checkbox.checked = selected.includes(id);
  const reels = definitions[id].map(([key, label]) => {
    const row = document.querySelector('#reel-template').content.firstElementChild.cloneNode(true);
    const toggle = card.querySelector(`.reel-options input[value="${key}"]`);
    if (toggle && Array.isArray(icebreakerSelection)) {
      toggle.checked = icebreakerSelection.includes(key);
      row.hidden = !toggle.checked;
    }
    row.querySelector('.reel-label').textContent = label;
    const editButton = row.querySelector('.edit');
    editButton.setAttribute('aria-label', `${title}の${label}を編集`);
    editButton.addEventListener('click', () => edit(key));
    card.querySelector('.reels').append(row);
    return {
      key, row, toggle, editButton,
      window: row.querySelector('.reel'),
      value: row.querySelector('.reel-value'),
      strip: row.querySelector('.reel-strip'),
      edges: [...row.querySelectorAll('.reel-edge')],
      error: row.querySelector('.reel-error'),
    };
  });
  checkbox.addEventListener('change', () => {
    save(selectionKey, cards.filter(entry => entry.checkbox.checked).map(entry => entry.id));
    if (!checkbox.checked && !otherRole[id]) completed.delete(id);
    results.hidden = true;
    updateSelection();
  });
  const entry = { id, title, card, checkbox, runButton, reels };
  runButton.addEventListener('click', () => runDraws([entry]));
  for (const reel of reels) {
    reel.toggle?.addEventListener('change', () => {
      reel.row.hidden = !reel.toggle.checked;
      save(icebreakerKey, visibleReels(entry).map(item => item.key));
      completed.delete(id);
      results.hidden = true;
      reels.forEach(resetReel);
      updateButton();
    });
  }
  return entry;
});

function refresh(key) {
  for (const card of cards) {
    if (!card.reels.some(reel => reel.key === key)) continue;
    completed.delete(card.id);
    for (const reel of card.reels) {
      reel.options = candidates(lists[reel.key]);
      const count = reel.options.length;
      resetReel(reel);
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

function visibleReels(entry) {
  return entry.reels.filter(reel => !reel.row.hidden);
}

function selectedEntries() {
  return cards.filter(entry => entry.checkbox.checked && visibleReels(entry).length);
}

function canDraw(entry) {
  const reels = visibleReels(entry);
  return reels.length > 0 && reels.every(reel => reel.options?.length && reel.options.length <= maximum);
}

function roleOptions(entry) {
  const excluded = completed.get(otherRole[entry.id]);
  return entry.reels[0].options.filter(name => name !== excluded);
}

function updateButton() {
  const active = selectedEntries();
  const activeRoles = active.filter(entry => otherRole[entry.id]);
  const bothRoles = activeRoles.length === 2;
  const tooFewForBoth = bothRoles && activeRoles[0].reels[0].options?.length === 1;
  const blockedRoles = cards.filter(entry =>
    otherRole[entry.id] && canDraw(entry) && !roleOptions(entry).length);
  roleWarning.hidden = !tooFewForBoth && !activeRoles.some(entry => blockedRoles.includes(entry));
  for (const entry of cards) {
    entry.runButton.disabled = spinning || !canDraw(entry) || blockedRoles.includes(entry);
  }
  const ready = active.length && active.every(canDraw)
    && !tooFewForBoth && !active.some(entry => blockedRoles.includes(entry));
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
    save(storageKey, { ...lists, orderPromptFormat });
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

function displayReelText(reel, value) {
  return reel.key === 'orderPrompt' ? parseOrderChallenge(value)?.question ?? value : value;
}

function showReel(reel, center, top = '', bottom = '') {
  reel.value.textContent = displayReelText(reel, center);
  reel.edges[0].textContent = displayReelText(reel, top);
  reel.edges[1].textContent = displayReelText(reel, bottom);
}

async function spin(reel, winner, reelIndex, reducedMotion) {
  reel.window.removeAttribute('data-landed');
  reel.strip.setAttribute('aria-hidden', 'true');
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
  reel.strip.removeAttribute('aria-hidden');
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

function resetReel(reel) {
  resetOrderReel(reel);
  reel.window.removeAttribute('data-landed');
  reel.strip.setAttribute('aria-hidden', 'true');
  showReel(reel, '—');
}

async function draw(entry, reducedMotion, roleWinner) {
  if (entry.id === 'order-prompt') orderRuleRevealed = false;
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

  const reels = visibleReels(entry);
  const winners = roleWinner === undefined ? reels.map(reel => pick(reel.options)) : [roleWinner];
  await Promise.all(reels.map((reel, index) =>
    spin(reel, winners[index], index, reducedMotion)));
  return winners.join(' × ');
}

function completedEntries() {
  return cards.filter(entry => entry.checkbox.checked && completed.has(entry.id));
}

function appendConcealedRule(section, challenge) {
  const question = document.createElement('p');
  question.textContent = challenge.question;
  const rule = document.createElement('p');
  rule.id = 'order-reveal-rule';
  rule.textContent = challenge.rule;
  rule.hidden = !orderRuleRevealed;
  section.append(question, rule);
  if (orderRuleRevealed) return;

  const reveal = document.createElement('button');
  reveal.type = 'button';
  reveal.textContent = '並べ方を見る';
  reveal.setAttribute('aria-controls', rule.id);
  reveal.setAttribute('aria-expanded', 'false');
  reveal.addEventListener('click', () => {
    orderRuleRevealed = true;
    rule.hidden = false;
    reveal.setAttribute('aria-expanded', 'true');
    reveal.textContent = '並べ方を表示済み';
    reveal.disabled = true;
    copyStatus.hidden = true;
  });
  section.append(reveal);
}

function concealedChallenge(entry, value) {
  return entry.id === 'order-prompt' ? parseOrderChallenge(value) : undefined;
}

function showResults(reducedMotion) {
  const sections = completedEntries().map(entry => {
    const section = document.createElement('section');
    section.className = 'result-item';
    section.dataset.kind = entry.id;
    const heading = document.createElement('h3');
    heading.textContent = entry.title;
    const value = completed.get(entry.id);
    section.append(heading);
    const challenge = concealedChallenge(entry, value);
    if (challenge) {
      appendConcealedRule(section, challenge);
    } else {
      section.append(Array.isArray(value) ? orderList(value) : value);
    }
    return section;
  });
  copyStatus.hidden = true;
  resultsList.replaceChildren(...sections);
  results.hidden = false;
  results.focus({ preventScroll: true });
  results.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });
}

function copyableResults() {
  const blocks = completedEntries().map(entry => {
    const value = completed.get(entry.id);
    let lines = Array.isArray(value) ? value.map((name, rank) => `${rank + 1}. ${name}`).join('\n') : value;
    const challenge = concealedChallenge(entry, value);
    if (challenge) {
      lines = orderRuleRevealed ? `${challenge.question}\n${challenge.rule}` : challenge.question;
    }
    return `${entry.title}\n${lines}`;
  });
  return `抽選結果\n\n${blocks.join('\n\n')}`;
}

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyableResults());
    copyStatus.textContent = '抽選結果をコピーしました。';
  } catch {
    copyStatus.textContent = 'コピーできませんでした。結果のテキストを選択してコピーしてください。';
  }
  copyStatus.hidden = false;
});

function setSpinning(entries) {
  spinning = entries.length > 0;
  for (const entry of cards) {
    entry.checkbox.disabled = spinning;
    for (const reel of entry.reels) {
      reel.editButton.disabled = spinning;
      if (reel.toggle) reel.toggle.disabled = spinning;
    }
    entry.runButton.textContent = entries.includes(entry) ? '抽選中…' : '回す';
  }
  updateButton();
}

function pickRoles(entries) {
  const roles = entries.filter(entry => otherRole[entry.id]);
  if (roles.length === 1) {
    const [role] = roles;
    return { [role.id]: pick(roleOptions(role)) };
  }
  if (roles.length === 2) {
    const [first, second] = roles;
    const name = pick(first.reels[0].options);
    return { [first.id]: name, [second.id]: pick(second.reels[0].options.filter(candidate => candidate !== name)) };
  }
  return {};
}

async function runDraws(entries) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roleWinners = pickRoles(entries);
  results.hidden = true;
  setSpinning(entries);
  try {
    const values = await Promise.all(entries.map(entry => draw(entry, reducedMotion, roleWinners[entry.id])));
    entries.forEach((entry, index) => completed.set(entry.id, values[index]));
    showResults(reducedMotion);
  } finally {
    setSpinning([]);
  }
}

drawButton.addEventListener('click', () => runDraws(selectedEntries()));

Object.keys(lists).forEach(refresh);

updateSelection();
