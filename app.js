'use strict'
const refs=[
['農林水産省','家庭での備蓄','https://www.maff.go.jp/j/zyukyu/anpo/3.html','食料の備蓄期間は最低3日、できれば1週間程度。'],
['農林水産省','要配慮者のための災害時に備えた食品ストックガイド（PDF）','https://www.maff.go.jp/j/zyukyu/foodstock/guidebook/pdf/need_consideration_stockguide.pdf#page=4','飲用・調理用水、調理の熱源、食品用ポリ袋。家族の事情に合わせた食品選びも確認できます。'],
['経済産業省','トイレ備蓄、忘れていませんか？（PDF）','https://www.meti.go.jp/policy/mono_info_service/mono/jyutaku/toirebichiku.pdf','携帯トイレは1人1日5回、1週間35回分で計算。'],
['和歌山県','備蓄してますか？　啓発チラシ（PDF 4ページ）','https://www.pref.wakayama.lg.jp/chiji/press/08/20260826_d/fil/260826_3.pdf#page=4','1人7日分の備蓄例。家族で共用する器具はこのアプリで別途設定。'],
['栃木県','備蓄のすすめ','https://www.pref.tochigi.lg.jp/l01/241221bichikukeihatu.html','日用品、救急・医療品、衣類の品目例。'],
['千葉県','非常用持出品','https://www.pref.chiba.lg.jp/bousaik/jibun/sonae/mochidashihin.html','持ち出し用のリストから袋類などの品目を参照。在宅用の数量はアプリの仮設定。']]
const basis=[
[1,'公的な目安','1人1日約3L × 人数 × 日数。飲用と調理用の合計です。洗い物などの生活用水は別に確認してください。'],
[0,'アプリの換算','1人1日3食として計算。1食は1人が1回に食べる量です。缶や袋の個数とは異なります。主食とおかずの組み合わせ、アレルギーや食べやすさも確認してください。'],
[2,'公的な目安','1人1日5回 × 人数 × 日数。使い切りタイプを使用できる回数で数えます。'],
[1,'アプリの仮設定','家族で共用する前提で1世帯1台。調理の頻度や機器の状態に合わせて調整します。'],
[1,'公的な例から換算','1人週約6本 × 人数 × 日数 ÷ 7。合計の端数を切り上げます。実際の消費量は気温や調理時間で変わります。'],
[3,'県の備蓄例','1人1本。日数によらず同じ本数です。点灯するか確かめましょう。'],
[3,'県の備蓄例','1人4本。7日分の例を3日設定でも使用。実際の電池の種類と交換本数は手元の機器に合わせてください。'],
[3,'アプリの仮設定','1人1個。使う機器の数や容量に応じて変更し、充電残量も確認してください。'],
[3,'アプリの仮設定','家族で共用すると仮定して1世帯1台。受信・電源の確認も忘れずに。'],
[4,'アプリの仮設定','1人1日5枚。通常のウェットティッシュの想定です。口腔ケア用は別に確認してください。'],
[5,'アプリの仮設定','1世帯1日2枚。使い道や容量に合わせて調整します。'],
[5,'アプリの仮設定','1人1日3枚。ごみ袋とは別に、小分け用の袋を数えます。'],
[3,'県の例から換算','1人週3巻 × 人数 × 日数 ÷ 7。合計の端数を切り上げます。巻きの長さや普段の使用量に合わせて変更してください。'],
[4,'アプリの仮設定','1世帯に救急セット1組。中身と使用期限も点検してください。'],
[3,'県の例から換算','県の例は7日分。ここでは選択した日数を目標とし、必要な人全員の分が揃う日数を入力します。個別の薬については医師・薬剤師に確認してください。'],
[3,'県の備蓄例','1人1枚。季節や寝具に合わせて調整します。'],
[4,'アプリの仮設定','1人1組。防寒着など各自に必要なものを1組と数えます。']]
const $=id=>document.getElementById(id),key='klab8.sonae.1'
const fresh=()=>({p:1,d:3,q:Array(17).fill(0),unknown:[],custom:{},dates:{}})

