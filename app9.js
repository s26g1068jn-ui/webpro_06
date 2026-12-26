"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true })); // POSTされたフォームの値を req.body で受け取る

// HTMLのフォームは GET と POST しか送れないため，
// URLに ?_method=PUT や ?_method=DELETE が付いた POST は PUT / DELETE として扱う
app.use((req,res,next)=>{
  const method = req.query._method;
  if(req.method === "POST" && (method === "PUT" || method === "DELETE")) req.method = method;
  next();
});


let Disney =[
    {id:1,name:"スプラッシュマウンテン",time:60,park:'ランド'},
    {id:2,name:"ビッグサンダー・マウンテン",time:55,park:'ランド'}
];

let girl =[
  {id:1,name:"ハウメア",sakuhin:"炎炎の消防隊",age:"17"},
  {id:2,name:"七草ナズナ",sakuhin:"よふかしのうた",age:"??"},
  {id:3,name:"惣流・アスカ・ラングレー",sakuhin:"エヴァンゲリオン",age:"14"},
  {id:4,name:"和栗薫子",sakuhin:"薫る花は凛と咲く",age:"16"},
  {id:5,name:"四谷みこ",sakuhin:"みえる子ちゃん",age:"15~18"},
  {id:6,name:"早坂愛",sakuhin:"かぐや様は告らせたい",age:"17"},
  {id:7,name:"ラム",sakuhin:"Re:ゼロから始める異世界生活",age:"17"},
  {id:8,name:"霧嶋董香",sakuhin:"東京喰種",age:"17"},
  {id:9,name:"耳郎響香",sakuhin:"僕のヒーローアカデミア",age:"17"},

]

let jojo =[
  {id:1,name:"ジョナサンジョースター",bu:1,sutand:"無し"},
  
]
// ---------- Disney の CRUD ----------

// Disney入力値のチェックと型変換(timeは数値にする)
function parseDisney(body){
    const name = String(body.name ||"").trim();
    const timeText = String(body.time ?? "").trim(); // 空欄は Number() で 0 になるので先に調べる
    const time = Number(timeText);
    const park = String(body.park ||"").trim();
    if(!name|| !timeText) return null;
    if(!Number.isFinite(time)|| time<0) return null;
    if(park !== "ランド" && park !== "シー") return null;
    return{ name,time,park};
}

// girl入力値のチェックと型変換
function parsegirl(body){
    const name = String(body.name ||"").trim();
    const sakuhin = String(body.sakuhin ||"").trim();
    const age = String(body.age ||"").trim(); // "??" や "15~18" もあるので文字列のまま
    if(!sakuhin|| !name|| !age) return null;
    return{ name,sakuhin,age};
}

// jojo入力値のチェックと型変換(buは数値にする)
function parsejojo(body){
    const name = String(body.name ||"").trim();
    const bu = Number(body.bu);
    const sutand = String(body.sutand ||"").trim();
    if(!name|| !sutand) return null;
    if(!Number.isInteger(bu)|| bu<1) return null;
    return{ name,bu,sutand};
}

// IDからアトラクションを探す（配列の添字ではなくIDで引く）
function findDisney( id ){
  return Disney.find( row => row.id === Number( id ) );
}

// IDから可愛い子を探す（配列の添字ではなくIDで引く）
function findgirl( id ){
  return girl.find( row => row.id === Number( id ) );
}
// IDからジョジョのキャラを探す
function findjojo( id ){
  return jojo.find( row => row.id === Number( id ) );
}

//ホーム画面
app.get("/",(req,res)=>{
  res.render('home');
});

//一覧(Read)
//追加画面
app.get("/disney/create",(req,res)=>{
  res.sendFile(__dirname + "/public/disney_add.html");
});

app.get("/disney",(req,res)=>{
  res.render('disney',{data: Disney});
});

//girl一覧(Read)
//追加画面
app.get("/girl/create",(req,res)=>{
  res.sendFile(__dirname + "/public/girl_add.html");
});

app.get("/girl",(req,res)=>{
  res.render('girl',{data: girl});
});

//新規登録(Create):フォームは　public/disney_add.html
app.post("/disney",(req,res)=>{
  const input = parseDisney(req.body);
  if(input=== null) return res.status(400).send("入力が正しくありません");
  const id= Disney.reduce( (max,row)=>Math.max(max,row.id),0)+1;
  Disney.push({id,...input});
  res.redirect("/disney");
});

