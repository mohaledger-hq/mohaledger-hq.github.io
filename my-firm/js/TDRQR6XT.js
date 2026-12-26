import{a as N,b as d,c as P,d as r,f as S,h as b,i as e,j as _,k as G,m as E}from"./J7PXM6Z2.js";var L=G("DeskDeadlinesDark"),j=class extends _{constructor(a){super(a),this.state={f:"all",done:{},showDone:!1}}renderVals(){let a=this.__rvP();return a.phShell=this.props.phone==="yes"?"shell solo":"shell",a}__rvP(){let a="DeskDeadlinesDark.dc.html",t="DeskDeadlines.dc.html",f=!1;try{f=window.top===window&&/DeskDeadlinesDark.dc.html$/.test(L.pathname)}catch{}if(f&&!this.__lookChecked){this.__lookChecked=!0;let l=null;try{l=localStorage.getItem("deskLook")}catch{}if(l=l||"dark",l==="dark"&&!1||l==="light")try{L.replace(t+L.search)}catch{}}let v=this.__rv()||{};return v.saveLook=()=>{try{localStorage.setItem("deskLook","light")}catch{}},v}__rv(){let a=this.state,t=this.props.live,i=t?t.cl:{river:["Riverline Trucking","#2563EB","truck"],blue:["Bluewave Logistics","#0E7490","truck"],sun:["Sunrise Child Care","#0F766E","cc"],nomad:["Nomad Kitchen","#334155","other"],cedar:["Cedar Cleaning Co.","#4D7C0F","other"],all:["All 6 clients","#64748B","truck cc other"],emp:["3 clients","#64748B","cc other"],firm:["Your firm","#B45309","firm"]},f=t?t.rows:[["s1",2026,12,28,"sun","CCAP Bill for Dec 14\u201327","Owner submits","Ready","remind"],["f1",2026,12,31,"firm","PTIN Renewal for 2027","You \xB7 $18.75 on the IRS site","Not Started",""],["s2",2026,12,31,"sun","Spend the Rest of Great Start","$1,240 of $18,600 left","In Progress","DeskChildCare"],["r1",2026,12,31,"river","UCR Registration for 2027","Owner files \xB7 3 trucks","Waiting on Owner","remind"],["b2",2026,12,31,"blue","UCR Registration for 2027","Owner files \xB7 4 trucks","Waiting on Owner","remind"],["b1",2027,1,1,"blue","Truck Insurance Renews","$1,020 a month \xB7 up 6%","Ready",""],["s3",2027,1,11,"sun","CCAP Bill for Dec 28\u2013Jan 10","Owner submits","Not Started",""],["s4",2027,1,15,"sun","Great Start Use of Funds Report","Owner submits","Ready","remind"],["a1",2027,1,15,"all","Q4 Estimated Tax Payments","Each owner pays","Ready",""],["n1",2027,1,20,"nomad","December Sales Tax Return","Owner files","Not Started",""],["c1",2027,2,1,"cedar","1099s for 2 Helpers","Owner files \xB7 both W-9s on file","Ready",""],["r2",2027,2,1,"river","1099s for 4 People","Owner files \xB7 1 W-9 still missing","Waiting on Owner","remind"],["r3",2027,2,1,"river","Q4 IFTA Fuel Tax","Owner files","Not Started",""],["b3",2027,2,1,"blue","Q4 IFTA Fuel Tax","Owner files","Not Started",""],["w1",2027,2,1,"emp","W-2s to Employees","Gusto files them","Not Started",""],["a2",2027,2,15,"all","Tax Package to Each Preparer","You \xB7 3 of 6 started","In Progress","DeskFile"]],v=t?t.done:[[2026,12,21,"nomad","November Sales Tax Return","Owner filed"],[2026,12,14,"sun","CCAP Bill for Nov 30\u2013Dec 13","Owner submitted"],[2026,12,11,"river","Truck 2 Registration","Owner paid"]],l=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],k=["January","February","March","April","May","June","July","August","September","October","November","December"],O=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],w=new Date,W=new Date(2026,11,23),B=new Date(2026,11,31),h=t?new Date(t.today[0],t.today[1]-1,t.today[2]):w<W?W:w>B?B:new Date(w.getFullYear(),w.getMonth(),w.getDate()),c=n=>new Date(n[1],n[2]-1,n[3]),x=n=>Math.round((n-h)/864e5),A=this.props.phone==="yes",Y=n=>n==="Waiting on Owner"?"pill am":n==="Ready"||n==="Done"?"pill bl":"pill gy",M=n=>this.setState(n),R=(n,s)=>t?t.mark(n[9],s,M):this.setState({done:Object.assign({},a.done,{[n[0]]:s}),toast:s?"Marked done.":"Back on the list."}),U=n=>t?t.remind(n[9],M):this.setState({toast:"Reminder goes out at 8 AM tomorrow."}),y=(n,s)=>i[n][0]+(s?" \xB7 "+s:""),C=n=>!!a.done[n[0]],T=f.filter(n=>(t||x(c(n))>=0)&&!C(n)),F=n=>a.f==="all"||i[n][2].split(" ").includes(a.f),I=T.filter(n=>F(n[4])&&(a.day==null||x(c(n))===a.day)),J=n=>({day:String(n[3]),mon:l[n[2]-1],what:n[5],sub:y(n[4],n[6]),state:n[7],cls:Y(n[7]),hasBtn:!!n[8],btn:n[8]==="remind"?"Remind":"Open",act:()=>{n[8]==="remind"?U(n):L.href=n[8]+(DARK?"Dark":"")+".dc.html"},doneL:n[5]+", "+i[n[4]][0]+": mark done",finish:()=>R(n,!0)}),H=new Date(h.getFullYear(),h.getMonth(),h.getDate()+13),K=[["Past Due","",n=>x(c(n))<0],["Next 14 Days","",n=>x(c(n))>=0&&x(c(n))<14]].concat(Array.from({length:12},(n,s)=>{let g=new Date(H.getFullYear(),H.getMonth()+s,1);return[(s?"":"Later in ")+k[g.getMonth()],"",m=>x(c(m))>=14&&m[1]===g.getFullYear()&&m[2]===g.getMonth()+1]})),z=T,p=z[0],D=p?x(c(p)):0,$=[["all","All"],["truck","Trucking"],["cc","Daycare"],["other","Other"],["firm","Your Firm"]];return{hasToast:!!a.toast,toastMsg:a.toast||"",closeToast:()=>this.setState({toast:null}),nextWhat:p?p[5]:"Nothing Due",nextWho:p?y(p[4],p[6]):"Every deadline is done",nextWhen:D<0?"Past Due \xB7 "+l[p[2]-1]+" "+p[3]:!p||D===0?"Today":D===1?"Tomorrow":O[c(p).getDay()]+", "+l[p[2]-1]+" "+p[3]+" \xB7 in "+D+" days",n14:String(z.filter(n=>x(c(n))<14).length),nWait:String(z.filter(n=>n[7]==="Waiting on Owner").length),days:Array.from({length:14},(n,s)=>{let g=new Date(h.getFullYear(),h.getMonth(),h.getDate()+s),m=z.filter(Q=>x(c(Q))===s),u=m.length;return{w:O[g.getDay()].slice(0,A?1:3),n:String(g.getDate()),dw:u?6*u+"px":"6px",cls:"f-day"+(u?" has":""),on:a.day===s?"true":"false",l:k[g.getMonth()]+" "+g.getDate()+": "+(u?u+" due":"nothing due"),go:()=>u&&this.setState({day:a.day===s?null:s})}}),filters:$.map(([n,s])=>({k:s,sel:a.f===n?"true":"false",go:()=>this.setState({f:n,day:null})})),groups:K.map(([n,s,g])=>{let m=I.filter(g);return{k:n,sub:m.length+(m.length===1?" thing":" things"),rows:m.map(J)}}).filter(n=>n.rows.length),none:!I.length,showDone:a.showDone,toggleDone:()=>this.setState({showDone:!a.showDone}),doneLabel:a.showDone?"Hide Done":"Show Done ("+(v.length+f.filter(C).length)+")",done:f.filter(n=>C(n)&&F(n[4])).map(n=>({day:String(n[3]),mon:l[n[2]-1],what:n[5],sub:y(n[4],"You marked it done"),canUndo:!0,undoL:n[5]+", "+i[n[4]][0]+": put back",undo:()=>R(n,!1)})).concat(v.filter(n=>F(n[3])).map(n=>({day:String(n[2]),mon:l[n[1]-1],what:n[4],sub:y(n[3],n[5]),canUndo:!!n[6],undoL:n[4]+", "+i[n[3]][0]+": put back",undo:()=>n[6]&&t.mark(n[6],!1,M)})))}}},V=N.dark+N.frame+N.firm+`

body{margin:0;background:var(--bg)}
a{color:var(--brand)}a:hover{color:var(--brand2)}
*{box-sizing:border-box}
.shell{display:grid;grid-template-columns:248px minmax(0,1fr);min-height:100vh;background:var(--bg);font-family:Geist,system-ui,sans-serif;color:var(--ink);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
.shell.solo{grid-template-columns:minmax(0,1fr)}

.brand{display:flex;align-items:center;gap:11px;padding:2px 8px 16px;color:var(--sideInk);text-decoration:none}
.mark{flex:none;width:34px;height:34px;border-radius:10px;background:linear-gradient(140deg,#4C8DF0 0%,#1F5FAD 60%,#16407A 100%);display:grid;place-items:center;font-weight:600;font-size:13px;letter-spacing:.02em;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 6px 14px -6px rgba(31,95,173,.8)}
.brand b{display:block;font-size:14px;font-weight:600;letter-spacing:-.01em}.brand small{display:block;font-size:12px;color:var(--sideMuted);margin-top:1px}
.find{display:flex;align-items:center;gap:8px;height:36px;margin:0 2px 10px;padding:0 10px;border-radius:9px;background:rgba(255,255,255,.05);border:1px solid var(--sideLine);color:var(--sideMuted);font:500 13px Geist,system-ui,sans-serif;cursor:pointer;text-align:left}
.find .ft{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kbd{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:5px;border:1px solid currentColor;font:600 11px Geist,system-ui,sans-serif;opacity:.7}





.cnt{margin-left:auto;min-width:22px;height:20px;padding:0 7px;border-radius:999px;background:rgba(255,255,255,.1);color:var(--sideInk);font-size:12px;font-weight:600;display:inline-grid;place-items:center}
.cnt.warm{background:#F79009;color:#241400}.cnt.red{background:#F04438;color:#fff}
.look{display:flex;align-items:center;gap:10px;min-height:36px;padding:0 10px;border-radius:9px;color:var(--sideInk)!important;text-decoration:none;font-size:13px;font-weight:500;opacity:.85;border:1px solid var(--sideLine)}.look:hover{background:var(--sideHover);opacity:1}.look span{margin-left:auto;font-size:11.5px;color:var(--sideMuted)}
.sidefoot{margin-top:auto;display:grid;gap:8px;padding-top:12px}
.stat{display:grid;gap:5px;padding:12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid var(--sideLine);color:var(--sideMuted)!important;text-decoration:none;font-size:12px;line-height:1.45}
.stat:hover{background:rgba(255,255,255,.07)}
.stat b{display:flex;align-items:center;gap:8px;color:var(--sideInk);font-size:13px;font-weight:600}
.dot{flex:none;display:inline-block;width:8px;height:8px;border-radius:50%}
.dot.g{background:#17B26A;box-shadow:0 0 0 3px rgba(23,178,106,.18)}.dot.a{background:#F79009;box-shadow:0 0 0 3px rgba(247,144,9,.18)}.dot.r{background:#F04438;box-shadow:0 0 0 3px rgba(240,68,56,.18)}
.me{display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;color:var(--sideInk)!important;text-decoration:none}
.me:hover,.me[aria-current=page]{background:var(--sideHover)}.me[aria-current=page]{box-shadow:inset 2px 0 0 var(--brand)}
.av{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:600;color:#fff}
.me .av{background:#2A3550;color:#CFE0FA}
.me b{display:block;font-size:13px;font-weight:600}.me small{display:block;font-size:12px;color:var(--sideMuted)}
.main{min-width:0}
.page{padding:28px 36px 48px;display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-content:start;max-width:1280px}
.top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 20px}
.eyebrow{font-size:13px;font-weight:500;color:var(--muted)}
.title{margin:2px 0 0;font-size:28px;font-weight:600;letter-spacing:-.022em;color:var(--ink)}
.sub{font-size:14px;color:var(--muted)}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow)}
.ph{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line2)}
.ph h2,.h2{margin:0;font-size:15px;font-weight:650;letter-spacing:-.005em;color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font:600 14px Geist,system-ui,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap;box-shadow:var(--shadow)}
.btn:hover{background:var(--panel2);border-color:#CDD2DA}
.btn.pri{background:var(--brand);border-color:var(--brand);color:var(--onBrand)}.btn.pri:hover{background:var(--brand2)}
.btn.red{background:#B42318;border-color:#B42318;color:#fff}
.btn.ghost{border-color:transparent;background:transparent;box-shadow:none;color:var(--brand)}
.btn.sm{min-height:34px;padding:0 12px;font-size:13px;border-radius:9px}
.btn .kbd{opacity:.65}
.pill{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 9px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
.pill.am{background:var(--amberSoft);color:var(--amber);box-shadow:inset 0 0 0 1px var(--amberLine)}
.pill.gr{background:var(--greenSoft);color:var(--green);box-shadow:inset 0 0 0 1px var(--greenLine)}
.pill.rd{background:var(--redSoft);color:var(--red);box-shadow:inset 0 0 0 1px var(--redLine)}
.pill.bl{background:var(--brandSoft);color:var(--brandInk);box-shadow:inset 0 0 0 1px var(--brandLine)}
.pill.gy{background:var(--panel2);color:var(--muted);box-shadow:inset 0 0 0 1px var(--line)}
.muted{color:var(--muted)}.faint{color:var(--faint)}
.row{display:flex;align-items:center;gap:12px}
.toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:50;width:min(460px,calc(100% - 32px));display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px;border-radius:14px;background:#101828;color:#fff;font-size:14px;line-height:1.4;box-shadow:var(--shadowLg)}
.toast button{flex:none;min-height:34px;padding:0 12px;border:0;border-radius:9px;background:rgba(255,255,255,.14);color:#fff;font:600 13px Geist,system-ui,sans-serif;cursor:pointer}
@media (max-width:900px){.shell{grid-template-columns:minmax(0,1fr)}.page{padding:20px 16px 40px}}

.seg{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--line2);justify-self:start}
.seg button{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px;border:0;border-radius:9px;background:transparent;font:600 13.5px Geist,system-ui,sans-serif;color:var(--muted);cursor:pointer}
.seg button[aria-selected=true]{background:var(--panel);color:var(--ink);box-shadow:var(--shadow)}
.seg .n{min-width:20px;height:19px;padding:0 6px;border-radius:999px;display:inline-grid;place-items:center;background:var(--amberSoft);color:var(--amber);font-size:11.5px;font-weight:600}
.sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.sc{display:grid;gap:4px;padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--panel);box-shadow:var(--shadow)}
.sc span{font-size:12.5px;font-weight:600;color:var(--muted)}.sc b{font-size:22px;font-weight:600;letter-spacing:-.02em}
.mrow{border-bottom:1px solid var(--line2)}.mrow:last-child{border-bottom:0}
.mbtn{display:flex;align-items:center;gap:14px;width:100%;padding:14px 20px;border:0;background:transparent;font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.mbtn:hover{background:var(--panel2)}
.cav{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:600}
.mbtn b{display:block;font-size:14.5px;font-weight:650}.mbtn small{display:block;font-size:12.5px;color:var(--muted);margin-top:1px}
.chev{flex:none;width:28px;text-align:center;color:var(--faint);font-size:16px}
.stmts{display:grid;margin:0 20px 14px 70px;border:1px solid var(--line2);border-radius:12px;overflow:hidden}
.stm{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid var(--line2);font-size:13px;background:var(--panel2)}
.stm:last-child{border-bottom:0}.stm b{display:block;font-size:13.5px;font-weight:600}.stm small{display:block;color:var(--muted);font-size:12px}
.dup{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding:16px 20px;border-bottom:1px solid var(--line2)}
.dup:last-child{border-bottom:0}
.paper{width:96px;display:grid;gap:3px;padding:9px;border-radius:6px;background:#FBFAF6;border:1px solid #DCD8CC;font-family:ui-monospace,Menlo,monospace;font-size:9px;line-height:1.3;color:#3F4552;box-shadow:0 2px 6px rgba(0,0,0,.08)}
.tools{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.tool{display:grid;gap:4px;padding:16px 18px;border-radius:14px;border:1px solid var(--line);background:var(--panel);box-shadow:var(--shadow);font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.tool:hover{border-color:var(--brandLine);box-shadow:var(--shadow),var(--focus)}
.tool b{font-size:14.5px}.tool small{font-size:12.5px;color:var(--muted)}
.hrow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 20px;border-bottom:1px solid var(--line2)}
.hrow:last-child{border-bottom:0}.hrow b{display:block;font-size:14px;font-weight:600}.hrow small{display:block;font-size:12.5px;color:var(--muted)}
.foot{margin:0;font-size:13px;line-height:1.55;color:var(--muted);max-width:820px}

.solo .side{display:none}.solo .page{padding:4px 0 24px;max-width:none;gap:14px}.solo header.top{display:none}.solo .g2,.solo .hgrid,.solo .lib3,.solo .tools,.solo .legend,.solo .gl .goals,.solo .gl .g2,.solo .pl,.solo .cx,.solo .alias{grid-template-columns:minmax(0,1fr)}.solo .tiles,.solo .sum,.solo .gl .tot{grid-template-columns:repeat(2,minmax(0,1fr))}.solo .chart small{font-size:9px}.solo .statusbar{flex-wrap:wrap}.solo .stabs{flex-wrap:nowrap;overflow-x:auto}.solo .stab{flex:none;padding:0 12px;font-size:13px}

.dl{display:grid;grid-template-columns:52px minmax(0,1fr) auto 150px;align-items:center;gap:14px;padding:12px 20px;border-bottom:1px solid var(--line2)}
.dl:last-child{border-bottom:0}
.dd{display:grid;justify-items:center;gap:0;padding:6px 0;border-radius:10px;background:var(--panel2);border:1px solid var(--line2);line-height:1.1}
.dd small{font-size:10.5px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.dd b{font-size:18px;font-weight:600}
.dt{display:grid;gap:2px;min-width:0}.dt b{font-size:14.5px;font-weight:650}.dt small{font-size:12.5px;color:var(--muted)}.dt small.faint{color:var(--faint)}
.cdot{display:inline-block;width:8px;height:8px;border-radius:3px;margin-right:6px;vertical-align:0}
.da{display:flex;justify-content:flex-end}
.sc b span{font-size:inherit;font-weight:inherit;color:inherit}
.solo .seg{justify-self:stretch;overflow-x:auto;scrollbar-width:none}.solo .seg button{flex:none;padding:0 12px;white-space:nowrap}
.solo .dl{grid-template-columns:46px minmax(0,1fr);padding:12px 14px}.solo .dl>.pill{grid-column:2;justify-self:start}.solo .da{grid-column:2;justify-content:flex-start}.solo .da:empty{display:none}
.find,.stat{background:var(--sideHover)}.stat:hover{background:var(--sideOn)}
.cnt{background:var(--sideHover);box-shadow:inset 0 0 0 1px var(--sideLine)}





.me[aria-current=page]{box-shadow:none;background:var(--sideOn)}.me .av{background:var(--sideOn);color:var(--brand)}
.mark{background:var(--sideOn);color:var(--brand);box-shadow:none;border-radius:17px}
.panel{border-radius:18px}.kpi,.t{border-radius:16px}
.btn:hover{border-color:var(--brandLine)}
.kpi[aria-selected=true]{background:var(--glow);border-color:var(--glowLine);box-shadow:none}.kpi[aria-selected=true] .kl,.kpi[aria-selected=true] .ks,.kpi[aria-selected=true] .kchev{color:var(--glowSub)}.kpi:hover{border-color:var(--brandLine)}
.kbar span,.fprog span{background:var(--brand)}
.nav:focus-visible,.btn:focus-visible,button:focus-visible,.me:focus-visible{outline:2px solid var(--brand);outline-offset:1px}

.shell{font-size:15px}.title{font-weight:600;letter-spacing:-.035em;font-size:30px}.brand b,.me b{font-weight:600}
.nav[aria-current=page]{font-weight:600}.eyebrow{color:var(--brand);font-weight:500}
.cnt{background:var(--need);box-shadow:none;color:#1C1204;font-weight:600}.nav .dot{box-shadow:none}
.btn,.pill{font-weight:600}.panel,.seg{box-shadow:none}
.f-hero{border:1px solid var(--glowLine);border-radius:18px;background:var(--glow);padding:24px 26px;min-width:0}
.f-card{border:1px solid var(--line);border-radius:16px;background:var(--wash),var(--panel);min-width:0}
.f-l{font-size:15px;font-weight:500;color:var(--glowSub)}
.f-big{font-size:50px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:var(--ink)}
.f-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:stretch}
.pzx{}.f-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.f-bar{display:flex;gap:2px;height:12px}.f-bar i{display:block;height:100%;border-radius:3px;min-width:0}.f-bar.s{height:7px}
.f-row{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:50px;padding:0;border:0;border-top:1px solid var(--glowLine);background:transparent;font:500 15px Geist,system-ui,sans-serif;color:var(--glowSub);text-align:left}
button.f-row{cursor:pointer}.f-row>span:last-child{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:600}
.f-sw{display:inline-block;flex:none;width:10px;height:10px;border-radius:3px}
.f-in{display:grid;padding:0 0 10px}.f-in>span{display:flex;justify-content:space-between;gap:12px;padding:6px 0 6px 19px;font-size:14px;color:var(--glowSub)}.f-in b{font-weight:500;color:var(--ink)}
.f-tile{display:grid;gap:5px;padding:18px 20px;font-family:inherit;color:var(--ink);text-align:left;text-decoration:none}
button.f-tile,a.f-tile{cursor:pointer}button.f-tile:hover,a.f-tile:hover,button.f-c:hover{border-color:var(--brandLine)}
.f-tile .k{display:flex;justify-content:space-between;gap:8px;font-size:14px;color:var(--muted)}.f-tile b{font-size:26px;font-weight:600;letter-spacing:-.03em}.f-tile small{font-size:14px;color:var(--muted)}
.f-h{margin:0;font-size:19px;font-weight:600;letter-spacing:-.02em;color:var(--ink)}
.f-hd{display:flex;align-items:center;justify-content:space-between;gap:12px}
.f-link{min-height:40px;padding:0;border:0;background:transparent;font:600 14px Geist,system-ui,sans-serif;color:var(--brand);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
.f-c{display:grid;gap:12px;align-content:start;padding:18px;font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.f-who{display:flex;align-items:center;gap:12px;min-width:0}.f-who>span:last-child{min-width:0}.f-who b{display:block;font-size:15.5px;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.f-who small{display:block;margin-top:1px;font-size:13.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.f-av{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--brandSoft);color:var(--brandInk);font-size:13px;font-weight:600}
.f-track{position:relative;display:block;height:8px;border-radius:4px;background:var(--empty)}.f-track>i{display:block;height:100%;border-radius:4px;background:var(--pp)}.f-track>u{position:absolute;top:-4px;bottom:-4px;width:2px;border-radius:1px;background:var(--ink)}
.f-list{overflow:hidden;padding:0}.f-li{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:12px 20px;border:0;border-top:1px solid var(--line2);background:transparent;font-family:inherit;color:var(--ink);text-align:left}.f-list>.f-li:first-child,.f-list>div:first-child>.f-li{border-top:0}button.f-li{cursor:pointer}button.f-li:hover{background:var(--panel2)}
.f-li .g{flex:1;min-width:0}.f-li b{display:block;font-size:15.5px;font-weight:600}.f-li small{display:block;margin-top:2px;font-size:14px;line-height:1.4;color:var(--muted)}
.f-mini{font-size:14px;color:var(--muted)}.f-nums{display:flex;flex-wrap:wrap;gap:10px 34px}.f-nums>span{display:grid;gap:2px;font-size:14px;color:var(--glowSub)}.f-nums b{font-size:22px;font-weight:600;letter-spacing:-.02em;color:var(--ink)}
.f-days{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px}.f-day{display:grid;gap:3px;justify-items:center;padding:9px 0 8px;border:1px solid transparent;border-radius:12px;background:var(--dayBg);font-family:inherit;color:var(--glowSub);font-size:12px;cursor:default;min-width:0}.f-day b{font-size:17px;font-weight:600;color:var(--glowSub)}.f-day i{display:block;height:6px;min-width:6px;border-radius:3px;background:transparent}
.f-day.has{background:var(--dayOn);border-color:var(--glowLine);cursor:pointer}.f-day.has b{color:var(--ink)}.f-day.has i{background:var(--need)}.f-day.has.ok i{background:var(--pc)}.f-day[aria-pressed=true]{border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand)}
.f-det{border-top:1px solid var(--line2)}.f-det>summary{list-style:none;display:flex;align-items:center;gap:14px;min-height:62px;padding:10px 20px;cursor:pointer}.f-det>summary::-webkit-details-marker{display:none}.f-det>summary:hover{background:var(--panel2)}.f-det>summary b{display:block;font-size:15.5px;font-weight:600}.f-det>summary small{display:block;margin-top:2px;font-size:14px;color:var(--muted)}.f-det>summary::after{content:'Show';margin-left:auto;font-size:14px;font-weight:600;color:var(--brand)}.f-det[open]>summary::after{content:'Hide'}.f-list>.f-det:first-child{border-top:0}.f-det>.b{padding:4px 0 14px}.f-det .b>.ph{display:none}
.f-ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--brandSoft);color:var(--brand)}
.f-ok{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 22px;padding:6px 20px 14px}.f-ok>span{display:flex;align-items:center;gap:10px;min-height:44px;border-bottom:1px solid var(--line2);font-size:14px;font-weight:500}.f-ok small{margin-left:auto;font-size:13px;color:var(--muted);text-align:right}
.shell.solo{grid-template-columns:minmax(0,1fr);min-height:0;background:transparent}.solo .side{display:none}.solo .page{padding:4px 0 24px;max-width:none;gap:14px}.solo header.top{display:none}.solo .grid2{grid-template-columns:minmax(0,1fr)}.solo .crumb{justify-self:start}.solo header.top.keep .title{font-size:24px}
.mcard b span,.mstat b span{font-size:inherit;font-weight:inherit}.mcard b,.mstat b{font-weight:600;letter-spacing:-.035em}
.solo header.top.keep{display:flex}.cav,.tav,.iav{background:var(--brandSoft)!important;color:var(--brandInk)!important;font-weight:600!important}
.seg{display:flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:14px;background:var(--panel);justify-self:start}.seg button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;height:40px;padding:0 18px;border:0;border-radius:10px;background:transparent;font:500 15px Geist,system-ui,sans-serif;color:var(--muted);cursor:pointer}.seg button[aria-selected=true]{background:var(--sideOn);color:var(--navOn);font-weight:600;box-shadow:none}
.solo .f-2,.solo .f-3{grid-template-columns:minmax(0,1fr);gap:12px}.solo .f-ok{grid-template-columns:minmax(0,1fr)}.solo .f-hero{padding:20px 18px}.solo .f-big{font-size:42px}.solo .f-li{padding:12px 16px}.solo .f-li,.solo .f-det>summary{gap:12px}.solo .f-days{grid-template-columns:repeat(7,minmax(0,1fr))}
.solo .f-3.two{grid-template-columns:repeat(2,minmax(0,1fr))}.solo .f-3.two .f-tile{padding:14px}.solo .f-3.two .f-tile b{font-size:21px}
@media (max-width:900px){.f-2,.f-3{grid-template-columns:minmax(0,1fr);gap:12px}.f-ok{grid-template-columns:minmax(0,1fr)}.f-days{grid-template-columns:repeat(7,minmax(0,1fr))}.f-li{padding:12px 16px}}
.solo header.top.perhead{display:flex;justify-content:flex-start;margin:0}.solo .perhead>span:first-child:not([role]){display:none!important}.side::-webkit-scrollbar{display:none}
.pzc,.pzb{container-type:inline-size;min-width:0}
.pz2,.pzt,.pzh{display:grid;gap:16px;grid-template-columns:minmax(0,1fr);align-items:stretch}
@container (min-width:720px){.pz2{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}.pzh{grid-template-columns:repeat(2,minmax(0,1fr))}.pz3{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@container (min-width:1060px){.pz2{grid-template-columns:minmax(0,1fr) minmax(0,1.85fr)}}
.pzg{display:grid;gap:22px;grid-template-columns:minmax(0,1fr);align-items:center}
@container (min-width:520px){.pzg{grid-template-columns:auto minmax(0,1fr);gap:36px}}
.pz3{display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.pzbars{--bh:96px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px 0;padding-top:12px}
@container (min-width:640px){.pzbars{--bh:230px;grid-template-columns:repeat(12,minmax(0,1fr))}}
.pzbars button:hover>span:nth-child(2){filter:brightness(1.15)}
.pzl{display:grid;grid-template-columns:minmax(0,1fr);gap:14px 0;padding-top:4px}
@container (min-width:600px){.pzl{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pzt{gap:20px}.pzt>.b{padding-top:20px;border-top:1px solid var(--pzl)}
.pzn{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}.pzn>div+div{padding-top:16px;border-top:1px solid var(--pzl)}
@container (min-width:560px){.pzn{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}.pzn>div+div{padding:0 0 0 28px;border-top:0;border-left:1px solid var(--pzl)}}
@container (min-width:940px){.pzt{grid-template-columns:minmax(0,1fr) minmax(0,2.5fr);gap:28px}.pzt>.b{padding:0 0 0 28px;border-top:0;border-left:1px solid var(--pzl)}.pzn{grid-template-columns:minmax(0,1fr);gap:16px;align-content:start}.pzn>div+div{padding:18px 0 0;border-left:0;border-top:1px solid var(--pzl)}}
.pzp{display:grid}.pzp>span{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"k v" "s v";gap:2px 12px;align-items:center;padding:11px 0}.pzp>span+span{border-top:1px solid var(--pzl)}
@container (min-width:560px){.pzp{grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.pzp>span{grid-template-columns:minmax(0,1fr);grid-template-areas:"k" "v" "s";gap:4px;padding:0 0 0 20px}.pzp>span+span{border-top:0;border-left:1px solid var(--pzl)}.pzp>span:first-child{padding-left:0}}


.shell{grid-template-columns:246px minmax(0,1fr)}



.acctme[aria-current=page]{background:var(--sideOn)}.acctme[aria-current=page] .mark{background:var(--side)}

.sidenav>div+div{padding-top:20px;border-top:1px solid var(--sideLine)}



.lrow{box-sizing:border-box}
.top .eyebrow{order:2;color:var(--muted);font-size:14px;font-weight:400}.top .title{font-size:30px;font-weight:600;letter-spacing:-.025em}
@media (max-width:900px){.shell{grid-template-columns:minmax(0,1fr)}}
@media (min-width:901px) and (max-height:740px){.side .nav{min-height:40px;margin-bottom:2px}.sidenav>div+div{padding-top:14px}}

@media(max-width:640px){.f-list>div>.f-li,.f-list>.f-li{flex-wrap:wrap;row-gap:8px}.f-li>.g{flex:1 1 calc(100% - 64px)}.f-li>.g+*{margin-left:62px}.f-li>.f-link{margin-left:auto}}`,X=o=>e(d.Fragment,null,e("div",{className:o.phShell},`
  `,e("aside",{className:"side","aria-label":"Desk"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"DeskSettingsDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},"YF"),e("b",null,"[Your Firm]")),e("a",{className:"findb",href:"DeskFileDark.dc.html?find=1","aria-label":"Search clients and amounts",title:"Search clients and amounts"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"11",cy:"11",r:"6.5"}),e("path",{d:"M20 20l-4.2-4.2"})))),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,e("div",{className:"navlab"},"Business"),`
      `,e("a",{className:"nav",href:"DeskHomeDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e(S,{of:"review"},e("span",{className:"dot r",style:{marginLeft:"auto"},title:"Possible fraud open"}),e("span",{className:"cnt",style:{marginLeft:"8px"}},"23"))),`
      `,e("a",{className:"nav",href:"DeskMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e(S,{of:"messages"},e("span",{className:"cnt"},"2"))),`
      `,e("a",{className:"nav",href:"DeskPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"DeskFileDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"9",cy:"8.5",r:"3.2"}),e("path",{d:"M3.5 19c.7-3 3-4.6 5.5-4.6s4.8 1.6 5.5 4.6"}),e("path",{d:"M15.5 5.6a3 3 0 0 1 0 5.8M17.5 14.6c1.6.6 2.6 2 3 4.4"})),e("span",null,"Clients")),`
      `,e("a",{className:"nav",href:"DeskDeadlinesDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3.5",y:"5",width:"17",height:"15",rx:"2.5"}),e("path",{d:"M3.5 10h17M8 3v4M16 3v4"})),e("span",null,"Deadlines")),`
      `,e("a",{className:"nav",href:"DeskAccuracyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3.5l7 3v5.2c0 4.3-3 7.4-7 8.8-4-1.4-7-4.5-7-8.8V6.5z"}),e("path",{d:"M9 12l2 2 4-4"})),e("span",null,"System"),e(S,{of:"system"},e("span",{className:"dot a",style:{marginLeft:"auto"},title:"Something needs a look"}))),`
    `),e("div",null,e("div",{className:"navlab"},"Personal"),`
      `,e("a",{className:"nav",href:"DeskMoneyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16v12H4zM4 7l3-3h10v3M15 13h2"})),e("span",null,"Overview")),`
      `,e("a",{className:"nav",href:"DeskHistoryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DeskTaxDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"DeskDocsDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
    `)),`
  `),`
  `,e("main",{className:"main"},`
  `,e("div",{className:"page"},`
    `,e("header",{className:"top"},e("span",{style:{display:"grid",gap:"2px"}},e("span",{className:"eyebrow"},"Every client\u2019s filings and bills"),e("h1",{className:"title"},"Deadlines"))),`
    `,e("section",{className:"f-hero","data-noroll":"",style:{display:"grid",gap:"20px"}},e("div",{className:"f-nums",style:{alignItems:"flex-end",justifyContent:"space-between"}},e("div",{style:{display:"grid",gap:"6px"}},e("h2",{className:"f-l",style:{margin:"0"}},"Next Up \xB7 ",r(o.nextWhen)),e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.03em",lineHeight:"1.15"}},r(o.nextWhat)),e("span",{className:"f-l"},r(o.nextWho))),e("div",{className:"f-nums"},e("span",null,e("b",null,r(o.n14)),"In 14 Days"),e("span",null,e("b",{style:{color:"var(--amber)"}},r(o.nWait)),"Waiting on an Owner"))),`
      `,e("div",{className:"f-days",role:"group","aria-label":"The next 14 days. Tap a day to see only that day"},b(o.days,(a,t)=>e(d.Fragment,{key:t},e("button",{type:"button",className:a?.cls,"aria-pressed":a?.on,"aria-label":a?.l,onClick:a?.go},e("span",null,r(a?.w)),e("b",null,r(a?.n)),e("i",{style:{width:""+P(a?.dw)}})))))),`
    `,e("div",{className:"f-hd",style:{flexWrap:"wrap"}},e("div",{className:"seg",role:"tablist","aria-label":"Show"},b(o.filters,(a,t)=>e(d.Fragment,{key:t},e("button",{type:"button",role:"tab","aria-selected":a?.sel,onClick:a?.go},r(a?.k))))),e("button",{type:"button",className:"f-link",onClick:o.toggleDone},r(o.doneLabel))),`
    `,b(o.groups,(a,t)=>e(d.Fragment,{key:t},e("section",{"data-noroll":"",style:{display:"grid",gap:"10px"}},e("div",{className:"f-hd"},e("h2",{className:"f-h"},r(a?.k)),e("span",{className:"f-mini"},r(a?.sub))),`
      `,e("div",{className:"f-card f-list",style:{background:"var(--panel)"}},b(a?.rows,(i,f)=>e(d.Fragment,{key:f},e("div",{className:"f-li"},e("span",{style:{flex:"none",width:"50px",display:"grid",justifyItems:"center"}},e("b",{style:{fontSize:"21px",letterSpacing:"-0.03em",lineHeight:"1.1"}},r(i?.day)),e("small",{style:{margin:"0",fontSize:"13px"}},r(i?.mon))),e("span",{className:"g"},e("b",null,r(i?.what)),e("small",null,r(i?.sub))),e("span",{className:i?.cls},r(i?.state)),i?.hasBtn?e(d.Fragment,null,e("button",{type:"button",className:"btn sm",onClick:i?.act},r(i?.btn))):null,e("button",{type:"button",className:"f-link","aria-label":i?.doneL,onClick:i?.finish},"Done")))))))),`
    `,o.none?e(d.Fragment,null,e("p",{className:"f-mini",style:{margin:"0"}},"Nothing due here.")):null,`
    `,o.showDone?e(d.Fragment,null,e("section",{style:{display:"grid",gap:"10px"}},e("h2",{className:"f-h"},"Done"),e("div",{className:"f-card f-list",style:{background:"var(--panel)"}},b(o.done,(a,t)=>e(d.Fragment,{key:t},e("div",{className:"f-li"},e("span",{style:{flex:"none",width:"50px",display:"grid",justifyItems:"center"}},e("b",{style:{fontSize:"21px",letterSpacing:"-0.03em",lineHeight:"1.1"}},r(a?.day)),e("small",{style:{margin:"0",fontSize:"13px"}},r(a?.mon))),e("span",{className:"g"},e("b",null,r(a?.what)),e("small",null,r(a?.sub))),e("span",{className:"pill bl"},"Done"),a?.canUndo?e(d.Fragment,null,e("button",{type:"button",className:"f-link","aria-label":a?.undoL,onClick:a?.undo},"Undo")):null)))))):null,`
  `),`
  `),`
  `,o.hasToast?e(d.Fragment,null,e("div",{role:"status",className:"toast"},e("span",{style:{flex:"1"}},r(o.toastMsg)),e("button",{type:"button",onClick:o.closeToast},"OK"))):null)),re=E({name:"DeskDeadlinesDark",Component:j,view:X,styles:V,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{re as a};