function normalize(o){
const check=(v,m=99999)=>Number.isInteger(v)&&v>=0&&v<=m
if(!o||!check(o.p,20)||!o.p||![3,7].includes(o.d)||!Array.isArray(o.q)||![3,5,17].includes(o.q.length)||!o.q.every((v,i)=>i?check(v):Number.isFinite(v)&&v>=0&&v<=99999&&Number.isInteger(v*10)))throw Error()
if(o.q.length===3){o.q.push(o.checks[3]?1:0,0);o.verifyFuel=!!o.checks[3];o.checks.splice(3,1)}
if(o.q.length===5){o.unknown=[0,0,1,2,3,4,4,5,6,6,7,7].flatMap((v,i)=>o.checks[v]?[i+5]:[]);if(o.verifyFuel)o.unknown.push(4)}
const a=fresh();a.p=o.p;a.d=o.d;a.q.splice(0,o.q.length,...o.q)
if(!Array.isArray(o.unknown)||!o.unknown.every(i=>check(i,16)&&i>=3))throw Error()
a.unknown=o.unknown
for(let [k,v] of Object.entries(o.custom||{})){if(!/^([1-9]|1[0-9]|20)-(3|7)-([3-9]|1[0-6])$/.test(k)||!check(v))throw Error();a.custom[k]=v}
for(let [k,v] of Object.entries(o.dates||{})){if(!/^([0-9]|1[0-6])$/.test(k)||typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||isNaN(Date.parse(v)))throw Error();a.dates[k]=v}
return a}
let s=fresh(),locked=false,tab=0,filter=0,timer
try{let raw=localStorage.getItem(key);if(raw)s=normalize(JSON.parse(raw))}catch{locked=true;$('warning').textContent='保存記録を読み込めません。上書きを止めています。記録の管理から復元できます。'}
const items=['水（飲用・調理用）','食料','携帯トイレ','カセットコンロ','カセットボンベ'],units=['L','食','回分','台','本'],paths=['M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2ZM9 15q0 3 3 3','M2 11h20q-1 9-10 9T2 11M5 11a7 7 0 0 1 14 0M8 22h8','M3 6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v13H11V6a4 4 0 0 0-8 0v10a4 4 0 0 0 8 0M7 6v1M11 12h10','M7 8h10v14H7zM7 8l2-3h6l2 3M11 5V2h2v3M7 12h10M7 18h10']
const entries=[
['懐中電灯','本',p=>p,'M5 3h14v5l-4 5v8H9v-8L5 8zM5 8h14'],
['予備電池','本',p=>4*p,'M3 5h7v16H3zM14 5h7v16h-7zM5 2h3m8 0h3M5 10h3m-1-2v4m9 0h3'],
['モバイルバッテリー','個',p=>p,'M5 4h14v18H5zM9 2h6m-2 6-4 5h6l-4 5'],
['携帯ラジオ','台',()=>1,'M3 9h18v12H3zM3 9l16-7M6 13h12m-12 4h6m5 0h1'],
['ウェットティッシュ','枚',(p,d)=>5*p*d,'M2 10h20v10H2zM8 10l-2-5 10-2 1 7M9 14h6'],
['ごみ袋','枚',(p,d)=>2*d,'M8 3h8l-2 5q13 13-2 13T10 8zM8 8h8'],
['ポリ袋','枚',(p,d)=>3*p*d,'M4 3h4v6h8V3h4v18H4zM4 17h16'],
['トイレットペーパー','巻',(p,d)=>Math.ceil(3*p*d/7),paths[2]],
['救急用品','組',()=>1,'M2 7h20v14H2zM8 7V3h8v4m-4 4v6m-3-3h6'],
['常備薬','日分',(p,d)=>d,'M5 5h14v16H5zM5 9h14M8 2h8m-4 10v6m-3-3h6'],
['毛布','枚',p=>p,'M4 4h16v16H4a3 3 0 0 1 0-6h16M4 4v10m4 3h12'],
['防寒用品','組',p=>p,'M8 3l-6 5 4 4 2-2v11h8V10l2 2 4-4-6-5q-4 5-8 0z']]
for(const [name,unit,,path] of entries){items.push(name);units.push(unit);paths.push(path)}
const icon=i=>'<div class="icon i'+i+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="'+paths[i]+'"/></svg></div>'


