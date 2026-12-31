const test = require("node:test");
const assert = require("node:assert/strict");
const {wing,codes,relay} = require("./logic.js");

test("Wrong Wing reproduces the original four-byte selection",()=>{
  const bad=wing("展厅·",false), good=wing("展厅·",true);
  assert.deepEqual([bad.start,bad.end,bad.label],[54,58,"WEST"]);
  assert.deepEqual([good.start,good.end,good.label],[59,63,"EAST"]);
});
test("ASCII masks the error while a surrogate pair exposes it",()=>{
  assert.equal(wing("Hall",false).ok,true);
  assert.equal(wing("🚪",false).ok,false);
});
test("Byte reads survive accents, combining marks and emoji",()=>{
  for (const prefix of ["展厅·","Hall","🚪","A\u0301","é","⛄ 🏛️",""]){
    const r=wing(prefix,true);
    assert.equal(r.label,"EAST");
    assert.equal(r.start,Buffer.from(r.source).lastIndexOf("EAST"));
  }
});
for(const literal of [false,true]) for(const text of [false,true])
  test("Sample parser, literal="+literal+", text="+text,()=>{
    const r=codes(literal,text);
    assert.equal(r.ok,literal&&text);
    assert.deepEqual(r.result,[["Namibia",literal?"NA":"","516"],["Botswana","BW",text?"072":"72"]]);
    assert.deepEqual(r.changed,[[false,!literal,false],[false,false,!text]]);
  });
test("Ready notification with a repeated scan ID",()=>{
  assert.equal(relay(0,"all").count,140);
  assert.equal(relay(0,"event").count,100);
});
test("Pending scans never reserve a box",()=>{
  assert.deepEqual(relay(0,"parcel").trail.map(e=>e.effect),["add","skip","wait","add"]);
});
test("Different notification IDs, same physical box",()=>{
  for(let extra=0;extra<=8;extra++){
    assert.equal(relay(extra,"parcel").count,100);
    assert.equal(relay(extra,"event").count,100+extra*40);
    assert.equal(relay(extra,"all").count,140+extra*40);
  }
});
