'use strict'
const $=id=>document.getElementById(id),ctx=c=>c.getContext('2d'),canvas=(w=1440,h=810)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
let visits=1
try{visits=Number(localStorage.aa2027||0)+1;localStorage.aa2027=visits}catch{}
$('count').textContent=String(visits).padStart(7,'0')
const pixel=ctx($('logo'))
;['      ####   ####','    ##wwww###wwww##','   #wwwwwwwwwwwwwww#','  #wwwwwwwwwwwwwwwww#',' ###wwwwwwwwwwwwww###','#oo#www##wwww##www#oo#','#oo####pp####pp####oo#','#oo#pppppppppppppp#oo#',' ###ppp##pppp##ppp###','  #wppp##pppp##pppw#','  #wprrppp##ppprrpw#','  #wwppppppppppppww#','   ##ww########ww##','   #r##########rrr#','   #rrrrrrrrrrrrrr#','    ###########rr#','    #wwwwwwwww#rr#','    ##wwwwwwww####','     ############','      ##      ##'].forEach((s,y)=>[...s].forEach((v,x)=>{if(v!=' '){pixel.fillStyle=({'#':'#111',w:'white',p:'#ffe3ba',r:'#ff5038',o:'#f9a835'})[v];pixel.fillRect(x+1,y,1,1)}}))
const sample=canvas(),s=ctx(sample)
function oval(x,y,a,b,color,r=0){s.fillStyle=color;s.beginPath();s.ellipse(x,y,a,b,r,0,Math.PI*2);s.fill()}
function line(points,color,w){s.strokeStyle=color;s.lineWidth=w;s.lineCap='round';s.beginPath();points.forEach(([x,y])=>s.lineTo(x,y));s.stroke()}
const white='#fffce9',cream='#ffdbac',red='#ff3726'
for(let side of [-1,1]){
 oval(720+side*95,696,38,51,cream);oval(720+side*95,729,39,24,'#865445')
}
function fluff(x,y,a,b,r,n){
 oval(x,y,a,b,white)
 for(let i=0;i<n;i++){let t=i*2*Math.PI/n;oval(x+a*Math.cos(t),y+b*Math.sin(t),r,r,white)}
}
fluff(720,585,153,93,39,15)
line([[875,499],[1010,598],[1100,572]],red,72)
line([[879,503],[964,662]],red,61)
oval(720,512,209,68,'#c31f14');oval(720,495,216,61,red)
fluff(720,305,247,189,61,19)
oval(720,351,200,136,cream)
for(let j of [-1,1]){
 let x=720+j*258
 oval(x,313,102,104,'#9f5c21')
 let spiral=[]
 for(let a=0;a<9;a+=.04){let r=78-8*a;spiral.push([x+j*r*Math.cos(a-2),313+r*Math.sin(a-2)])}
 line(spiral,'#ffbc53',29)
 oval(720+j*94,349,24,34,'black');oval(713+j*94,337,6,8,'white')
 oval(720+j*136,403,33,16,'#ff806e')
}
fluff(720,204,158,51,47,11)
oval(720,388,19,15,'black')
line([[677,408],[689,420],[705,420],[720,405],[735,420],[751,420],[763,408]],'black',19)
for(let [x,y,r] of [[354,270,26],[1120,411,32],[282,524,17],[1167,187,14],[410,648,21],[1028,110,18]]){
s.fillStyle='#ffca43';s.beginPath();for(let i=0;i<8;i++){let a=i*Math.PI/4,l=i%2?r*.28:r;s.lineTo(x+l*Math.cos(a),y+l*1.4*Math.sin(a))}s.fill()}
const sets={'標準 ASCII':' .:;+*ox%#@','平成インターネット記号':' .!?#$%&@','半角カタカナ':' ｲﾘﾆﾑﾈﾎﾛﾐﾒ','ひらがな':' いこらるあめぬ','漢字':' 一二十羊春賀謹龍','wwwwww':' w','888888':' 8','2027':' 2027','あけおめことよろ':' あけおめことよろ'}
for(let name in sets)$('chars').add(new Option(name,name))
$('chars').value='標準 ASCII'
let source=sample,art=canvas(),rows=[],colors=[],dx,dy,style=0,stamps=[],playing=true,t=4,shown=true,views=1
function convert(){
 let n=+$('density').value,m=Math.round(n*.32),buf=canvas(n,m),b=ctx(buf),k=Math.min(n/source.width,m/source.height)
 if(source===sample)b.drawImage(source,0,0,n,m)
 else {let w=source.width*k,h=source.height*k/1.76;let fit=Math.min(n/w,m/h);w*=fit;h*=fit;b.drawImage(source,(n-w)/2,(m-h)/2,w,h)}
 let data=b.getImageData(0,0,n,m).data,set=[...($('custom').value||sets[$('chars').value])],mode=$('color').selectedIndex
 dx=1440/n;dy=810/m;rows=[];colors=[]
 for(let y=0;y<m;y++){
 let row=''
 for(let x=0;x<n;x++){
 let i=(y*n+x)*4,[r,g,b,a]=data.subarray(i,i+4),v=+$('light').value
 let fix=c=>Math.min(255,Math.max(0,c+v))
 r=fix(r);g=fix(g);b=fix(b)
 let l=(.3*r+.59*g+.11*b)/255
 if(!mode)l=Math.max(l,Math.max(r,g,b)/340)
 if(source===sample&&r<125&&g<100&&b<90)l=0
 let idx=Math.min(set.length-1,Math.floor(l*(set.length-.01)))
 if(source===sample&&idx>2&&set.length>5)idx-=((x*13+y*31+x*y)%3)
 if(set.length===2&&l>.14)idx=1
 row+=a<50?' ':set[idx]
 colors.push(mode===2?$('tone').value:mode?'white':a<50?'white':`rgb(${r},${g},${b})`)
 }rows.push(row)}
 $('edit').value=rows.join('\n');$('tone').hidden=mode!==2
 for(let id of ['density','light'])$(id).nextElementSibling.value=$(id).value
 render()
}
function render(){
 let c=ctx(art);c.clearRect(0,0,1440,810);c.font='bold '+dy+'px monospace';c.textBaseline='middle'
 rows.slice(0,Math.ceil(810/dy)).forEach((row,y)=>[...row].slice(0,Math.round(1440/dx)).forEach((ch,x)=>{if(ch!==' '){c.fillStyle=colors[y*Math.round(1440/dx)+x]||'white';c.fillText(ch,x*dx,(y+.5)*dy,dx)}}))
 thumbs()
}
const themes=['動画プレイヤー','インターネット掲示板','個人ホームページ','Windows XP風','ガラケー待ち受け','平成プリクラ','コメント職人','エラー画面','デコメール','AAのみ']
function base(c,i,p=1){
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function txt(str,x,y,color='white',size=38,font='monospace'){c.font='bold '+size+'px '+font;c.fillStyle=color;c.fillText(str,x,y,1370)}
 box(0,0,1440,810,['black','#eee','#001046','#1264de','#292b31','#ffb7d6','#150d22','#000297','#fff1ec','black'][i])
 let [x,y,w,h]=[[0,0,1440,810],[45,161,1350,590],[61,127,1318,578],[17,77,1406,715],[340,79,760,660],[62,76,1316,633],[0,78,1440,652],[126,160,1188,513],[88,116,1264,596],[0,0,1440,810]][i]
 if(i===1){txt('【速報】2027年 あけましておめでとう',32,64,'#c22',49);txt('1 ：名無しのAA職人 ：2027/01/01(金) 00:00:00',44,128,'green',32)}
 if(i===2){txt('☆★☆ ようこそ！ 私のホームページへ ☆★☆',90,85,'yellow',50);txt('★ あなたは 002027 人目のお客様です ★',215,777,'cyan',44)}
 if(i===3){txt('▣　新年のごあいさつ.bmp',30,54);box(1365,9,59,56,'#e43');txt('×',1382,51)}
 if(i===4){txt('▂▄▆　1/1(金)　00:00　▰',375,57);txt('メール　　 決定　　 メニュー',365,789)}
 if(i===5){txt('♡ HAPPY NEW YEAR ♡',300,65,'#db0075',62,'cursive');txt('★ ずっとなかよし ★ 2027 ★',258,786,'#b40680',55)}
 if(i===6){for(let y of [53,788])txt('★彡 ＊ 祝 ＊ 謹 賀 新 年 ＊ ２ ０ ２ ７ ＊ ★彡',35,y,'#ffc545',45)}
 if(i===7){txt('ERROR  0x2027',507,102,'white',54);txt('Press any key to start a happy new year _',135,752)}
 if(i===8){txt('From：ひつじ　　件名：あけおめ♡',93,78,'#d34a47',46);txt('♪ 今年もヨロシクね (≧▽≦)ノ ♥',238,779,'#e33e76',46)}
 if(i!==7)box(x,y,w,h,i===5?'#431438':'black')
 let aw=Math.min(w,h*16/9),ah=aw*9/16
 if(p>0)c.drawImage(art,0,0,1440,810*p,x+(w-aw)/2,y+(h-ah)/2,aw,ah*p)
 return [x,y,w,h]
}
const comments=['あけおめえええええ','うぽつ','ｷﾀ━━━━(ﾟ∀ﾟ)━━━━!!','神画質','888888888888','かわいいｗｗｗ','ことよろ！','2027年から来ました','職人降臨','草','謎の技術','ここすき','なにこれすごい','平成に帰りたい','これはすごい','888888888'].map((text,i)=>({text,start:[14,15,1,13,2,14,2.4,12,6,7,8,9,9.5,10,11,6][i],y:[78,200,114,438,735,658,555,333,92,212,370,480,600,739,130,682][i],color:['white','white','#ffe234','white','white','#61efff','#ff7860','white'][i%8],size:i%3?44:52,speed:1,pos:0}))
function stamp(){return {text:$('stamp').value,x:+$('x').value,y:+$('y').value,size:+$('scale').value,color:$('paint').value}}
function overlay(c,o,x,y){
 c.font='900 '+o.size+'px Arial,sans-serif';c.lineJoin='round';c.strokeStyle='#000';c.lineWidth=5;c.fillStyle=o.color;c.strokeText(o.text,x,y);c.fillText(o.text,x,y)
}
function draw(c,i,time,show,progress=1){
 let [x,y,w,h]=base(c,i,progress)
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
 c.translate(x,y);c.scale(w/1440,h/810)
 for(let o of [...stamps,stamp()])if(o.text){c.textAlign='center';overlay(c,o,o.x,o.y)}
 c.textAlign='left'
 if(show)for(let o of comments){
 let age=(time-o.start+16)%16*o.speed
 if(age> (o.pos?4:8))continue
 c.font='900 '+o.size+'px Arial,sans-serif'
 let width=c.measureText(o.text).width
 let left=o.pos?(1440-width)/2:1440-(1440+width)*age/8
 overlay(c,o,left,o.pos===1?85:o.pos===2?766:o.y)
 }
 c.restore()
}
function thumbs(){
 themes.forEach((name,i)=>{
 let btn=$('cards').children[i]
 if(!btn){btn=document.createElement('button');btn.append(canvas(320,180),name);$('cards').append(btn);btn.onclick=()=>{style=i;show(i!==9);$('include').checked=i!==9;thumbs()}}
 btn.classList.toggle('active',style===i)
 let c=ctx(btn.firstChild);c.setTransform(2/9,0,0,2/9,0,0);draw(c,i,4,i!==9)
 })
}
function loadImage(f){
 if(!f)return
 let img=new Image(),url=URL.createObjectURL(f)
 img.onload=()=>{URL.revokeObjectURL(url);source=img;$('filename').textContent=f.name;convert();t=0;run(true)}
 img.onerror=()=>{URL.revokeObjectURL(url);alert('画像を読み込めませんでした。PNGやJPEGをお試しください。')};img.src=url
}
$('drop').onclick=()=>$('file').click()
$('file').onchange=e=>{loadImage(e.target.files[0]);e.target.value=''}
$('drop').ondragover=e=>e.preventDefault()
$('drop').ondrop=e=>{e.preventDefault();loadImage(e.dataTransfer.files[0])}
$('reset').onclick=()=>{source=sample;$('filename').textContent='サンプル画像を使用中';convert()}
for(let id of ['density','light','chars','color','tone','custom'])$(id).oninput=()=>{if(id==='chars')$('custom').value='';convert()}
$('edit').oninput=e=>{rows=e.target.value.split('\n');render()}
for(let id of ['normal','pro'])$(id).onclick=()=>{$('expert').hidden=id==='normal';for(let k of ['normal','pro'])$(k).classList.toggle('active',id===k)}
$('add').onclick=()=>{if(stamp().text){stamps.push(stamp());$('stamp').value='';thumbs()}}
$('undo').onclick=()=>{stamps.pop();thumbs()}
$('prefs').onclick=()=>$('options').hidden=!$('options').hidden
function show(v){shown=v;$('toggle').textContent='▣ '+(v?'ON':'OFF')}
$('toggle').onclick=()=>show(!shown)
$('total').textContent=comments.length
$('post').onsubmit=e=>{
 e.preventDefault()
 let pos=$('pos').selectedIndex,speed=+$('speed').value
 comments.push({text:$('msg').value,start:t-(pos?0:.65/speed),pos,speed,color:$('ink').value,size:+$('size').value,y:130+comments.length%7*90})
 $('msg').value='';$('total').textContent=comments.length;show(true);run(true)
}
function run(v){playing=v;$('play').textContent=v?'Ⅱ':'▶'}
$('play').onclick=()=>run(!playing)
$('stop').onclick=()=>{run(false);t=0}
$('seek').oninput=e=>t=+e.target.value
const player=$('screen').parentNode
function expand(value){
 player.classList.toggle('expanded',value)
 document.documentElement.classList.toggle('locked',value)
}
$('full').onclick=async()=>{
 if(document.fullscreenElement)return document.exitFullscreen()
 if(player.classList.contains('expanded'))return expand(false)
 if(document.fullscreenEnabled && player.requestFullscreen){
  try {await player.requestFullscreen();return} catch {}
 }
 expand(true)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)})