const all=items.map((_,i)=>i),base=all.slice(0,3),life=all.slice(3)
const auto=i=>i<3?[3,3,5][i]*s.p*s.d:i===3?1:i===4?Math.ceil(6*s.p*s.d/7):entries[i-5][2](s.p,s.d)
const id=i=>[s.p,s.d,i].join('-'),goal=i=>s.custom[id(i)]??auto(i),pending=i=>goal(i)>0&&s.unknown.includes(i),left=i=>Math.max(0,Math.round((goal(i)-s.q[i])*10)/10)
const score=()=>Math.floor(base.reduce((a,i)=>a+Math.min(1,s.q[i]/goal(i)),0)*100/3+1e-9)

function save(){if(locked)return;try{localStorage.setItem(key,JSON.stringify(s));$('warning').textContent=''}catch{$('warning').textContent='自動保存できません。画面を閉じる前に記録を書き出してください。'}}

function msg(t){clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2800)}

function daysTo(i){let d=new Date();return s.dates[i]?(Date.parse(s.dates[i])-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/86400000:Infinity}
const due=i=>daysTo(i)<=30
const dateText=i=>s.dates[i]?(daysTo(i)<0?'点検日を過ぎています':daysTo(i)===0?'今日が点検日':'次回点検')+' '+s.dates[i]:''
const missing=i=>goal(i)>0&&(left(i)>0||pending(i))
const unit=i=>units[i],tabs=document.querySelectorAll('nav button')

function openSheet(title,html){$('heading').textContent=title;$('inside').innerHTML=html;$('sheet').showModal();$('sheet').scrollTop=0}
$('closeSheet').onclick=()=>$('sheet').close()
const lead=(title,sub)=>'<div class="lead"><h2>'+title+'</h2><p>'+sub+'</p></div>'
const link=n=>'<a target="_blank" rel="noopener noreferrer" href="'+refs[n][2]+'">'+refs[n][0]+'「'+refs[n][1]+'」 ↗</a>'
const method='<p>基本3品はそれぞれ「在庫 ÷ 目標」を100%まで数え、3品の平均を小数点以下切り捨てで表示します。0・25・50・75・100%の5段階です。生活用品は別に集計します。</p><p>ランクは点検の進み具合を示す独自の指標です。安全性や避難の可否は判定できません。食料は最低3日分、できれば1週間分を目安に、家族に必要なものを追加してください。</p>'
$('how').onclick=()=>openSheet('計算方法とランク',method+link(0))
/* UI feedback. Motion never changes stock, focus or the stored score. */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const activeMotion = new Map()
const easeOut = 'cubic-bezier(.2,0,0,1)'


function play(element, frames, duration, delay = 0) {
  if (!element || reducedMotion.matches || !element.animate) return
  activeMotion.get(element)?.cancel()
  const animation = element.animate(frames, {
    duration, delay, easing: easeOut, fill: 'backwards'
  })
  activeMotion.set(element, animation)
  animation.onfinish = animation.oncancel = () => {
    if (activeMotion.get(element) === animation) activeMotion.delete(element)
  }
}

reducedMotion.addEventListener?.('change', () => {
  if (reducedMotion.matches) {
    activeMotion.forEach(animation => animation.cancel())
    document.querySelectorAll('.confetti').forEach(node => node.remove())
  }
})


function enterView() {
  const frames = [
    {opacity: .3, transform: 'translateY(9px)'},
    {opacity: 1, transform: 'translateY(0)'}
  ]
  play($('view').querySelector('.lead'), frames, 230)
  const rows = $('view').querySelectorAll('.row')
  if (!rows.length) play($('view').querySelector('.paper'), frames, 240)
  rows.forEach((row, index) => play(row, frames, 250, Math.min(index, 5) * 26))
  play(tabs[tab].querySelector('span'), [
    {transform: 'scale(.88)'}, {transform: 'scale(1.08)'}, {transform: 'scale(1)'}
  ], 280)
}


function celebrate() {
  msg('ランクアップ　' + $('rank').textContent)
  if (reducedMotion.matches) return
  const hero = document.querySelector('.hero')
  hero.querySelector('.confetti')?.remove()
  play($('rank'), [
    {transform:'translateY(6px)', opacity:.35},
    {transform:'translateY(-2px)', opacity:1},
    {transform:'translateY(0)'}
  ], 440)
  play(hero.querySelector('.art'), [
    {transform:'translateY(0)'}, {transform:'translateY(-7px) rotate(-3deg)'},
    {transform:'translateY(1px) rotate(1deg)'}, {transform:'none'}
  ], 620)
  const layer = document.createElement('div')
  layer.className = 'confetti'
  layer.setAttribute('aria-hidden','true')
  const colors = ['#ffd26f','#94f4db','#fff','#ff9972']
  for (let index = 0; index < 20; index++) {
    const piece = document.createElement('i')
    piece.style.left = (3 + (index * 37) % 95) + '%'
    piece.style.background = colors[index % 4]
    piece.style.animationDelay = (index % 6) * 36 + 'ms'
    piece.style.setProperty('--sway', ((index * 13) % 57 - 28) + 'px')
    layer.append(piece)
  }
  hero.append(layer)
  setTimeout(() => layer.remove(), 1350)
}


function stockFeedback(index, previous, oldScore, wasMissing) {
  if (s.q[index] === previous && wasMissing === missing(index)) return
  const complete = wasMissing && !missing(index)
  const badge = $('status' + index)?.querySelector('b')
  play(badge, [
    {opacity:.5, transform:'translateY(3px)'},
    {opacity:1, transform:'translateY(0)'}
  ], 220)
  if (complete) {
    play($('status'+index).closest('.row').querySelector('.icon'), [
      {transform:'scale(1)'}, {transform:'scale(1.14) rotate(-6deg)'},
      {transform:'scale(1)'}
    ], 390)
    play($('progress'), [{transform:'scale(1.08)'},{transform:'scale(1)'}], 320)
  }
  const current = score()
  if (oldScore !== current) {
    play($('percent'), [
      {transform:'translateY(3px)', opacity:.7}, {transform:'translateY(0)', opacity:1}
    ], 200)
  }
  if (Math.floor(current / 25) > Math.floor(oldScore / 25)) celebrate()
}


function summary(){
let n=score(),r=Math.floor(n/25)
$('rank').textContent='ランク '+(r+1)+'　'+['備えの一歩','備えの見習い','備えの中級者','備えの上級者','基本3品達成'][r]
$('percent').textContent=n;$('bar').style.width=n+'%'
$('next').textContent=r===4?'基本3品が目標に到達':('次のランクまで '+(25-n%25)+'%')
if(tab>1)return
let list=tab?life:base
for(const i of list){
 const el=$('status'+i);if(!el)continue;
 if(!goal(i)){el.textContent='対象外';continue}
 const tag=document.createElement('b');
 tag.className=pending(i)||left(i)?'need':'ok';
 tag.textContent=pending(i)?'数量未確認':left(i)?'あと '+left(i)+unit(i):'✓ 達成';
 el.replaceChildren((s.custom[id(i)]!=null?'指定 ':basis[i][1].includes('仮設定')?'仮目標 ':'目標 ')+goal(i)+unit(i)+'　',tag)
}
$('progress').textContent=list.filter(i=>goal(i)&&!missing(i)).length+' / '+list.filter(goal).length+'品 達成'
$('hint').textContent=tab?'「詳細・出典」で目標を変更できます。仮設定の数量は家庭に合わせて調整してください。':(left(0)?'水は2Lボトルであと'+Math.ceil(left(0)/2)+'本分。':'水は目標量に達しています。')+' 食料は1人が1回に食べる量を1食として入力してください。'
}

function edit(i){
let [ref,type,note]=basis[i]
openSheet(items[i],'<p><span class="tag">'+type+'</span>　'+auto(i)+unit(i)+'</p><p>'+note+'</p><div class="sub">'+link(ref)+'</div>'+(type.includes('仮設定')?'<p class="sub">資料は品目の参考です。数量はKLAB8の仮設定です。</p>':'')+
'<form id="editForm">'+(i<3?'':'<div class="field flex"><label for="amount">世帯の目標</label><div><input required type="number" id="amount" min="0" max="99999" inputmode="numeric" > '+unit(i)+'</div></div><small>'+s.p+'人・'+s.d+'日分に適用。0で対象外。</small>')+
'<div class="field"><label for="when">次回点検日（任意）</label><br><input type="date" id="when" min="1900-01-01" max="9999-12-31" ></div><small>30日前からアプリ内に表示。通知は送信しません。</small><div class="tools">'+(i>=3?'<button type="button" id="restore">自動に戻す</button>':'')+'<button class="filled">保存</button></div></form>')
$('when').value=s.dates[i]||''
if(i>=3)$('amount').value=goal(i)
let reset=false
if(i>=3){$('restore').onclick=()=>{reset=true;$('amount').value=auto(i);$('amount').focus()};$('amount').oninput=()=>reset=false}
$('editForm').onsubmit=e=>{e.preventDefault();if(i>=3){if(reset)delete s.custom[id(i)];else if($('amount').valueAsNumber!==goal(i))s.custom[id(i)]=$('amount').valueAsNumber}
if($('when').value)s.dates[i]=$('when').value;else delete s.dates[i]
save();$('sheet').close();render();msg('点検表を更新しました')}
}

function row(i){let x=items[i]
return '<div class="row" data-id="'+i+'">'+icon(i)+'<div class="desc"><b>'+x+'</b><div class="sub" id="status'+i+'"></div>'+(s.dates[i]?'<small class="'+(due(i)?'late':'')+'"></small>':'')+'</div><button class="detail" aria-label="'+x+'の詳細・出典">詳細・出典</button><div class="count"><button aria-label="'+x+'を減らす">−</button><input type="number" min="0" max="99999" step="'+(i?1:0.1)+'" inputmode="'+(i?'numeric':'decimal')+'" aria-label="'+x+'の在庫（'+unit(i)+'）" placeholder="未入力" ><span class="unit">'+unit(i)+'</span><button aria-label="'+x+'を増やす">＋</button></div></div>'}

function bindRows(){
document.querySelectorAll('.row').forEach(r=>{
const i=+r.dataset.id,el=r.querySelector('input')
el.value=pending(i)?'':s.q[i]
const date=r.querySelector('small');if(date)date.textContent=dateText(i)
r.querySelector('.detail').onclick=()=>edit(i)

function set(v){let previous=s.q[i],wasMissing=missing(i),old=score(),f=i?1:10;s.unknown=s.unknown.filter(x=>x!==i);s.q[i]=Math.min(99999,Math.max(0,Math.round(v*f)/f));save();summary();stockFeedback(i,previous,old,wasMissing)}
el.onfocus=()=>el.select()
el.oninput=()=>{if(el.validity.valid&&el.value!=='')set(el.valueAsNumber)}
el.onblur=()=>{if(el.value===''&&el.validity.valid&&!pending(i))set(0);if(!el.validity.valid)msg(i?'0〜99999の整数を入力してください':'小数第1位まで入力できます');el.value=pending(i)?'':s.q[i]}
r.querySelectorAll('.count button').forEach((b,j)=>b.onclick=()=>{set(s.q[i]+(j?1:-1));el.value=s.q[i]})
})}


function shop(){
const need=all.filter(i=>!pending(i)&&missing(i)),check=life.filter(pending),dates=all.filter(due)
let lines=['わが家の備蓄点検表　'+s.p+'人・'+s.d+'日分']
for(let [label,list] of [['基本3品',base],['生活用品',life]]){
const rows=need.filter(i=>list.includes(i))
if(rows.length)lines.push('',label+'の不足分',...rows.map(i=>'□ '+items[i]+'　'+left(i)+unit(i)))}
if(!need.length)lines.push('入力済みの対象品は目標量に達しています。')
if(check.length)lines.push('','購入前に在庫を確認',...check.map(i=>'□ '+items[i]+'　目標 '+goal(i)+unit(i)))
if(dates.length)lines.push('','点検日が近い品・過ぎた品',...dates.map(i=>'□ '+items[i]+'　'+s.dates[i]))
lines.push('','生活用品には家庭で設定した目標や仮の数量を含みます。')
let txt=lines.join('\n')
$('view').innerHTML=lead('買い物リスト','不足 '+need.length+'品　数量未確認 '+check.length+'品')+'<div class="tools"><button id="copy">リストをコピー</button><button id="print">印刷・PDF保存</button></div><div id="shopping" class="paper shop"></div><p class="note">購入後は「基本の備蓄」「生活用品」で在庫を更新してください。</p>'
$('shopping').textContent=txt
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(txt);msg('コピーしました')}catch{let r=document.createRange();r.selectNodeContents($('shopping'));getSelection().removeAllRanges();getSelection().addRange(r);msg('選択した文章をコピーしてください')}}
$('print').onclick=()=>window.print()
}

