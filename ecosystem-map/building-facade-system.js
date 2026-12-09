(() => {
const api=window.ReignsoundBuildingSystem;if(!api||!window.openReignsoundBuildingEditor)return;
const $=s=>document.querySelector(s);
const style=document.createElement("style");
style.textContent='.be-block{--facade:#303030}.be-top{overflow:hidden;background:linear-gradient(145deg,var(--facade,#3b3b3b),#292929)!important}.be-front{position:relative;background-color:var(--facade,#3b3b3b)!important;background-image:repeating-linear-gradient(90deg,transparent 0,transparent 13px,#a0a0a044 14px,#a0a0a044 17px,transparent 18px),repeating-linear-gradient(to bottom,transparent 0,transparent calc(100% / var(--floors,4) - 1px),#777 calc(100% / var(--floors,4)),transparent calc(100% / var(--floors,4) + 1px))!important}.be-side{background:repeating-linear-gradient(90deg,transparent 0,transparent 13px,#7775 14px,#7775 17px,transparent 18px),repeating-linear-gradient(to bottom,transparent 0,transparent calc(100% / var(--floors,4) - 1px),#555 calc(100% / var(--floors,4)),transparent calc(100% / var(--floors,4) + 1px)),linear-gradient(90deg,#202020,#111)!important}.be-front:after{content:"";position:absolute;bottom:0;left:var(--door-left,45%);width:10%;height:70%;background:#101010;border:1px solid #7778;box-sizing:border-box}.be-front.no-entrance:after{display:none}.be-front .be-logo{position:absolute;z-index:3;left:20%;top:8%;width:60%;height:28%;object-fit:contain;filter:grayscale(1) brightness(0) invert(1)}.be-facade-controls{border-top:1px solid #292929;padding:14px 0}.be-facade-controls h3{font:9px "IBM Plex Mono",monospace;color:#888;letter-spacing:.12em;margin:0 0 12px}.be-facade-controls .be-field{margin-bottom:10px}.be-facade-controls input,.be-facade-controls select{width:100%;background:#171717;border:1px solid #3a3a3a;color:#eee;padding:9px;border-radius:3px;font:11px "IBM Plex Mono",monospace}.be-facade-controls label{font:9px "IBM Plex Mono",monospace;color:#777;text-transform:uppercase}.be-window-grid{position:absolute;inset:0;pointer-events:none;z-index:1;clip-path:var(--shape)}';
document.head.append(style);
const modal=$("#building-editor");if(!modal)return;
const panel=document.createElement("section");panel.className="be-facade-controls";
panel.innerHTML='<h3>FACADE & ARCHITECTURAL DETAILS</h3><div class="be-grid"><div class="be-field"><label>Facade finish</label><select id="be-facade"><option value="concrete">Concrete</option><option value="glass">Glass</option><option value="metal">Metal</option><option value="stone">Stone</option><option value="brick">Brick</option></select></div><div class="be-field"><label>Window pattern</label><select id="be-windows"><option value="regular">Regular grid</option><option value="ribbon">Ribbon</option><option value="sparse">Sparse</option><option value="none">No windows</option></select></div><div class="be-field"><label>Entrance</label><select id="be-entrance"><option value="center">Centered</option><option value="left">Left</option><option value="right">Right</option><option value="none">No entrance shown</option></select></div><div class="be-field"><label>Facade floors</label><input id="be-facade-floors" type="number" min="1" max="40"></div><div class="be-field full"><label>Official logo asset URL</label><input id="be-logo-url" type="url" placeholder="https://…/official-logo.svg"></div></div><p style="font:9px/1.5 IBM Plex Mono,monospace;color:#666;margin:8px 0 0">Use an official, verified asset URL. This preview does not upload or host assets.</p>';
const groups=modal.querySelectorAll(".be-group");groups[groups.length-1]?.after(panel);
let active=null;
const shapes={concrete:"#3b3b3b",glass:"#242a2c",metal:"#333638",stone:"#45413c",brick:"#403633"};
function decorate(g){
 const top=$("#be-top"),block=$("#be-block"),front=block.querySelector(".be-front");if(!top||!block||!front)return;
 block.style.setProperty("--facade",shapes[g.facade]||shapes.concrete);block.style.setProperty("--floors",g.facadeFloors||g.floors||4);
 const side=block.querySelector(".be-side");
 front.classList.toggle("no-entrance",g.entrance==="none");
 front.style.setProperty("--door-left",g.entrance==="left"?"12%":g.entrance==="right"?"78%":"45%");
 const windowBg=g.windows==="none"?"none":g.windows==="sparse"?"repeating-linear-gradient(90deg,transparent 0,transparent 26px,#aaa4 27px,#aaa4 30px,transparent 31px)":"repeating-linear-gradient(90deg,transparent 0,transparent 13px,#a0a0a044 14px,#a0a0a044 17px,transparent 18px)";
 front.style.backgroundImage=windowBg+",repeating-linear-gradient(to bottom,transparent 0,transparent calc(100% / var(--floors,4) - 1px),#777 calc(100% / var(--floors,4)),transparent calc(100% / var(--floors,4) + 1px))";
 if(side)side.style.opacity=g.windows==="none"?"0":g.windows==="sparse"?".35":"1";
 let logo=front.querySelector(".be-logo");
 if(g.logoUrl){if(!logo){logo=document.createElement("img");logo.className="be-logo";front.append(logo)}logo.src=g.logoUrl;logo.alt="Building logo"}else logo?.remove();
}
const oldOpen=window.openReignsoundBuildingEditor;
window.openReignsoundBuildingEditor=function(id){active=id;oldOpen(id);const g=api.records.get(id);if(!g)return;g.facade=g.facade||"concrete";g.windows=g.windows||"regular";g.entrance=g.entrance||"center";g.facadeFloors=g.facadeFloors||g.floors||4;g.logoUrl=g.logoUrl||"";
 $("#be-facade").value=g.facade;$("#be-windows").value=g.windows;$("#be-entrance").value=g.entrance;$("#be-facade-floors").value=g.facadeFloors;$("#be-logo-url").value=g.logoUrl;decorate(g);
};
["facade","windows","entrance","facade-floors","logo-url"].forEach(k=>$("#be-"+k)?.addEventListener("input",()=>{const g=api.records.get(active);if(!g)return;g[k==="facade-floors"?"facadeFloors":k==="logo-url"?"logoUrl":k]=k==="facade-floors"?Number($("#be-"+k).value):$("#be-"+k).value;decorate(g)}));
})();