$('save').onclick=()=>{
 let result=canvas();draw(ctx(result),style,t,$('include').checked)
 let a=document.createElement('a');a.href=result.toDataURL();a.download=($('title').innerText.trim()||'AA2027')+'.png';a.click()
}
$('help').onclick=()=>$('guide').showModal()
let audio,enabled=false
$('sound').onclick=()=>{enabled=!enabled;$('sound').textContent='♪ 効果音 '+(enabled?'ON':'OFF')}
document.addEventListener('click',e=>{
 if(!enabled||!e.target.closest('button'))return
 audio??=new AudioContext()
 let o=audio.createOscillator(),g=audio.createGain()
 o.type='square';o.frequency.value=780;g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.09);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.1)
})
$('logo').onclick=()=>{$('msg').value='メェェェェェ！ 羊年ｷﾀ━━(ﾟ∀ﾟ)━━!!';$('post').requestSubmit()}
convert()
const mobile=matchMedia('(max-width:850px)')
let prev=performance.now()
function frame(now){
 if(mobile.matches && now-prev<30){requestAnimationFrame(frame);return}
 if(playing){t+=Math.min(.1,(now-prev)/1000);if(t>=16){t=0;$('views').textContent=++views}}
 prev=now
 draw(ctx($('screen')),style,t,shown,playing?Math.min(1,t/1.4):1)
 if(mobile.matches)ctx($('monitor')).drawImage($('screen'),0,0,720,405)
 $('seek').value=t;$('time').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:16'
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
