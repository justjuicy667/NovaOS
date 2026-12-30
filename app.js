const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const KEY = "nova-venture-workspace-v1";
const defaults = {
  brand:"NOVA",
  tasks:[
    {id:1,text:"Review LineupLab product direction",done:false,priority:"FOCUS"},
    {id:2,text:"Map the next NOVA build milestone",done:false,priority:"BUILD"},
    {id:3,text:"Organize business ideas and opportunities",done:false,priority:"PLAN"},
    {id:4,text:"Review GitHub deployment and mobile layout",done:false,priority:"SHIP"}
  ],
  projects:[
    {id:1,name:"NOVA OS",desc:"A command centre for business and app creation.",type:"PLATFORM",status:"IN BUILD",icon:"◈"},
    {id:2,name:"LineupLab",desc:"A product concept with room to grow into a full app.",type:"PRODUCT",status:"CONCEPT",icon:"⌘"},
    {id:3,name:"Survey Workbench",desc:"Drone survey conversion and field workflow tools.",type:"R&D",status:"PLANNING",icon:"⌁"}
  ],
  snippets:[],checks:{},release:{}
};
let state = load();
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));return v?{...structuredClone(defaults),...v}:structuredClone(defaults)}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));updateMetrics()}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2200)}
function updateMetrics(){$("#metric-projects").textContent=String(state.projects.length).padStart(2,"0");$("#metric-tasks").textContent=String(state.tasks.filter(t=>!t.done).length).padStart(2,"0")}
function navigate(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${view}`));$$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#crumb-current").textContent=view.toUpperCase();$(".rail").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(view==="projects")renderProjects();if(view==="business")renderTasks("#business-task-list");}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.goto)));
$("#mobile-menu").addEventListener("click",()=>$(".rail").classList.toggle("open"));
document.addEventListener("click",e=>{if(innerWidth<=760&&!e.target.closest(".rail")&&!e.target.closest("#mobile-menu"))$(".rail").classList.remove("open")});
function renderTasks(target="#task-list"){const el=$(target);if(!el)return;el.innerHTML="";state.tasks.forEach(t=>{const row=document.createElement("label");row.className="task-row"+(t.done?" done":"");const check=document.createElement("input");check.type="checkbox";check.checked=t.done;check.addEventListener("change",()=>{t.done=check.checked;save();renderTasks();renderTasks("#business-task-list")});const txt=document.createElement("span");txt.textContent=t.text;const pri=document.createElement("small");pri.className="task-priority";pri.textContent=t.priority;const del=document.createElement("button");del.className="task-delete";del.type="button";del.textContent="×";del.title="Delete action";del.addEventListener("click",()=>{state.tasks=state.tasks.filter(x=>x.id!==t.id);save();renderTasks();renderTasks("#business-task-list")});row.append(check,txt,pri,del);el.append(row)})}
function addTask(input){const text=input.value.trim();if(!text)return;state.tasks.unshift({id:Date.now(),text,done:false,priority:"NEW"});input.value="";save();renderTasks();renderTasks("#business-task-list");toast("Action added to mission control")}
function wireTaskForm(form,input){$(form).addEventListener("submit",e=>{e.preventDefault();addTask($(input))})}
wireTaskForm("#task-form","#task-input");wireTaskForm("#business-task-form","#business-task-input");
function renderProjects(){const el=$("#project-grid");el.innerHTML="";state.projects.forEach(p=>{const card=document.createElement("article");card.className="project-card";const del=document.createElement("button");del.className="project-delete";del.textContent="×";del.title="Delete project";del.addEventListener("click",()=>{if(confirm(`Remove ${p.name} from this local workspace?`)){state.projects=state.projects.filter(x=>x.id!==p.id);save();renderProjects()}});const icon=document.createElement("div");icon.className="project-icon";icon.textContent=p.icon||"◈";const h=document.createElement("h3");h.textContent=p.name;const desc=document.createElement("p");desc.textContent=p.desc;const meta=document.createElement("div");meta.className="project-meta";meta.innerHTML=`<span>${escapeHTML(p.type||"PROJECT")}</span><span>${escapeHTML(p.status||"ACTIVE")}</span>`;card.append(del,icon,h,desc,meta);el.append(card)});updateMetrics()}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#add-project").addEventListener("click",()=>{const name=prompt("Project name?");if(!name?.trim())return;const desc=prompt("What is this project about?")||"New venture workspace.";state.projects.push({id:Date.now(),name:name.trim(),desc:desc.trim(),type:"NEW",status:"PLANNING",icon:"◈"});save();renderProjects();toast("Project created")});
function setupChecks(container,key){const el=$(container);$$("input",el).forEach((box,i)=>{const id=`${key}-${i}`;box.checked=!!state.checks[id];box.addEventListener("change",()=>{state.checks[id]=box.checked;save();if(key==="release")updateRelease();if(key==="security")updateSecurity()})})}
function updateRelease(){const boxes=$$("#release-list input");const n=boxes.filter(x=>x.checked).length;const pct=Math.round(n/boxes.length*100);$("#release-score").textContent=pct+"%";$("#release-progress").style.width=pct+"%"}
function updateSecurity(){const boxes=$$("#security-checks input");const n=boxes.filter(x=>x.checked).length;$("#security-percent").textContent=Math.round(n/boxes.length*100)+"%"}
setupChecks("#build-checklist","build");setupChecks("#release-list","release");setupChecks("#security-checks","security");updateRelease();updateSecurity();
const editor=$("#code-editor");const lang=$("#code-language");
function updateEditor(){const ext={JavaScript:"js",HTML:"html",CSS:"css",Python:"py",JSON:"json"}[lang.value];$("#editor-filename").textContent="untitled."+ext;$("#char-count").textContent=editor.value.length+" CHARACTERS";localStorage.setItem("nova-code-draft",editor.value)}
editor.value=localStorage.getItem("nova-code-draft")||editor.value;editor.addEventListener("input",updateEditor);lang.addEventListener("change",updateEditor);updateEditor();
$("#copy-code").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(editor.value);toast("Code copied")}catch{editor.select();document.execCommand("copy");toast("Code copied")}})
function renderSnippets(){const el=$("#snippet-list");el.innerHTML="";if(!state.snippets.length){el.innerHTML='<p class="empty-copy">Saved snippets will appear here.</p>';return}state.snippets.forEach((s,i)=>{const row=document.createElement("div");row.className="snippet-item";const name=document.createElement("span");name.textContent=s.name;const loadBtn=document.createElement("button");loadBtn.textContent="LOAD";loadBtn.addEventListener("click",()=>{editor.value=s.code;lang.value=s.language;updateEditor();toast("Snippet loaded")});row.append(name,loadBtn);el.append(row)})}
$("#save-snippet").addEventListener("click",()=>{const name=prompt("Name this snippet?","My snippet");if(!name?.trim())return;state.snippets.unshift({name:name.trim(),code:editor.value,language:lang.value});save();renderSnippets();toast("Snippet saved locally")});renderSnippets();
function exportWorkspace(){const payload={app:"NOVA Venture Command",version:1,exportedAt:new Date().toISOString(),workspace:state,codeDraft:editor.value};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="nova-workspace-backup.json";a.click();URL.revokeObjectURL(url);toast("Workspace backup exported")}
$("#export-btn").addEventListener("click",exportWorkspace);$("#tool-export").addEventListener("click",exportWorkspace);$("#settings-export").addEventListener("click",exportWorkspace);
$("#brand-input").value=state.brand||"NOVA";$("#brand-save").addEventListener("click",()=>{const v=$("#brand-input").value.trim().slice(0,24);if(!v)return;state.brand=v;save();$$(".brand-name").forEach(el=>el.innerHTML=escapeHTML(v)+'<span class="brand-dot">.</span>');document.title=v+" — Venture Command";toast("Workspace brand updated")});
$("#reset-data").addEventListener("click",()=>{if(!confirm("Reset projects, tasks, snippets and checklists on this device?"))return;state=structuredClone(defaults);save();localStorage.removeItem("nova-code-draft");location.reload()});
function margin(){const c=Number($("#calc-cost").value),p=Number($("#calc-price").value);$("#margin-result").textContent=p>0&&p>=c?(((p-c)/p)*100).toFixed(1)+"%":p>0?(((p-c)/p)*100).toFixed(1)+"%":"—"};$("#calc-cost").addEventListener("input",margin);$("#calc-price").addEventListener("input",margin);margin();
let timerSeconds=1500,timerInterval=null;function paintTimer(){$("#timer-display").textContent=String(Math.floor(timerSeconds/60)).padStart(2,"0")+":"+String(timerSeconds%60).padStart(2,"0")}$("#timer-start").addEventListener("click",()=>{if(timerInterval){clearInterval(timerInterval);timerInterval=null;$("#timer-start").textContent="RESUME";return}$("#timer-start").textContent="PAUSE";timerInterval=setInterval(()=>{timerSeconds--;paintTimer();if(timerSeconds<=0){clearInterval(timerInterval);timerInterval=null;$("#timer-start").textContent="START";toast("Focus sprint complete")}},1000)});$("#timer-reset").addEventListener("click",()=>{clearInterval(timerInterval);timerInterval=null;timerSeconds=1500;paintTimer();$("#timer-start").textContent="START"});paintTimer();
const destinations=[["Overview","overview"],["Business HQ","business"],["App Studio","studio"],["Projects","projects"],["Social HQ","social"],["Launchpad","launch"],["Security","security"],["Toolbox","toolkit"],["Settings","settings"]];
function showCommands(query=""){const el=$("#command-results");el.innerHTML="";destinations.filter(([n])=>n.toLowerCase().includes(query.toLowerCase())).forEach(([n,v])=>{const row=document.createElement("div");row.className="command-result";row.innerHTML=`<span>${n}</span><small>OPEN DESTINATION ↗</small>`;row.addEventListener("click",()=>{navigate(v);closeCommands()});el.append(row)})}
function openCommands(){$("#command-overlay").classList.add("open");$("#command-overlay").setAttribute("aria-hidden","false");$("#command-input").value="";showCommands();setTimeout(()=>$("#command-input").focus(),30)}function closeCommands(){$("#command-overlay").classList.remove("open");$("#command-overlay").setAttribute("aria-hidden","true")}
$("#search-open").addEventListener("click",openCommands);$("#command-input").addEventListener("input",e=>showCommands(e.target.value));$("#command-overlay").addEventListener("click",e=>{if(e.target===$("#command-overlay"))closeCommands()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCommands()}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="e"){e.preventDefault();exportWorkspace()}if(e.key==="Escape")closeCommands()});

// Immersive scene selection and tactile micro-interactions
const sceneKey="nova-environment-v1",hapticKey="nova-haptics-v1";
function setScene(scene){if(scene==="none")delete document.body.dataset.scene;else document.body.dataset.scene=scene;localStorage.setItem(sceneKey,scene);$$(".scene-card").forEach(b=>b.classList.toggle("selected",b.dataset.scene===scene));pulse();}
const savedScene=localStorage.getItem(sceneKey)||"none";if(savedScene!=="none")document.body.dataset.scene=savedScene;
$$(".scene-card").forEach(b=>{b.classList.toggle("selected",b.dataset.scene===savedScene);b.addEventListener("click",()=>setScene(b.dataset.scene))});
const hapticToggle=$("#haptic-toggle");hapticToggle.checked=localStorage.getItem(hapticKey)!=="off";
hapticToggle.addEventListener("change",()=>{localStorage.setItem(hapticKey,hapticToggle.checked?"on":"off");pulse();toast(hapticToggle.checked?"Haptic feedback enabled":"Haptic feedback disabled")});
function pulse(pattern=18){if(hapticToggle&&!hapticToggle.checked)return;try{if(typeof navigator.vibrate==="function")navigator.vibrate(pattern)}catch{}document.querySelector(".app-shell")?.classList.add("haptic-pulse");setTimeout(()=>document.querySelector(".app-shell")?.classList.remove("haptic-pulse"),190)}
// Trigger from the physical gesture itself. iOS Safari currently blocks the Web Vibration API;
// supported Android browsers/devices vibrate, while all devices get the visual tactile cue.
document.addEventListener("pointerdown",e=>{if(e.target.closest("button,.switch,.scene-card,[role=button]"))pulse(18)},{passive:true});
document.addEventListener("change",e=>{if(e.target.matches("input[type=checkbox],input[type=radio],select"))pulse([12,22])},{passive:true});
// Social content ideas are stored locally until a secure publishing integration is configured.
const socialKey="nova-social-planner-v1";let socialItems=[];try{socialItems=JSON.parse(localStorage.getItem(socialKey)||"[]")}catch{socialItems=[]}
function renderSocial(){const el=$("#social-list");if(!el)return;el.innerHTML="";if(!socialItems.length){el.innerHTML='<p class="empty-copy">Your campaign ideas will appear here.</p>';return}socialItems.forEach((item,i)=>{const row=document.createElement("div");row.className="task-row";const txt=document.createElement("span");txt.textContent=item;const del=document.createElement("button");del.className="task-delete";del.type="button";del.textContent="×";del.addEventListener("click",()=>{socialItems.splice(i,1);localStorage.setItem(socialKey,JSON.stringify(socialItems));renderSocial()});row.append(txt,del);el.append(row)})}
$("#social-form")?.addEventListener("submit",e=>{e.preventDefault();const input=$("#social-input"),v=input.value.trim();if(!v)return;socialItems.unshift(v);localStorage.setItem(socialKey,JSON.stringify(socialItems));input.value="";renderSocial();toast("Campaign idea saved locally")});renderSocial();

$("#today-date").textContent=new Intl.DateTimeFormat("en-CA",{weekday:"short",day:"2-digit",month:"short"}).format(new Date()).toUpperCase().replace(","," /");
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
renderTasks();renderTasks("#business-task-list");renderProjects();updateMetrics();showCommands();
