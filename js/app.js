(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const content = $("#page-content");
  let currentView = "overview", activeFilter = "all", searchTerm = "";
  const esc = s => String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const count = m => RoadmapStore.countsFor(m);
  const statusFor = m => {
    const c=count(m), manual=RoadmapStore.getStatus(m.id);
    if(manual!=="auto") return manual;
    return c.percent===100?"complete":c.done>0?"progress":"not-started";
  };
  const statusLabel = s => ({complete:"Completed",progress:"In progress","not-started":"Not started",blocked:"Blocked"}[s]||s);
  const statusPill = s => `<span class="status-pill ${s}">${statusLabel(s)}</span>`;
  function setBreadcrumb(label){$("#breadcrumb-current").textContent=label;}
  function setActiveNav(view){$$(".nav-link[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));}
  function taskMarkup(m,track,task,i){
    const key=RoadmapStore.taskKey(m.id,track,i), done=RoadmapStore.isDone(key);
    return `<label class="task-row ${done?"done":""}"><input type="checkbox" data-task="${esc(key)}" ${done?"checked":""}><span>${esc(task)}</span></label>`;
  }
  function milestoneNav(){
    $("#milestone-nav").innerHTML=ROADMAP.map(m=>`<button class="nav-link" data-open-milestone="${m.id}"><span class="milestone-number">${m.id.padStart(2,"0")}</span>${esc(m.title)}</button>`).join("");
  }
  function stats(){
    const all=RoadmapStore.allCounts(), complete=ROADMAP.filter(m=>statusFor(m)==="complete").length, blocked=ROADMAP.filter(m=>statusFor(m)==="blocked").length;
    $("#stats-grid").innerHTML=[
      ["Total milestones",ROADMAP.length,"Across the complete roadmap","▦"],
      ["Tasks completed",all.done,`Out of ${all.total} tracked items`,"✓"],
      ["Milestones completed",complete,`Out of ${ROADMAP.length} milestones`,"◆"],
      ["Blocked milestones",blocked,"Need your attention","!"]
    ].map(x=>`<div class="stat-card"><div class="stat-top"><span>${x[0]}</span><span class="stat-icon">${x[3]}</span></div><div class="stat-value">${x[1]}</div><div class="stat-caption">${x[2]}</div></div>`).join("");
    $("#overall-percent").textContent=all.percent+"%";
    $("#overall-fraction").textContent=`${all.done} of ${all.total} tasks`;
    $("#overall-bar").style.width=all.percent+"%";
    $("#overall-status").textContent=all.percent===100?"Completed":all.done?"In progress":"Not started";
  }
  function renderOverview(){
    content.innerHTML=`
      <div class="page-heading"><div><div class="eyebrow">YOUR PROJECT AT A GLANCE</div><h1>Development overview</h1><p>One roadmap. Every task. A clear path to the UniAttend release.</p></div><div class="heading-date" id="today-label"></div></div>
      <section class="hero-panel"><div class="hero-copy"><div class="hero-kicker"><span class="hero-dot"></span> OFFICIAL PROJECT ROADMAP</div><h2>Build it right.<br><em>Track every step.</em></h2><p>Follow the development stages, keep track of implementation work, and verify every feature before it moves forward.</p><button class="primary-button" data-action="open-roadmap">Continue roadmap <span>→</span></button></div><div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit-core"><span>U</span></div><div class="orbit-tag tag-top">PLAN</div><div class="orbit-tag tag-right">BUILD</div><div class="orbit-tag tag-bottom">TEST</div></div></section>
      <section class="stats-grid" id="stats-grid"></section>
      <section class="section-block"><div class="section-heading"><div><div class="eyebrow">PROJECT PROGRESS</div><h2>Overall completion</h2></div><span class="muted" id="overall-fraction"></span></div><div class="progress-panel"><div class="progress-top"><div><strong id="overall-percent">0%</strong><span> of the roadmap completed</span></div><span class="progress-status" id="overall-status">Not started</span></div><div class="progress-track"><div class="progress-fill" id="overall-bar"></div></div><div class="progress-foot"><span>Start</span><span>Milestone 10 · Production</span></div></div></section>
      <section class="section-block"><div class="section-heading"><div><div class="eyebrow">YOUR NEXT STEPS</div><h2>Milestone journey</h2></div><button class="text-button" data-action="open-roadmap">View all milestones →</button></div><div class="milestone-cards" id="milestone-cards"></div></section>`;
    $("#today-label").textContent=new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"}).format(new Date());
    stats();
    $("#milestone-cards").innerHTML=ROADMAP.map(m=>{
      const c=count(m),s=statusFor(m);
      return `<article class="milestone-card" data-open-milestone="${m.id}"><div class="card-top"><span class="card-number">MILESTONE ${m.id.padStart(2,"0")}</span>${statusPill(s)}</div><h3>${esc(m.title)}</h3><p>${esc(m.subtitle)}</p><div class="mini-progress"><span style="width:${c.percent}%"></span></div><div class="card-foot"><span>${c.done} / ${c.total} items complete</span><strong>${c.percent}%</strong></div></article>`;
    }).join("");
  }
  function renderRoadmap(openId=null){
    currentView="roadmap";setBreadcrumb("Full roadmap");setActiveNav("roadmap");
    content.innerHTML=`<div class="view-header"><div><div class="eyebrow">DEVELOPMENT PLAN</div><h1>Full roadmap</h1><p>Expand a milestone to work through its tracks, Git plan and testing gates.</p></div></div>
      <div class="filter-row"><button class="filter-chip ${activeFilter==="all"?"active":""}" data-filter="all">All milestones</button><button class="filter-chip ${activeFilter==="not-started"?"active":""}" data-filter="not-started">Not started</button><button class="filter-chip ${activeFilter==="progress"?"active":""}" data-filter="progress">In progress</button><button class="filter-chip ${activeFilter==="blocked"?"active":""}" data-filter="blocked">Blocked</button><button class="filter-chip ${activeFilter==="complete"?"active":""}" data-filter="complete">Completed</button><label class="search-box">⌕ <input id="roadmap-search" placeholder="Search milestones or tasks..." value="${esc(searchTerm)}"></label></div>
      <div class="roadmap-list" id="roadmap-list"></div>`;
    drawMilestones(openId);
  }
  function drawMilestones(openId=null){
    const list=$("#roadmap-list"); if(!list)return;
    const filtered=ROADMAP.filter(m=>{
      const s=statusFor(m), hay=[m.title,m.subtitle,m.goal,...m.tracks.flatMap(t=>[t.name,...t.tasks]),...m.testing].join(" ").toLowerCase();
      return (activeFilter==="all"||s===activeFilter)&&(!searchTerm||hay.includes(searchTerm.toLowerCase()));
    });
    list.innerHTML=filtered.length?filtered.map(m=>{
      const c=count(m),s=statusFor(m),open=openId===m.id;
      const tracks=m.tracks.map(t=>`<section class="track-panel"><h4>${esc(t.name)}<span>${t.tasks.filter((_,i)=>RoadmapStore.isDone(RoadmapStore.taskKey(m.id,t.name,i))).length}/${t.tasks.length}</span></h4><div class="task-list">${t.tasks.map((task,i)=>taskMarkup(m,t.name,task,i)).join("")}</div></section>`).join("");
      const tests=m.testing.map((task,i)=>taskMarkup(m,"Testing",task,i)).join("");
      return `<article class="roadmap-item ${open?"open":""}" id="milestone-${m.id}"><div class="roadmap-summary" data-toggle-milestone="${m.id}"><div class="roadmap-index">${m.id.padStart(2,"0")}</div><div class="roadmap-summary-main"><h3>${esc(m.title)}</h3><p>${esc(m.subtitle)}</p></div><div class="roadmap-summary-side">${statusPill(s)}<span class="summary-count">${c.done}/${c.total}</span><span class="chevron">⌄</span></div></div><div class="roadmap-detail"><div class="goal-box"><strong>Milestone objective:</strong> ${esc(m.goal)}</div><div class="track-grid">${tracks}</div><section class="detail-section"><h4>Testing & acceptance checklist <span class="muted">(${m.testing.filter((_,i)=>RoadmapStore.isDone(RoadmapStore.taskKey(m.id,"Testing",i))).length}/${m.testing.length})</span></h4><div class="track-panel"><div class="task-list">${tests}</div></div></section><section class="detail-section"><h4>Git branching plan</h4><div class="branch-box"><div class="branch-meta"><span><strong>Create from:</strong> <code>${esc(m.branch.from)}</code></span><span><strong>Merge into:</strong> <code>${esc(m.branch.merge)}</code></span></div><div><strong>Branches:</strong> ${m.branch.create.map(b=>`<code>${esc(b)}</code>`).join(" ")}</div><p>${esc(m.branch.notes)}</p></div></section><section class="detail-section"><h4>My notes</h4><textarea class="notes-area" data-note="${m.id}" placeholder="Record decisions, blockers, commands, commit references or things to revisit...">${esc(RoadmapStore.getNote(m.id))}</textarea></section><section class="detail-section"><h4>Milestone status</h4><select class="status-select" data-status="${m.id}"><option value="auto" ${RoadmapStore.getStatus(m.id)==="auto"?"selected":""}>Automatic (based on checklist)</option><option value="not-started" ${RoadmapStore.getStatus(m.id)==="not-started"?"selected":""}>Not started</option><option value="progress" ${RoadmapStore.getStatus(m.id)==="progress"?"selected":""}>In progress</option><option value="blocked" ${RoadmapStore.getStatus(m.id)==="blocked"?"selected":""}>Blocked</option><option value="complete" ${RoadmapStore.getStatus(m.id)==="complete"?"selected":""}>Completed (manual override)</option></select></section></div></article>`;
    }).join(""):`<div class="empty-state">No milestones match this filter or search.</div>`;
  }
  function renderTesting(){
    currentView="testing";setBreadcrumb("Testing checklist");setActiveNav("");
    content.innerHTML=`<div class="view-header"><div><div class="eyebrow">QUALITY GATES</div><h1>Testing checklist</h1><p>Testing is part of the work. Do not merge a feature just because it builds.</p></div></div><div class="testing-intro">Each milestone has its own testing and acceptance checklist inside the roadmap. Use this page as a consolidated view of all testing gates. Check items only after you have actually run and verified them.</div><div class="roadmap-list">${ROADMAP.map(m=>`<article class="roadmap-item open"><div class="roadmap-summary"><div class="roadmap-index">${m.id.padStart(2,"0")}</div><div class="roadmap-summary-main"><h3>${esc(m.title)}</h3><p>Testing and acceptance criteria</p></div><div class="roadmap-summary-side"><span class="summary-count">${m.testing.filter((_,i)=>RoadmapStore.isDone(RoadmapStore.taskKey(m.id,"Testing",i))).length}/${m.testing.length}</span></div></div><div class="roadmap-detail" style="display:block"><div class="task-list">${m.testing.map((task,i)=>taskMarkup(m,"Testing",task,i)).join("")}</div></div></article>`).join("")}</div>`;
  }
  function renderSettings(){
    currentView="settings";setBreadcrumb("Backup & settings");setActiveNav("");
    content.innerHTML=`<div class="view-header"><div><div class="eyebrow">YOUR DATA</div><h1>Backup & settings</h1><p>Your checklist, notes and status selections are stored in this browser only.</p></div></div><div class="settings-grid"><section class="settings-card"><h3>Export progress</h3><p>Download a JSON backup containing completed tasks, milestone statuses and your notes. Keep a copy somewhere safe.</p><div class="settings-actions"><button class="primary-button" data-action="export">Export JSON backup ↥</button></div></section><section class="settings-card"><h3>Import progress</h3><p>Restore a previous UniAttend roadmap backup. Importing replaces the progress currently stored in this browser.</p><div class="settings-actions"><button class="secondary-button" data-action="import">Choose backup file</button></div></section><section class="settings-card"><h3>Local storage information</h3><p>Progress is saved automatically in this browser's localStorage. It is not synchronized between browsers or computers and may be lost if browser site data is cleared.</p><p><strong>Last saved:</strong> ${RoadmapStore.getUpdatedAt()?new Date(RoadmapStore.getUpdatedAt()).toLocaleString():"No changes saved yet"}</p></section><section class="settings-card"><h3>Reset all progress</h3><p>This clears all completed checkboxes, notes and manual milestone statuses from this browser. Export a backup first if you may need it later.</p><div class="settings-actions"><button class="danger-button" data-action="reset">Reset all progress</button></div></section></div>`;
  }
  function navigate(view){if(view==="overview"){currentView=view;setBreadcrumb("Overview");setActiveNav(view);renderOverview()}else if(view==="roadmap")renderRoadmap();else if(view==="testing")renderTesting();else if(view==="settings")renderSettings();window.scrollTo({top:0,behavior:"smooth"});}
  function openMilestone(id){activeFilter="all";searchTerm="";renderRoadmap(id);setTimeout(()=>$("#milestone-"+id)?.scrollIntoView({behavior:"smooth",block:"start"}),40);}
  function refresh(){stats();if(currentView==="overview")renderOverview();else if(currentView==="roadmap"){const opened=$(".roadmap-item.open")?.id?.replace("milestone-","");renderRoadmap(opened)}else if(currentView==="testing")renderTesting();}
  function exportBackup(){
    const blob=new Blob([JSON.stringify(RoadmapStore.exportData(),null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`uniattend-roadmap-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url);toast("Progress backup exported.");
  }
  function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300);}
  document.addEventListener("click",e=>{
    const nav=e.target.closest("[data-view]");if(nav){navigate(nav.dataset.view);$("#sidebar").classList.remove("show");return}
    const open=e.target.closest("[data-open-milestone]");if(open){openMilestone(open.dataset.openMilestone);return}
    const toggle=e.target.closest("[data-toggle-milestone]");if(toggle){toggle.closest(".roadmap-item").classList.toggle("open");return}
    const filter=e.target.closest("[data-filter]");if(filter){activeFilter=filter.dataset.filter;renderRoadmap();return}
    const action=e.target.closest("[data-action]")?.dataset.action;
    if(action==="open-roadmap")navigate("roadmap");
    if(action==="export")exportBackup();
    if(action==="import")$("#import-file").click();
    if(action==="reset"){if(confirm("Reset ALL UniAttend roadmap progress, notes and milestone statuses in this browser? This cannot be undone unless you exported a backup.")){RoadmapStore.reset();toast("All progress has been reset.");renderSettings();}}
  });
  document.addEventListener("change",e=>{
    if(e.target.matches("[data-task]")){RoadmapStore.setTask(e.target.dataset.task,e.target.checked);refresh();}
    if(e.target.matches("[data-status]")){RoadmapStore.setStatus(e.target.dataset.status,e.target.value);refresh();}
  });
  document.addEventListener("input",e=>{
    if(e.target.matches("[data-note]"))RoadmapStore.setNote(e.target.dataset.note,e.target.value);
    if(e.target.id==="roadmap-search"){const pos=e.target.selectionStart;searchTerm=e.target.value;drawMilestones();const next=$("#roadmap-search");next?.focus();next?.setSelectionRange(pos,pos);}
  });
  $("#import-file").addEventListener("change",async e=>{
    const file=e.target.files[0];if(!file)return;
    try{const data=JSON.parse(await file.text());if(!confirm("Import this backup and replace the progress currently stored in this browser?"))return;RoadmapStore.importData(data);toast("Backup imported successfully.");navigate("overview");}
    catch(err){alert(err.message||"Could not read this backup file.");}
    finally{e.target.value="";}
  });
  $("#quick-export").addEventListener("click",exportBackup);
  $("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("show"));
  $("#today-label").textContent=new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"}).format(new Date());
  milestoneNav();renderOverview();
})();