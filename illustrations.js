/* Small screen prints. Shapes and labels are computed from the active experiment. */
const Prints=(()=>{
const ink='#122649', paper='#ffefc9', sun='#ffbf38', blue='#2746bf', sky='#addbf2',
      leaf='#147665', coral='#f65535', mint='#6ee1ac';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" rx="'+r+'"/>';
const disc=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
const line=(d,c=ink,w=2)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const shape=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
const at=(x,y,v,t=0)=>'<g transform="translate('+x+' '+y+') rotate('+t+')">'+v+'</g>';
const txt=(x,y,s,sz,c=ink,weight=700,space=0)=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="'+weight+'" text-anchor="middle" fill="'+c+'" letter-spacing="'+space+'">'+s+'</text>';
const tile=(x,y,n,c)=>at(x,y,rep(n,i=>'<g transform="rotate('+360*i/n+')">'+box(-2,-24,4,21,c)+'</g>'));
function svg(label,bg,scene){
return '<svg role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 446" preserveAspectRatio="xMidYMid meet"><defs><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">'+box(0,0,1,5,ink)+'</pattern><pattern id="stipple" width="5" height="5" patternUnits="userSpaceOnUse">'+disc(2,2,.75,ink)+'</pattern></defs>'+box(0,0,720,446,bg)+scene+'<g opacity=".095" pointer-events="none">'+box(0,0,720,446,'url(#stipple)')+'</g></svg>';
}
const cloud=(x,y)=>at(x,y,shape('M0 0Q8-17 28-13Q43-45 68-21Q87-26 97-9Q117-11 126 0Z','#fff9dc'));
const bird=(x,y)=>at(x,y,line('M0 0q12-4 17 6q4-11 17-12',ink,3));
function foyer(r,t){
 const gate=(x,label)=>{
   const on=r.label===label, color=on?(r.ok?mint:coral):ink;
   return at(x,0,
     shape('M-66 345V247a66 66 0 0 1 132 0v98Z',ink)+
     shape('M-54 345V248a54 54 0 0 1 108 0v97Z','#315391')+
     line('M0 192V343M-55 247H55M-37 207L0 247L37 207M0 247L-51 227M0 247L51 227',ink,5)+
     box(-55,248,110,97,on?color:ink)+
     (on?shape('M-49 249H50V265L-22 345H-49Z',r.ok?'#b0f1bd':'#ff9a46'):
       box(-44,259,88,86,'#183663'))+
     line('M0 259V343M-47 254H47V346M-47 254V346',ink,4)+
     box(-11,300,4,15,paper)+box(7,300,4,15,paper)+
     box(-65,222,130,37,color)+txt(0,248,label,23,on&&r.ok?ink:'#fff9df',800,4)+
     (on?at(0,167,disc(0,0,21,ink)+disc(0,0,16,color)+line('M-7 -2l7 8 7-8M0-10V5',r.ok?ink:paper,4)):''));
 };
 const col=x=>at(x,0,box(-16,169,32,171,'#f5ba73')+box(-16,174,19,165,paper)+box(-19,333,38,10,paper)+
   box(-22,339,44,6,'#e7a566')+box(-23,164,46,10,ink)+box(-19,173,38,7,paper)+rep(4,i=>box(-12+i*7,185,3,145,'#dc9357'))); 
 const trees=x=>at(x,0,disc(0,283,43,leaf)+disc(15,269,24,leaf)+disc(-8,306,31,ink)+box(-4,277,8,101,ink)+line('M0 307L-24 284M0 326L23 296',ink,5));
 const vista=disc(574,91,75,sun)+cloud(-27,109)+cloud(594,150)+cloud(113,76)+bird(465,64)+bird(502,49)+bird(115,128)+
   shape('M0 262L69 196L103 221L241 95H401L685 204L720 184V390H0Z','#699ebd')+
   box(0,328,720,118,'#f3c280')+
   rep(13,i=>line('M360 326L'+(i*109-295)+' 450','#ce925e',2))+
   rep(3,i=>box(0,[386,408,437][i],720,2,'#ce925e'));
 const building=box(68,169,584,181,ink)+box(78,188,564,155,'#e08e50')+
   rep(2,i=>at(98+474*i,207,box(0,0,50,102,ink)+rep(3,j=>box(5+15*j,6,10,87,'#3869a2'))))+
   box(151,151,418,195,'#eeac66')+box(149,174,422,14,'#c36939')+
   shape('M116 150L360 49L604 150Z',ink)+shape('M137 148L360 58L583 148Z',paper)+
   shape('M175 139L360 69L545 139Z','#ea8949')+shape('M186 139L360 78L534 139Z','#f5ac66')+
   disc(360,111,28,ink)+tile(360,111,10,paper)+disc(360,111,8,paper)+
   box(116,147,488,7,ink)+box(128,154,464,10,paper)+box(131,164,458,7,ink)+
   box(347,48,4,10,ink)+box(358,8,4,49,ink)+shape('M362 8l47 6v23l-47-6z',coral)+
   gate(250,'WEST')+gate(470,'EAST')+[157,342,378,563].map(col).join('')+
   rep(5,i=>box(128-i*11,345+i*8,464+i*22,8,ink)+box(128-i*11,345+i*8,464+i*22,3,paper))+
   [24,87,638,699].map(trees).join('')+box(0,368,106,17,leaf)+box(614,368,106,17,leaf);
 const x=r.label==='WEST'?250:r.label==='EAST'?470:360;
 const person=at(x,397,shape('M-20 5h38l55 12h-43z','#c68553')+line('M0 -24L-10 6h-7M1 -24L13 5h6',ink,6)+
    box(-11,-53,23,34,coral,6)+disc(0,-59,10,ink)+box(-7,-47,14,19,sun,3)+line('M-9-46l-10 17M9-46l11 13',ink,4));
 return svg(t('Museum entrance. Selected label: ','美术馆入口，当前标牌为 ')+r.label,sky,vista+building+person);
}
function labels(r,t){
 const stamp=(x,y,w,color,text)=>at(x,y,box(-w/2,-19,w,38,color,7)+txt(0,9,text,26,ink));
 const barcode=(x,y)=>at(x,y,rep(27,i=>box(i*4,0,[1,3,2,1][i%4],26,ink)));
 const tag=(i,x,y,angle)=>{
  const [c,a,b]=r.result[i], ok=!r.changed[i].includes(true);
  const color=i===0?coral:blue;
  return at(x,y,box(-145,-131,310,284,ink,12)+box(-153,-140,307,283,paper,10)+
    box(-153,-139,307,52,color,8)+box(-153,-97,307,15,color)+
    txt(0,-103,t(c,i?'博茨瓦纳':'纳米比亚'),27,'white',680)+
    at(-109,-44,disc(0,0,22,ink)+line('M-22 0H22M0-22V22M0-22Q-26 0 0 22M0-22Q26 0 0 22M-18 10H18M-18-10H18',paper,1.4))+
    txt(32,-39,'ISO 3166   /   M49',18,ink,650,1)+
    stamp(-68,17,113,(!a?coral:mint),a||'∅')+stamp(65,17,113,(b.length<3?coral:mint),b)+
    rep(24,j=>box(-141+j*12,62,6,2,ink))+barcode(-122,86)+
    txt(64,105,ok?t('MATCH','一致'):t('CHECK','复核'),19,ok?leaf:coral,800,1),angle);
 };
 const belt=rep(25,i=>line('M'+(i*40-175)+' 0l-221 446','#8ab6db',2));
 return svg(t('Parsed country identifiers','读取后的国家代码')+' '+(r.result[0][1]||'∅')+' / '+r.result[1][2],'#7faaca',
   belt+disc(368,219,196,sun)+at(0,378,box(0,0,720,23,ink)+rep(12,i=>box(12+60*i,5,37,13,paper)))+
   tag(0,185,210,-8)+tag(1,528,209,8));
}
function parcels(r,t){
 const crate=(x,y,name,n,ghost=false)=>at(x,y,
   '<g opacity="'+(ghost?.56:1)+'">'+
   shape('M0 0l113 38 84-42-112-33z',paper)+shape('M0 0l113 38v106L0 106Z','#fcab45')+
   shape('M113 38l84-42v104l-84 44Z','#cb7039')+shape('M40 14l84-38 26 6-83 41v35l-27-9Z','#ffebad')+
   shape('M11 51l88 29v45l-88-29Z',ghost?coral:ink)+at(53,95,txt(0,0,name+' · '+n,24,paper),18)+
   rep(4,i=>line('M'+(129+i*11)+' '+(54-i*5)+'v41',ink,(i%2?4:6)))+'</g>');
 const extra=r.count-100;
 return svg(t('Counting two packages','清点两个包裹')+' '+r.count+' / 100','#f1a354',
   box(0,0,720,275,'#9fced5')+rep(9,i=>box(i*92,0,6,275,'#628b9e')+line('M'+(92*i)+' 0l92 99v119','#628b9e',4))+
   box(0,98,720,12,'#628b9e')+box(0,260,720,103,ink)+box(0,266,720,25,'#536496')+
   box(0,323,720,71,ink)+rep(11,i=>disc(17+i*68,357,28,'#88aaa9')+disc(17+i*68,357,18,'#eae5bc')+disc(17+i*68,357,7,ink))+
   rep(11,i=>shape('M'+(70*i)+' 406l30 0-26 40h-30Z',ink))+
   box(81,0,8,46,ink)+box(634,0,8,46,ink)+box(63,34,594,87,ink,6)+
   txt(215,87,t('RECEIVING','到货数量'),28,paper,650,4)+txt(491,94,r.count+' / 100',49,extra?'#ff9661':mint,780)+
   crate(32,183,'A',40)+crate(492,183,'B',60)+
   (extra?crate(261,183,'A',40,true)+at(356,230,disc(0,0,42,coral)+txt(0,10,'+'+extra,29,paper,760)):
   at(360,234,disc(0,0,60,ink)+disc(0,0,52,mint)+line('M-25 0l18 17 36-39',ink,12))));
}
return [foyer,labels,parcels];
})();