//girl新規登録(Create):フォームは　public/girl_add.html
app.post("/girl",(req,res)=>{
  const input = parsegirl(req.body);
  if(input=== null) return res.status(400).send("入力が正しくありません");
  const id= girl.reduce( (max,row)=>Math.max(max,row.id),0)+1;
  girl.push({id,...input});
  res.redirect("/girl");
});


//編集フォーム（Update 1/2）
app.get("/disney/edit/:id",(req,res)=>{
  const detail=findDisney(req.params.id);
  if(!detail)return res.status(404).send("そのアトラクションは見つかりません");
  res.render('disney_edit',{data:detail});
});

//編集フォーム（Update 1/2）
app.get("/girl/edit/:id",(req,res)=>{
  const detail=findgirl(req.params.id);
  if(!detail)return res.status(404).send("その娘は見つかりません");
  res.render('girl_edit',{data:detail});
});

//更新(Update 2/2)
app.put("/disney/:id",(req,res)=>{
  const detail=findDisney(req.params.id);
  if(!detail)return res.status(404).send("そのアトラクションは見つかりません");
  const input  = parseDisney(req.body);
  if(input===null)return res.status(400).send("入力が正しくありません");
  Object.assign(detail,input);
  res.redirect("/disney/"+detail.id);
});


//削除(Delete)
app.delete("/disney/:id",(req,res)=>{
  const index= Disney.findIndex(row=> row.id ===Number(req.params.id));
  if(index===-1) return res.status(404).send("そのアトラクションは見つかりません");
  Disney.splice(index,1);
  res.redirect("/disney");
});

//詳細(Read)
app.get("/disney/:id",(req,res)=>{
  const detail =findDisney(req.params.id);
  if( !detail ) return res.status(404).send("そのアトラクションは見つかりません");
  res.render('disney_detail',{data: detail});
});





// ---------- girl の 更新・削除・詳細 ----------
//更新(Update 2/2)
app.put("/girl/:id",(req,res)=>{
  const detail=findgirl(req.params.id);
  if(!detail)return res.status(404).send("その娘は見つかりません");
  const input = parsegirl(req.body);
  if(input===null)return res.status(400).send("入力が正しくありません");
  Object.assign(detail,input);
  res.redirect("/girl/"+detail.id);
});

//削除(Delete)
app.delete("/girl/:id",(req,res)=>{
  const index= girl.findIndex(row=> row.id ===Number(req.params.id));
  if(index===-1) return res.status(404).send("その娘は見つかりません");
  girl.splice(index,1);
  res.redirect("/girl");
});

//詳細(Read)
app.get("/girl/:id",(req,res)=>{
  const detail =findgirl(req.params.id);
  if( !detail ) return res.status(404).send("その娘は見つかりません");
  res.render('girl_detail',{data: detail});
});

// ---------- jojo の 一覧・新規登録・編集フォーム ----------
//一覧(Read)
//追加画面
app.get("/jojo/create",(req,res)=>{
  res.sendFile(__dirname + "/public/jojo_add.html");
});

app.get("/jojo",(req,res)=>{
  res.render('jojo',{data: jojo});
});

//新規登録(Create):フォームは　public/jojo_add.html
app.post("/jojo",(req,res)=>{
  const input = parsejojo(req.body);
  if(input=== null) return res.status(400).send("入力が正しくありません");
  const id= jojo.reduce( (max,row)=>Math.max(max,row.id),0)+1;
  jojo.push({id,...input});
  res.redirect("/jojo");
});

//編集フォーム（Update 1/2）
app.get("/jojo/edit/:id",(req,res)=>{
  const detail=findjojo(req.params.id);
  if(!detail)return res.status(404).send("そのキャラは見つかりません");
  res.render('jojo_edit',{data:detail});
});

// ---------- jojo の 更新・削除・詳細 ----------
//更新(Update 2/2)
app.put("/jojo/:id",(req,res)=>{
  const detail=findjojo(req.params.id);
  if(!detail)return res.status(404).send("そのキャラは見つかりません");
  const input = parsejojo(req.body);
  if(input===null)return res.status(400).send("入力が正しくありません");
  Object.assign(detail,input);
  res.redirect("/jojo/"+detail.id);
});

//削除(Delete)
app.delete("/jojo/:id",(req,res)=>{
  const index= jojo.findIndex(row=> row.id ===Number(req.params.id));
  if(index===-1) return res.status(404).send("そのキャラは見つかりません");
  jojo.splice(index,1);
  res.redirect("/jojo");
});

//詳細(Read)
app.get("/jojo/:id",(req,res)=>{
  const detail =findjojo(req.params.id);
  if( !detail ) return res.status(404).send("そのキャラは見つかりません");
  res.render('jojo_detail',{data: detail});
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