function sources(){
$('view').innerHTML=lead('出典と使い方','資料の確認日　2026年12月27日')+'<div class="paper"><details open><summary>数字の読み方</summary><p>各品の「詳細・出典」で、資料名と計算式を確認できます。国・県の例を日割りした数字や、KLAB8独自の仮設定を区別しています。目標を編集した場合は「指定」と表示します。</p></details><details><summary>ランクと備蓄日数</summary>'+method+'</details><details><summary>家族に合わせた点検</summary><p>この表は在宅用の17品に絞っています。乳幼児用品、介護用品、生理用品、ペット用品などは別途確認してください。賞味期限が近い食品から使い、使った分を補充しましょう。点検日を過ぎても在庫数は自動では減りません。</p></details></div><h3>参照した公的資料</h3><div class="paper">'+refs.map((r,n)=>'<div class="source">'+link(n)+'<p>'+r[3]+'</p><p>参照品目　'+items.filter((_,i)=>basis[i][0]===n).join('、')+'</p></div>').join('')+'</div><p class="note">各資料をもとにKLAB8が編集・計算しています。各機関による監修・認定は受けていません。リンク先は外部サイトです。</p>'
}

function render(){
$('people').value=s.p;$('three').setAttribute('aria-pressed',s.d===3);$('seven').setAttribute('aria-pressed',s.d===7)
tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))

