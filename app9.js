const { name } = require("ejs");
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true })); // POSTされたフォームの値を req.body で受け取る

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let Disney =[
    {id:1,name:"スプラッシュマウンテン",time:"60",park:'ランド'},
    {id:2,name:"ビッグサンダー・マウンテン",time:"55",park:'ランド'}
];
// ---------- Disney の CRUD ----------
// 入力値のチェックと型変換(timeは数値にする)
function parseDisney(body){
    const code = 
}
// ---------- keiyo2 の CRUD ----------

// 入力値のチェックと型変換（passengers, distance は数値にする）
function parseStation( body ) {
  const code = String( body.code || "" ).trim();
  const name = String( body.name || "" ).trim();
  const change = String( body.change || "" ).trim(); // 乗り換えなしの駅もあるので空でもOK
  const passengers = Number( body.passengers );
  const distance = Number( body.distance );
  if( !code || !name ) return null;
  if( !Number.isFinite( passengers ) || !Number.isFinite( distance ) ) return null;
  return { code, name, change, passengers, distance };
}

// IDから駅を探す（配列の添字ではなくIDで引く）
function findStation( id ) {
  return station2.find( row => row.id === Number( id ) );
}

// 一覧 (Read)
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// 新規登録 (Create) : フォームは public/keiyo2_add.html
app.post("/keiyo2_add", (req, res) => {
  const input = parseStation( req.body );
  if( input === null ) return res.status(400).send("入力が正しくありません");
  // IDは自動採番（今ある最大のID + 1）
  const id = station2.reduce( (max, row) => Math.max( max, row.id ), 0 ) + 1;
  station2.push( { id, ...input } );
  res.redirect("/keiyo2"); // リロードしても二重登録されないようリダイレクトする
});

// 編集フォーム (Update 1/2)  ※ "/keiyo2/:id" より前に書くこと
app.get("/keiyo2/edit/:id", (req, res) => {
  const detail = findStation( req.params.id );
  if( !detail ) return res.status(404).send("その駅は見つかりません");
  res.render('keiyo2_edit', {data: detail} );
});

// 更新 (Update 2/2)
app.post("/keiyo2/update/:id", (req, res) => {
  const detail = findStation( req.params.id );
  if( !detail ) return res.status(404).send("その駅は見つかりません");
  const input = parseStation( req.body );
  if( input === null ) return res.status(400).send("入力が正しくありません");
  Object.assign( detail, input );
  res.redirect("/keiyo2/" + detail.id);
});

// 削除 (Delete)
app.post("/keiyo2/delete/:id", (req, res) => {
  const index = station2.findIndex( row => row.id === Number( req.params.id ) );
  if( index === -1 ) return res.status(404).send("その駅は見つかりません");
  station2.splice( index, 1 );
  res.redirect("/keiyo2");
});

// 詳細 (Read)  ※ 固定パスのルートより後ろに書くこと
app.get("/keiyo2/:id", (req, res) => {
  const detail = findStation( req.params.id );
  if( !detail ) return res.status(404).send("その駅は見つかりません");
  res.render('keiyo2_detail', {data: detail} );
});

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
    res.render('db1', { data: station });

});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  const hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const hands = ['グー', 'チョキ', 'パー'];
  const num = Math.floor( Math.random() * 3 );
  const cpu = hands[num];
  const you = hands.indexOf( hand );
  let judgement = '';
  if( you === -1 ) {
    // 想定外の値が送られてきた場合は試合として数えない
    judgement = '手が正しくありません';
  } else {
    // 0:グー 1:チョキ 2:パー  (you - cpu + 3) % 3 が 0:あいこ 1:負け 2:勝ち
    const diff = ( you - num + 3 ) % 3;
    if( diff === 0 ) judgement = 'あいこ';
    else if( diff === 2 ) { judgement = '勝ち'; win += 1; }
    else judgement = '負け';
    total += 1;
  }
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
