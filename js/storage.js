/* Local progress storage and portable JSON backup. */
window.RoadmapStore = (() => {
  const KEY = "uniattend-roadmap-progress-v1";
  const empty = () => ({tasks:{}, notes:{}, statuses:{}, updatedAt:null});
  let state = load();
  function load(){
    try { return {...empty(), ...(JSON.parse(localStorage.getItem(KEY)) || {})}; }
    catch { return empty(); }
  }
  function save(){
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch { return false; }
  }
  function taskKey(milestoneId, trackName, taskIndex){ return `${milestoneId}::${trackName}::${taskIndex}`; }
  function isDone(key){ return !!state.tasks[key]; }
  function setTask(key, value){ state.tasks[key] = !!value; save(); }
  function getNote(id){ return state.notes[id] || ""; }
  function setNote(id, value){ state.notes[id] = value; save(); }
  function getStatus(id){ return state.statuses[id] || "auto"; }
  function setStatus(id, value){ state.statuses[id] = value; save(); }
  function countsFor(m){
    let total=0, done=0;
    m.tracks.forEach(t=>t.tasks.forEach((_,i)=>{total++; if(isDone(taskKey(m.id,t.name,i))) done++;}));
    m.testing.forEach((_,i)=>{total++; if(isDone(taskKey(m.id,"Testing",i))) done++;});
    return {total,done,percent:total?Math.round(done/total*100):0};
  }
  function allCounts(){
    let total=0,done=0;
    window.ROADMAP.forEach(m=>{const c=countsFor(m);total+=c.total;done+=c.done;});
    return {total,done,percent:total?Math.round(done/total*100):0};
  }
  function exportData(){
    return {app:"UniAttend Roadmap Tracker",version:1,exportedAt:new Date().toISOString(),progress:state};
  }
  function importData(data){
    if(!data || data.app!=="UniAttend Roadmap Tracker" || !data.progress || typeof data.progress!=="object") throw new Error("This is not a valid UniAttend roadmap backup.");
    state={...empty(),...data.progress}; save();
  }
  function reset(){state=empty();save();}
  return {taskKey,isDone,setTask,getNote,setNote,getStatus,setStatus,countsFor,allCounts,exportData,importData,reset,getUpdatedAt:()=>state.updatedAt};
})();