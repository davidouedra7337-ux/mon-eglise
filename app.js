const $ = s => document.querySelector(s);
const state = JSON.parse(localStorage.getItem("monEgliseDemo") || '{"church":"Mon Église","leader":"","location":"","color":"#174f91","members":[],"structures":[],"activities":[],"announcements":[]}');
const pages = {dashboard:"Tableau de bord",members:"Membres",structures:"Structures & comités",activities:"Activités & programmes",announcements:"Annonces & infos",settings:"Paramètres de l'église"};
function save(){localStorage.setItem("monEgliseDemo",JSON.stringify(state));render();}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function go(page){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id==="page-"+page));document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.page===page));$("#pageTitle").textContent=pages[page];$(".sidebar").classList.remove("open");if(page==="settings")fillSettings();}
$("#nav").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)go(b.dataset.page)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});
$("#menuBtn").onclick=()=>$(".sidebar").classList.toggle("open");
$("#profileBtn").onclick=()=>go("settings");
function card(title,meta,desc){return `<article class="item-card"><div class="meta">${escapeHtml(meta||"")}</div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(desc||"")}</p></article>`}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 document.documentElement.style.setProperty("--primary",state.color||"#174f91");
 $("#sideChurch").textContent=state.church;$("#churchLabel").textContent=state.church;$("#welcomeChurch").textContent=state.church;
 $("#memberCount").textContent=state.members.length;$("#activityCount").textContent=state.activities.length;$("#announcementCount").textContent=state.announcements.length;
 const q=($("#memberSearch")?.value||"").toLowerCase();
 $("#membersRows").innerHTML=state.members.filter(m=>(m.name+" "+m.phone+" "+m.area+" "+m.group).toLowerCase().includes(q)).map(m=>`<tr><td>${escapeHtml(m.name)}</td><td>${escapeHtml(m.phone)}</td><td>${escapeHtml(m.area)}</td><td>${escapeHtml(m.group)}</td></tr>`).join("");
 $("#membersEmpty").style.display=state.members.length?"none":"block";
 $("#structuresGrid").innerHTML=state.structures.map(x=>card(x.name,"STRUCTURE",x.desc)).join("");$("#structuresEmpty").style.display=state.structures.length?"none":"block";
 $("#activitiesGrid").innerHTML=state.activities.map(x=>card(x.name,x.date,x.desc)).join("");$("#activitiesEmpty").style.display=state.activities.length?"none":"block";
 $("#announcementsGrid").innerHTML=state.announcements.map(x=>card(x.title,x.date,x.body)).join("");$("#announcementsEmpty").style.display=state.announcements.length?"none":"block";
}
$("#memberSearch").addEventListener("input",render);
function openDialog(title,fields,onSave){
 $("#dialogTitle").textContent=title;const wrap=$("#dialogFields");wrap.innerHTML="";
 fields.forEach(f=>{const lab=document.createElement("label");lab.textContent=f.label;const el=document.createElement(f.type==="select"?"select":"input");if(f.type==="select"){f.options.forEach(o=>{const op=document.createElement("option");op.value=o;op.textContent=o;el.append(op);});}else{el.type=f.type||"text";el.placeholder=f.placeholder||"";}el.required=!!f.required;el.name=f.name;lab.append(el);wrap.append(lab);});
 const form=$("#itemForm");form.onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());onSave(data);$("#itemDialog").close();toast("Enregistré dans cette démonstration.");};
 $("#itemDialog").showModal();
}
$("#addMemberBtn").onclick=()=>openDialog("Ajouter un membre",[{label:"Nom et prénom",name:"name",required:true},{label:"Téléphone",name:"phone"},{label:"Quartier",name:"area"},{label:"Groupe / comité",name:"group"}],d=>{state.members.push(d);save();});
$("#addStructureBtn").onclick=()=>openDialog("Ajouter une structure",[{label:"Nom de la structure",name:"name",required:true},{label:"Responsabilités / description",name:"desc"}],d=>{state.structures.push(d);save();});
$("#addActivityBtn").onclick=()=>openDialog("Ajouter un programme",[{label:"Nom du programme",name:"name",required:true},{label:"Date",name:"date",type:"date"},{label:"Description / lieu",name:"desc"}],d=>{state.activities.push(d);save();});
$("#addAnnouncementBtn").onclick=()=>openDialog("Nouvelle annonce",[{label:"Titre",name:"title",required:true},{label:"Date",name:"date",type:"date"},{label:"Message",name:"body",required:true}],d=>{state.announcements.push(d);save();});
function fillSettings(){$("#churchNameInput").value=state.church;$("#leaderInput").value=state.leader;$("#locationInput").value=state.location;$("#colorInput").value=state.color;}
$("#settingsForm").onsubmit=e=>{e.preventDefault();state.church=$("#churchNameInput").value.trim()||"Mon Église";state.leader=$("#leaderInput").value;state.location=$("#locationInput").value;state.color=$("#colorInput").value;save();toast("Paramètres de l'église enregistrés.");};
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();