if(tab===2)shop()
else if(tab===3)sources()
else{
let list=tab?life:base,sel=list.filter(i=>!filter||filter===1&&missing(i)||filter===2&&due(i))
$('view').innerHTML='<div class="lead"><div class="flex"><h2>'+(tab?'生活用品':'基本の備蓄')+'</h2><span class="tag" id="progress"></span></div><p>'+(tab?'「仮目標」はアプリ独自の数量です。家庭に合わせて調整できます。':'家にある合計量を入力してください。')+'</p></div>'+
(tab||filter||list.some(due)?'<div class="tools">'+['すべて','不足・未確認','点検日が近い'].map((x,i)=>'<button aria-pressed="'+(filter===i)+'">'+x+'</button>').join('')+'</div>':'')+
'<div class="paper">'+(sel.length?sel.map(row).join(''):'<p class="note">該当する品目はありません。</p>')+'</div><p id="hint" class="note"></p>'
if(filter===1){let refresh=document.createElement('button');refresh.textContent='表示を更新';refresh.onclick=()=>render();document.querySelector('.tools').appendChild(refresh)}
document.querySelectorAll('.tools button[aria-pressed]').forEach((b,i)=>b.onclick=()=>{filter=i;render();enterView()})
bindRows()}
summary()}
for(let i=1;i<=20;i++)$('people').add(new Option(i+'人',i))
tabs.forEach((b,i)=>b.onclick=()=>{tab=i;filter=0;render();window.scrollTo(0,0);enterView()})

