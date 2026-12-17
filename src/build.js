// Membuat ulang asset-daniel-imsula.css, asset-daniel-imsula.js, svg/, index.html dari src/. Jalankan: node src/build.js
const fs=require('fs'),path=require('path');
const src=__dirname,out=path.join(src,'..'),{COLOR,EXTRA}=require('./icons.js');
const wrap=v=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">'+v+'</svg>';
const uniq=new Map(),add=(s,n)=>uniq.has(s)?uniq.get(s).push(n):uniq.set(s,[n]);
for(const [k,v] of [...Object.entries(COLOR),...Object.entries(EXTRA)])add(wrap(v),k.replace(/_/g,'-'));
for(const f of fs.readdirSync(path.join(src,'extra')))add(fs.readFileSync(path.join(src,'extra',f),'utf8').trim().replace('viewBox="0 0 32 32"','viewBox="0 0 32 32" width="32" height="32"'),f.replace('.svg',''));
const list=[...uniq].map(([svg,names])=>({name:names[0],alias:names.slice(1),svg})).sort((x,y)=>x.name.localeCompare(y.name));
fs.mkdirSync(path.join(out,'svg'),{recursive:true});
for(const i of list)fs.writeFileSync(path.join(out,'svg',i.name+'.svg'),i.svg+'\n');
const uri=s=>'url("data:image/svg+xml,'+encodeURIComponent(s).replace(/%20/g,' ').replace(/%3D/g,'=').replace(/%3A/g,':').replace(/%2F/g,'/').replace(/%2C/g,',').replace(/%22/g,"'").replace(/\(/g,'%28').replace(/\)/g,'%29')+'")';
fs.writeFileSync(path.join(out,'asset-daniel-imsula.css'),`/* Asset Daniel: ikon berwarna. Pakai: <i class="ad ad-save"></i>. Ukuran mengikuti font-size. */
.ad{display:inline-block;width:1em;height:1em;font-size:20px;line-height:1;vertical-align:-.2em;background:var(--ad) center/contain no-repeat;flex-shrink:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
/* Ikon Material yang diwarnai asset-daniel-imsula.js: huruf transparan dan gambar latar dipasang inline oleh skripnya */
[data-ad]{-webkit-print-color-adjust:exact;print-color-adjust:exact}
`+list.map(i=>[i.name,...i.alias].map(n=>'.ad-'+n+',[data-ad="'+n+'"]').join(',')+'{--ad:'+uri(i.svg)+'}').join('\n')+'\n');
const data=JSON.stringify(list).split('</').join('<'+String.fromCharCode(92)+'/');
fs.writeFileSync(path.join(out,'index.html'),fs.readFileSync(path.join(src,'tpl.html'),'utf8').replace('/*DATA*/[]',()=>data));
fs.writeFileSync(path.join(out,'asset-daniel-imsula.js'),fs.readFileSync(path.join(src,'auto.js'),'utf8').replace('/*NAMES*/',()=>Object.keys(COLOR).map(k=>k.replace(/_/g,'-')).sort().join(' ')).replace('/*ALL*/',()=>list.flatMap(i=>[i.name,...i.alias]).sort().join(' ')));
if(process.argv[2])fs.writeFileSync(process.argv[2],'<!doctype html><body><script>const L='+data+';(async()=>{const o={};for(const i of L)for(const z of [64,256]){const m=new Image();m.src="data:image/svg+xml,"+encodeURIComponent(i.svg.replace(/width="32" height="32"/,\'width="\'+z+\'" height="\'+z+\'"\'));await m.decode();const c=document.createElement("canvas");c.width=c.height=z;c.getContext("2d").drawImage(m,0,0,z,z);o[z+"/"+i.name]=c.toDataURL("image/png").split(",")[1];}document.body.innerHTML="<pre id=o>@@"+JSON.stringify(o)+"@@</pre>";})()</script></body>');
console.log(list.length+' gambar,',list.reduce((n,i)=>n+1+i.alias.length,0)+' nama');
