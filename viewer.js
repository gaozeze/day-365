(()=>{
"use strict";
const $=id=>document.getElementById(id);
const set=(id,text)=>$(id).textContent=text;
const html=(id,text)=>$(id).innerHTML=text;
const slugs=["wrong-wing","missing-zero","replay-lab"];
const icons=[
 "M2 8l10-5 10 5v1H2zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20",
 "M3 3h18v18H3zM3 9h18M3 15h18M10 9v12",
 "M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5m-9 5v9m-4-17 9 5"];
const fresh=()=>({prefix:"展厅·",bytes:false,literal:false,asText:false,extra:0,mode:"all"});
let state=fresh(), zh=location.hash.endsWith("-zh"), idx=Math.max(0,slugs.indexOf(location.hash.slice(1).replace(/-zh$/,"")));
const t=(en,cn)=>zh?cn:en;
const titles=()=>t(["Wrong Wing","Missing Zero","Replay Lab"],["走错展厅","消失的零","重复入库"]);
const getRuns=()=>[Day365.wing(state.prefix,state.bytes),Day365.codes(state.literal,state.asText),Day365.relay(state.extra,state.mode)];
const passes=()=>[state.bytes,state.literal&&state.asText,state.mode==="parcel"&&state.extra>0];
const complete=()=>passes().every(Boolean);
function icon(i){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'}
function optionList(key,label,options){
 return '<label class="switch">'+label+'<select id="'+key+'">'+options.map(([id,title])=>'<option value="'+id+'" '+(state[key]===id?'selected':'')+'>'+title+'</option>').join('')+'</select></label>';
}
function check(key,label){return '<label class="check"><input id="'+key+'" type="checkbox" '+(state[key]?'checked':'')+'>'+label+'</label>'}
function heading(){
 document.documentElement.lang=zh?'zh-Hans':'en';
 document.title='Day 365 — '+titles()[idx];
 for (const k of ['en','cn']) $(k).setAttribute('aria-pressed',String(k==='cn'?zh:!zh));
 set("date",t("31 Dec 2026 · UTC","2026.12.31 · UTC"));
 html("hero",t('One day, <em>three bugs.</em>','这一天，<em>三个 Bug。</em>'));
 set("dek",t("I kept three test cases from my last coding day of 2026. Try the fixes.","这是我在 2026 年最后一天留下的三个测试用例。来试试怎么修。"));
 $("projects").setAttribute("aria-label",t("Experiments","选择案例"));
 const p=passes(), n=p.filter(Boolean).length;
 html("progress",'<div aria-hidden="true">'+p.map(ok=>'<i class="'+(ok?'done':'')+'"></i>').join('')+'</div>'+n+t(' of 3 fixed',' / 3 已修复'));
 html("projects",titles().map((v,i)=>'<button type="button" data-i="'+i+'" '+(idx===i?'aria-current="page"':'')+'>'+icon(i)+'<span>'+v+'</span>'+(p[i]?'<b aria-label="'+t('fixed','已修复')+'">✓</b>':'')+'</button>').join(''));
 set("restart",t("Reset","重置"));
 $("restart").setAttribute("aria-label",t("Reset ","重置")+titles()[idx]);
 set("credit",t("A personal code archive · Built with Codex · Runs offline","个人编程档案 · 与 Codex 共同制作 · 支持离线使用"));
 set("save",t("Save my results (.txt)","保存实验记录 (.txt)"));
 set("notesTitle",t("Under the hood","查看实现原理"));
}
function scene(r,caption,value,question,story,controls,verdict,button,note,code){
 $("print").style.setProperty('--sky',['#addbf2','#7faaca','#f1a354'][idx]);
 html("print",Prints[idx](r,t));
 set("caption",caption); set("result",value); $("result").classList.toggle("ok",r.ok);
 set("question",question);set("story",story);html("work",controls);
 $("verdict").classList.toggle("ok",passes()[idx]);
 set("verdict",verdict);
 set("primary",passes()[idx]?(complete()?t("View results","查看结果"):t("Next experiment","下一个案例")):button);
 html("trace","<p></p><pre></pre>");
 $("trace").firstChild.textContent=note;
 $("trace").lastChild.textContent=code;
}
function wing(r){
 const exact=r.offset===r.units, odd=r.label!=="WEST" && r.label!=="EAST";
 const choice=optionList('prefix',t('Sign prefix','标牌前缀'),[["展厅·","展厅·"],["Hall","Hall"],["🚪","🚪"]]);
 const sign=state.prefix+' '+(r.label==="WEST"?"<mark>WEST</mark>":"WEST")+" "+(r.ok?'<mark class="ok">EAST</mark>':"EAST");
 scene(r,t("Foyer · Entrance selected","门厅 · 当前选中的入口"),'['+r.start+', '+r.end+') '+r.label,
  t("Which door says EAST?","哪扇门通往 EAST？"),
  t("The guide finds EAST in the text, then reads four bytes at that position. Try changing the prefix.","导览程序在字符串里找到 EAST，再从同一位置读四个字节。试着换掉标牌前缀。"),
  choice+'<div class="sample">'+sign+'<small>'+r.units+t(' UTF-16 units before EAST · ',' 个 UTF-16 单元 · ')+r.offset+t(' UTF-8 bytes',' 个 UTF-8 字节')+'</small></div>',
  state.bytes?t("Correct. Counting the encoded prefix puts the reader at EAST for every sign.","修复成功。按前文编码后的字节数定位，换任何前缀都能读到 EAST。"):
  exact?t("ASCII hides the bug. Try the Chinese sign, or repair the conversion.","纯英文掩盖了问题。切回中文试试，或者直接修正单位。"):
  (odd?t("The slice cuts across two labels. ","截取范围跨过两个标牌。"):t("Wrong wing. ","走错展厅了。"))+t("The reader starts ","起点提前了 ")+(r.offset-r.units)+t(" bytes too early."," 个字节。"),
  t("Count UTF-8 bytes","按 UTF-8 字节定位"),
  t("From Wrong Wing, my experiment with citation offsets. The full record starts with the two metadata lines shown here and a blank line. A JavaScript string index counts UTF-16 code units. Encoding the prefix first gives the position the byte reader needs. The end of each range is excluded.","改编自 Wrong Wing 引文偏移测试。原始文本前有两行元数据和一个空行。JavaScript 字符串索引按 UTF-16 码元计数，字节读取器需要前文按 UTF-8 编码后的长度。区间不含终点。"),
  r.source.split("\n").slice(0,4).join("\n")+'\n\nconst i = source.indexOf("EAST"); // '+r.units+'\nconst utf8 = new TextEncoder();\nconst start = '+(state.bytes?'utf8.encode(source.slice(0, i)).length':'i')+';\nconst raw = utf8.encode(source);\nnew TextDecoder().decode(raw.slice(start, start + 4));\n// '+JSON.stringify(r.label));
}
function labels(r){
 const lost=r.changed.flat().filter(Boolean).length;
 scene(r,t("Country codes · Changed cells","国家代码 · 改动格数"),lost+" / 4",
  t("Where did the zero go?","开头的零去哪了？"),
  t("Namibia’s code is NA. Botswana’s is 072. Both labels changed when a CSV reader guessed the data types.","纳米比亚的字母代码是 NA，博茨瓦纳的数字代码是 072。读表时自动推断类型，两个代码都变了。"),
  '<div class="sample">Namibia,NA,516<br>Botswana,BW,072</div>'+check('literal',t("Keep NA as a literal value","把 NA 保留为原值"))+check('asText',t("Read codes as text","把代码按文本读取")),
  r.ok?t("Both labels match. All four identifiers survived the import.","导入后四个代码与原始记录完全一致。"):
    lost===2?t("NA became blank. 072 lost its first digit. Try the switches independently.","NA 变成了空值，072 丢了首位。分别试试两个开关。"):
    state.literal?t("NA is back. The reader still treats 072 as the number 72.","NA 恢复了。读取器仍把 072 当作数字 72。"):t("072 is intact. NA still gets treated as a missing value.","072 保留下来了。NA 仍被当作缺失值。"),
  lost===2?t("Preserve both codes","保留两种代码"):t("Fix remaining field","修复剩余字段"),
  t("From my CSV round-trip notebook. This small JavaScript model recreates two effects observed with pandas on these rows. The Python call shows how to try the hypotheses separately. The right missing-value policy depends on the column.","改编自 CSV 往返读写实验。这里用 JavaScript 复现 pandas 在这两行上出现的两种现象。代码里是对应的 Python 参数，真实数据应按列确定缺失值规则。"),
  'pd.read_csv(\n    "countries.csv",\n    keep_default_na='+(state.literal?'False':'True')+',\n    dtype='+(state.asText?'str':'None')+'\n)\n\ncountry   iso2  m49\n'+r.result.map(([c,a,b])=>c.padEnd(10)+(a||"∅").padEnd(6)+b).join('\n'));
}
function replay(r){
 const safe=state.mode==='parcel', tested=state.extra>0;
 scene(r,t("Warehouse · Recorded units","仓库 · 已记入数量"),r.count+" / 100",
  t("Can a box arrive twice?","同一箱货，能到两次？"),
  t("Box A holds 40 units and B holds 60. One scan arrives twice. Send a new scan for A and see what the counter does.","A 箱有 40 件，B 箱有 60 件。一条扫码消息重复到达。再给 A 箱发一条新消息，看看总数。"),
  optionList('mode',t("Count by","计数依据"),[['all',t('Every scan','每条确认消息')],['event',t('Scan ID','消息编号')],['parcel',t('Box ID','箱子编号')]])+
  '<button type="button" class="add" id="extra" '+(state.extra>=8?'disabled':'')+'>'+t("+ Rescan box A","＋ 重新扫描 A 箱")+' ('+state.extra+'/8)</button>',
  safe&&tested?t("Still 100. Each box counts once, even with a fresh scan ID.","仍然是 100。换了扫码消息编号，同一箱也只计一次。"):
  r.ok?t("The total matches. Test it with a new scan ID for the same box.","总数暂时正确。用新消息编号再扫同一箱来验证。"):
  t("Overcounted by ","多计了 ")+(r.count-100)+t(" units. A second message needn’t mean a second delivery."," 件。多一条消息不一定代表多到一箱。"),
  safe?t("Test a new scan","用新消息验证"):t("Count each box once","每箱只计一次"),
  t("From my reconciliation tool’s replay test, retold with fictional boxes. A1 is delivered twice. B1 is pending, so it must not block B2. A new scan for A has a different message ID but refers to the same box. Open this trace while switching rules.","改编自对账工具的重放测试，示例包裹为虚构。A1 重复送达。B1 待确认，不能占用 B2 的名额。每次重扫 A 箱都会产生新消息，但实物相同。切换规则时可以保持记录展开。"),
  t("Scan    Box   Action   Total\n","消息    箱子  动作     总数\n")+r.trail.map(e=>e.event.padEnd(8)+e.parcel.padEnd(6)+(zh?({wait:'等待     ',skip:'跳过     ',add:'记入     '})[e.effect]:e.effect.padEnd(9))+e.count).join('\n'));
}
function render(focus){
 heading();
 [wing,labels,replay][idx](getRuns()[idx]);
 $("finish").hidden=!complete();
 if(complete()){
   html("finish",'<div><strong>'+t("Three fixes, one habit.","修好三个问题，留下一个习惯。")+'</strong>'+t("In 2027 I’ll ask what the number measures, what the text means, and which event should count once.","写给 2027 年的自己。先核对单位，保留原文，再想清楚哪件事只发生了一次。")+'</div><button type="button" id="again">'+t("Replay all","全部重玩")+'</button>');
   $("again").onclick=()=>{state=fresh();choose(0,true)};
 }
 if(focus) $(focus)?.focus({preventScroll:true});
}
function scrollToView(el){
 const box=el.getBoundingClientRect();
 if (box.top<0 || box.bottom>window.innerHeight) el.scrollIntoView({block:'nearest'});
}
function choose(i,move){
 idx=i; $("notes").open=false; render();
 const tab=$("projects").children[i];
 tab.focus({preventScroll:true});
 if(move) $("projects").scrollIntoView({block:"start"});
}
$("projects").onclick=e=>{const b=e.target.closest('button'); if(b)choose(+b.dataset.i,false)};
$("projects").onkeydown=e=>{
 if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){
   e.preventDefault();
   const here=Number(e.target.closest("button").dataset.i);
   choose(({ArrowLeft:(here+2)%3,ArrowRight:(here+1)%3,Home:0,End:2})[e.key],false);
 }
};
$("work").onchange=e=>{
 const c=e.target;
 state[c.id]=c.type==="checkbox"?c.checked:c.value;
 render(c.id);
};
$("work").onclick=e=>{
 if(e.target.id!=="extra"||state.extra>=8)return;
 state.extra++;render(state.extra>=8?"mode":"extra");
};
$("primary").onclick=()=>{
 if(complete()){scrollToView($('finish'));$('again').focus({preventScroll:true});return}
 if(passes()[idx]){
   let i=(idx+1)%3;while(passes()[i])i=(i+1)%3;
   choose(i,true);return;
 }
 if(idx===0)state.bytes=true;
 if(idx===1){state.asText=true;state.literal=true}
 if(idx===2){if(state.mode==="parcel")state.extra++;state.mode="parcel"}
 render("primary");
 scrollToView(complete()?$("finish"):$("verdict"));
};
$("restart").onclick=()=>{
 const clear=fresh();
 for(const k of [["prefix","bytes"],["literal","asText"],["mode","extra"]][idx])state[k]=clear[k];
 render("restart");
};
$("en").onclick=()=>{zh=false;render("en")};
$("cn").onclick=()=>{zh=true;render("cn")};
$("save").onclick=()=>{
 const [w,c,r]=getRuns();
 const p=passes();
 const reports=[
   w.source.split('\n')[3]+'\nUTF-16 '+w.units+' / UTF-8 '+w.offset+'\n['+w.start+', '+w.end+') = '+w.label,
   c.result.map(row=>row.join(',')).join('\n'),
   ""
 ];
 reports[2]=t("Rule: ","计数依据 ")+t({all:"all scans",event:"scan ID",parcel:"box ID"},{all:"所有确认消息",event:"消息编号",parcel:"箱子编号"})[state.mode]+'\n'+t("Extra scans: ","重扫次数 ")+state.extra+'\n'+r.count+' / 100';
 const data=['DAY 365   /   2026-12-31 UTC',...titles().map((title,i)=>title+' — '+(p[i]?t('fixed','已修复'):t('open','待验证'))+'\n'+reports[i])].join('\n\n');
 const url=URL.createObjectURL(new Blob(['\ufeff'+data+'\n'],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement("a"); a.href=url;a.download="day-365-results.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
};
render();
})();