function configure(p,d){s.p=p;s.d=d;filter=0;save();render()}
$('people').onchange=e=>configure(+e.target.value,s.d)
$('three').onclick=()=>configure(s.p,3)
$('seven').onclick=()=>configure(s.p,7)
$('manage').onclick=()=>{
openSheet('記録の管理','<p>在庫・目標・点検日はこのブラウザに自動保存します。入力した情報をサーバーに送信する機能はありません。</p><p>ブラウザのデータ削除、ファイルの移動、端末の変更に備え、記録を保存できます。復元時は現在の記録が置き換わります。</p><div class="tools"><button id="backup" class="filled">記録を書き出す</button><button id="import">記録を復元</button><input id="file" type="file" accept=".json" hidden></div><p id="error" role="alert"></p><button id="erase">すべて初期化</button>')
$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'klab8-stock',data:s})],{type:'application/json'}));a.download='bichiku-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}

function replaceState(newState){s=newState;locked=false;save();$('sheet').close();filter=tab=0;render();window.scrollTo(0,0)}
$('erase').onclick=()=>{if(confirm('世帯の設定・在庫・目標・点検日をすべて削除しますか？'))replaceState(fresh())}
$('import').onclick=()=>$('file').click()
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return
try{if(f.size>100000)throw Error();let obj=JSON.parse(await f.text());if(obj.app!=='klab8-stock')throw Error();let data=normalize(obj.data);if(confirm(data.p+'人・'+data.d+'日分の記録で現在のデータを置き換えますか？'))replaceState(data)}catch{$('error').textContent='このファイルは復元できません。書き出したJSONを選んでください。'}e.target.value=''}
}
render()
enterView()

