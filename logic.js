/* Three small, deterministic experiments. Works in the browser or Node. */
const Day365 = (() => {
  const head = "source: corpus/foyer.txt\nlocator: lines 1-3\n\n";
  const tail = "WEST EAST\nFoyer · exhibition entrance\nThe second label points to the sculpture hall.";
  function wing(prefix, bytes) {
    const source = head + prefix + " " + tail;
    const units = source.lastIndexOf("EAST");
    const enc = new TextEncoder(), raw = enc.encode(source);
    const offset = enc.encode(source.slice(0, units)).length;
    const start = bytes ? offset : units;
    const label = new TextDecoder().decode(raw.slice(start, start + 4));
    return {source, units, offset, start, end:start+4, label, ok:label==="EAST"};
  }
  // Only model the two observed inferences, on these two rows.
  function codes(literal, asText) {
    const source = [["Namibia","NA","516"],["Botswana","BW","072"]];
    const result = source.map(([country,iso,code]) =>
      [country, (!literal && iso==="NA") ? "" : iso, asText ? code : String(Number(code))]);
    const changed = result.map((row,i)=>row.map((v,j)=>v!==source[i][j]));
    return {source, result, changed, ok: !changed.some(row=>row.includes(true))};
  }
  function relay(extra, mode) {
    const events = [
      {event:'A1',parcel:'A',n:40,ready:true},
      {event:'A1',parcel:'A',n:40,ready:true},
      {event:'B1',parcel:'B',n:60,ready:false},
      {event:'B2',parcel:'B',n:60,ready:true}
    ];
    for(let i=0;i<extra;i++) events.push({event:'A'+(i+2),parcel:'A',n:40,ready:true});
    const seen=new Set();
    let count=0;
    const trail=events.map(e=>{
      const key=e[mode], duplicate=mode!=="all" && seen.has(key);
      const effect= !e.ready ? "wait" : duplicate ? "skip" : "add";
      if(effect==="add"){seen.add(key); count+=e.n}
      return {...e,effect,count};
    });
    return {trail,count,ok:count===100};
  }
  return {wing,codes,relay};
})();
if(typeof module!=="undefined") module.exports=Day365;