// KLAB8 public links. No input or result is included in a share URL.
;(()=>{
 const host=document.querySelector('footer');
 if(!host)return;
 const url='https://klab8.github.io/bichiku-check/';
 const name=document.title.split(/[｜|]/)[0].trim();
 const make=(tag,label,parent)=>{
  const el=document.createElement(tag);
  el.textContent=label;
  if(tag==='button')el.type='button';
  parent.append(el);return el
 };
 const open=make('button','URLを共有',host);
 open.className='kl-share';open.setAttribute('aria-haspopup','dialog');
 const box=make('dialog','',document.body);
 box.id='kl-links';box.setAttribute('aria-labelledby','kl-title');
 const close=make('button','閉じる',box);close.onclick=()=>box.close();
 make('h2','公開URLを共有',box).id='kl-title';
 make('p','入力内容や結果は共有されません。',box);
 const field=make('input','',box);field.readOnly=true;field.value=url;field.setAttribute('aria-label','公開URL');
 const row=make('div','',box);
 const copy=make('button','コピー',row);
 for(const [label,prefix] of [['X','https://twitter.com/intent/tweet?url='],['LINE','https://social-plugins.line.me/lineit/share?url=']]){
  const a=make('a',label,row);a.href=prefix+encodeURIComponent(url);a.target='_blank';a.rel='noopener noreferrer'
 }
 const status=make('p','',box);status.setAttribute('role','status');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);status.textContent='コピーしました。'}catch{field.select();status.textContent='選択したURLをコピーしてください。'}};
 const show=()=>{status.textContent='';box.showModal()};
 open.onclick=show;

})();
