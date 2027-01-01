import{a as w,c as l,d as y,e as c,g as x,i as z,j as e,k as S,l as j,n as A}from"./QSUHEHOW.js";var L=j("DeskDocsDark"),D=class extends S{constructor(t){super(t),this.state={}}renderVals(){let t=this.__rvP();return t.phShell=this.props.phone==="yes"?"shell solo":"shell",t}__rvP(){let t="DeskDocsDark.dc.html",h="DeskDocs.dc.html",b=!1;try{b=window.top===window&&L.pathname.split("/").pop()===t}catch{}if(b&&!this.__lookChecked){this.__lookChecked=!0;let d=null;try{d=localStorage.getItem("deskLook")}catch{}if(d=d||"dark",d==="dark"&&!1||d==="light")try{L.replace(h+L.search)}catch{}}let i=this.state,Y=d=>"$"+d.toLocaleString("en-US"),H=(()=>{let d=["Tax Returns and Payments","Contracts and LLC Papers","Licenses and Certificates","Receipts","Business Insurance","Others"],u=["M4 20h16M5 10h14M12 3l8 5H4zM7 10v7M12 10v7M17 10v7","M4 8h16v11H4zM9 8V5h6v3M4 13h16","M3 5.500h18v13H3zM7 10h4M7 14h6M16.500 9.500v5","M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6","M12 3l7 3v5.500c0 4.500-3 7.700-7 9.500c-4-1.800-7-5-7-9.500V6zM9 12l2.200 2.200L15.500 10","M3 6h6l2 2.500h10V19H3z"],v=this.props.phone==="yes",g=this.props.live,s=n=>this.setState(n),k=(g?g.docs:(i.added||[]).concat([["q3","Q3 Estimated Tax Payment","Sep 15, 2026",0,"Your receipt for $1,199, federal and Minnesota."],["q2","Q2 Estimated Tax Payment","Jun 15, 2026",0,"Your receipt for $1,199, federal and Minnesota."],["q1","Q1 Estimated Tax Payment","Apr 15, 2026",0,"Your receipt for $1,199, federal and Minnesota."],["ret","2025 Tax Return","Apr 2, 2026",0,"Your full federal and Minnesota return, as filed."],["llc","LLC Papers","Minnesota Secretary of State",1,"The papers that made your firm official."],["ein","EIN Letter","From the IRS",1,"The letter with your firm\u2019s tax ID. Banks ask for this one."],["agr","Client Agreement You Send","Your current version",1,"What every new client signs."],["ptin","PTIN Card","Renew by Dec 31, 2026",2,"Your preparer number for 2026."],["eo","E&O and Cyber Policy","$900 a year",4,"Your insurance policy and proof of coverage."],["pro","QuickBooks ProAdvisor Certificate","2026",2,"Your certificate for this year."],["lap","Laptop and Monitor","Mar 4, 2026 \xB7 $1,240",3,"The receipt behind your $1,240 write-off."],["tr","Licenses and Training","2026 \xB7 $310",3,"The receipts behind your $310 write-off."]])).filter(n=>!(i.gone||{})[n[0]]),p=i.f==null?-1:i.f,N=k.filter(n=>n[3]===p),W=()=>s({f:null,od:null}),I=n=>{let a=n.toLowerCase();return/receipt/.test(a)?3:/insur|policy|coverage|e ?& ?o/.test(a)?4:/licen|certif|ptin/.test(a)?2:/1099|tax|w-?2|w-?9|1040|return/.test(a)?0:/llc|\bein\b|articles|agreement|contract/.test(a)?1:5},F=n=>({name:n[1],sub:n[2],d:u[n[3]],day:"",href:"#",go:a=>{a&&a.preventDefault&&a.preventDefault(),s({f:n[3],od:n[0]})}}),O=n=>{let a=n&&n.currentTarget;a&&a.scrollIntoView&&setTimeout(()=>{a.getAttribute("aria-expanded")==="true"&&window.innerHeight-a.getBoundingClientRect().bottom<340&&a.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})},60)};return{low:!v&&p<0,fsC:p>=0?"in":"",recent:k.slice(0,4).map(F),top:!(v&&p>=0),back:v&&p>=0,isOpen:p>=0,shut:W,open:{k:d[p]||"",add:"Add a Document",close:!v},none:!N.length,folders:[0,3,1,2,4,5].map(n=>{let a=k.filter(o=>o[3]===n).length;return{k:d[n],d:u[n],soon:"",peek:k.filter(o=>o[3]===n).slice(0,2).map(o=>({a:o[1],b:o[2].split(" \xB7 ")[0].replace(/, 20\d\d$/,"").length<13?o[2].split(" \xB7 ")[0].replace(/, 20\d\d$/,""):""})),n:a?a+(a===1?" document":" documents"):"Empty",on:p===n?"true":"false",go:o=>{s({f:p===n?null:n,od:null}),O(o)}}}),docs:N.map(n=>({k:n[1],sub:n[2],what:n[4],d:u[p],open:i.od===n[0],x:i.od===n[0]?"true":"false",go:()=>s({od:i.od===n[0]?null:n[0]}),dl:()=>g?g.open(n[0],s):s({undo:null,toast:n[1]+" is a sample, so there\u2019s no file behind it."}),rm:()=>{let a=n[1]+" was removed.";g?(s({od:null}),g.remove(n[0],a,s)):s({gone:Object.assign({},i.gone,{[n[0]]:1}),od:null,undo:n[0],toast:a})}})),hasUndo:!!i.undo,undo:()=>{let n="It\u2019s back.";g?(s({undo:null,toast:null}),g.putBack(i.undo,n,s)):s({gone:Object.assign({},i.gone,{[i.undo]:0}),undo:null,toast:n})},add:n=>{let a=[...n&&n.target&&n.target.files||[]];if(!a.length)return;n.target.value="";let o=a.map(m=>p<0?I(m.name):p),C=(m,f)=>m.name+" is in "+d[f]+".";g?(s({f:o[0],undo:null,toast:"Adding "+a[0].name+"\u2026"}),a.reduce((m,f,B)=>m.then(()=>g.add(f,o[B],C(f,o[B]),s)),Promise.resolve())):s({added:a.map((m,f)=>["n"+Date.now()+f,m.name,"Added today",o[f],"You added this today."]).concat(i.added||[]),f:o[0],undo:null,toast:a.length===1?C(a[0],o[0]):a.length+" documents added."})}}})();return Object.assign({live:this.props.live,hasToast:!!i.toast,toastMsg:i.toast||"",closeToast:()=>this.setState({toast:null,undo:null}),saveLook:()=>{try{localStorage.setItem("deskLook","light")}catch{}}},H)}},T=w.dark+w.frame+w.firm+`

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
.kbd{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:5px;border:1px solid currentColor;font:600 12px Geist,system-ui,sans-serif;opacity:.7}





.cnt{margin-left:auto;min-width:22px;height:20px;padding:0 7px;border-radius:999px;background:rgba(255,255,255,.1);color:var(--sideInk);font-size:12px;font-weight:600;display:inline-grid;place-items:center}
.cnt.warm{background:#F79009;color:#241400}.cnt.red{background:#F04438;color:#fff}
.look{display:flex;align-items:center;gap:10px;min-height:36px;padding:0 10px;border-radius:9px;color:var(--sideInk)!important;text-decoration:none;font-size:13px;font-weight:500;opacity:.85;border:1px solid var(--sideLine)}.look:hover{background:var(--sideHover);opacity:1}.look span{margin-left:auto;font-size:12px;color:var(--sideMuted)}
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

.dollar{display:grid;gap:14px;padding:22px 24px}
.stack{display:flex;height:22px;border-radius:8px;overflow:hidden;gap:3px}
.stack span{display:block;height:100%}
.legend{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.lg{display:grid;gap:3px}.lg b{font-size:26px;letter-spacing:-.02em}.lg>span{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--muted)}
.sw{width:10px;height:10px;border-radius:3px}
.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.t{display:grid;gap:4px;padding:16px 18px;border-radius:14px;border:1px solid var(--line);background:var(--panel);box-shadow:var(--shadow)}
.t>span{font-size:12.5px;font-weight:600;color:var(--muted)}.t b{font-size:22px;letter-spacing:-.02em}.t>small{font-size:12px;color:var(--faint)}
.g2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.lrow{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 20px;border-bottom:1px solid var(--line2);font-size:14px}
.lrow:last-child{border-bottom:0}.lrow b{font-weight:650}.lrow small{display:block;font-size:12.5px;color:var(--muted);margin-top:1px}
.lrow.tot{background:var(--panel2);font-weight:600}
.num{font-weight:650;white-space:nowrap}
.seg{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--line2);justify-self:start}
.seg button{height:34px;padding:0 14px;border:0;border-radius:9px;background:transparent;font:600 13px Geist,system-ui,sans-serif;color:var(--muted);cursor:pointer}
.seg button[aria-selected=true]{background:var(--panel);color:var(--ink);box-shadow:var(--shadow)}
.split3{display:grid}
.acct{display:flex;align-items:center;gap:14px;padding:13px 20px;border-bottom:1px solid var(--line2);font-size:14px}
.acct>span:nth-child(2){flex:1}.acct b{display:block;font-weight:650}.acct small{display:block;font-size:12.5px;color:var(--muted);margin-top:1px}
.ai{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:13px;font-weight:600}
.note{font-size:12.5px;line-height:1.55;color:var(--muted)}

.gl .hero{display:grid;gap:16px;padding:24px 26px;background:radial-gradient(120% 140% at 100% 0%,var(--greenSoft) 0%,var(--panel) 55%)}
.gl .now{font-size:44px;font-weight:600;letter-spacing:-.03em;line-height:1}
.gl .now small{font-size:17px;font-weight:600;color:var(--muted);letter-spacing:0;margin-left:6px}
.gl .track{position:relative;height:14px;border-radius:99px;background:var(--line2);margin:30px 0 26px}
.gl .track>span{position:absolute;inset:0 auto 0 0;border-radius:99px;background:linear-gradient(90deg,#17B26A,#47CD89)}
.gl .mk{position:absolute;top:-8px;bottom:-8px;width:2px;background:var(--ink2);border-radius:2px}
.gl .mk b{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:12px;font-weight:650;color:var(--ink2)}
.gl .mk i{position:absolute;top:22px;left:50%;transform:translateX(-50%);white-space:nowrap;font-style:normal;font-size:12px;color:var(--muted)}
.gl .goals{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.gl .goal{display:grid;gap:6px;padding:18px 20px;border-radius:16px;border:1px solid var(--line);background:var(--panel);box-shadow:var(--shadow);font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.gl .goal[aria-selected=true]{border-color:var(--green);box-shadow:0 0 0 3px var(--greenSoft)}
.gl .goal .k{font-size:13px;font-weight:650;color:var(--muted)}
.gl .goal .v{font-size:26px;font-weight:600;letter-spacing:-.02em}
.gl .goal small{font-size:13px;color:var(--muted);line-height:1.45}
.gl .g2{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px;align-items:start}
.gl .sc{display:grid;gap:10px;padding:16px 20px;border-bottom:1px solid var(--line2)}
.gl .sc:last-child{border-bottom:0}
.gl .sc .t{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.gl .sc .t b{font-size:15px}
.gl .mix{display:flex;flex-wrap:wrap;gap:6px}
.gl .tr{display:grid;grid-template-columns:minmax(0,1fr) 70px 90px 100px;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--line2);font-size:14px}
.gl .tr.hd{padding:10px 20px;font-size:12px;font-weight:650;letter-spacing:.05em;text-transform:uppercase;color:var(--faint)}
.gl .tr>span:not(:first-child){text-align:right}
.gl .tr b{font-weight:650}
.gl .tr small{display:block;font-size:12.5px;color:var(--muted);margin-top:1px}
.gl .tot{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding:18px 20px}
.gl .tot>span{display:grid;gap:3px}
.gl .tot .k{font-size:12px;color:var(--muted)}
.gl .tot .v{font-size:20px;font-weight:600;letter-spacing:-.02em}
.gl .stats{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px;color:var(--muted)}
.gl .stats b{color:var(--ink);font-weight:650}
.solo .side{display:none}.solo .page{padding:4px 0 24px;max-width:none;gap:14px}.solo header.top{display:none}.solo .g2,.solo .hgrid,.solo .lib3,.solo .tools,.solo .legend,.solo .gl .goals,.solo .gl .g2,.solo .pl,.solo .cx,.solo .alias{grid-template-columns:minmax(0,1fr)}.solo .tiles,.solo .sum,.solo .gl .tot{grid-template-columns:repeat(2,minmax(0,1fr))}.solo .chart small{font-size:9px}.solo .statusbar{flex-wrap:wrap}.solo .stabs{flex-wrap:nowrap;overflow-x:auto}.solo .stab{flex:none;padding:0 12px;font-size:13px}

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

.fg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.fd{display:grid;gap:4px;padding:18px;border:1px solid var(--line);border-radius:16px;background:var(--panel);font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}.fd:hover{border-color:var(--brandLine)}.fd[aria-pressed=true]{background:var(--glow);border-color:var(--glowLine)}
.fd svg{color:var(--brand)}.fd b{margin-top:8px;font-size:16px;font-weight:600}.fd small{font-size:13px;color:var(--muted)}.fd[aria-pressed=true] small{color:var(--glowSub)}
.dr{display:grid;border-bottom:1px solid var(--line2)}.dr:last-child{border-bottom:0}.dr>button{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:10px 20px;border:0;background:transparent;font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.dr small{display:block;margin-top:2px;font-size:13px;color:var(--muted)}.dr b{font-size:15px;font-weight:600}.di{flex:none;width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:var(--brandSoft);color:var(--brand)}
.sheet{display:grid;gap:10px;margin:0 20px 16px;padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--panel2);font-size:14px}
.solo .fg{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.solo .fd{padding:14px}.solo .dr>button{padding:10px 16px}.solo .sheet{margin:0 16px 14px}
@media (max-width:900px){.fg{grid-template-columns:repeat(2,minmax(0,1fr))}}


.shell{grid-template-columns:246px minmax(0,1fr)}



.acctme[aria-current=page]{background:var(--sideOn)}.acctme[aria-current=page] .mark{background:var(--side)}

.sidenav>div+div{padding-top:20px;border-top:1px solid var(--sideLine)}



.lrow{box-sizing:border-box}
.top .eyebrow{order:2;color:var(--muted);font-size:14px;font-weight:400}.top .title{font-size:30px;font-weight:600;letter-spacing:-.025em}
@media (max-width:900px){.shell{grid-template-columns:minmax(0,1fr)}}
@media (min-width:901px) and (max-height:740px){.side .nav{min-height:40px;margin-bottom:2px}.sidenav>div+div{padding-top:14px}}
`,P=r=>e(l.Fragment,null,e("div",{className:r.phShell},`
  `,e("aside",{className:"side","aria-label":"Desk"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"DeskSettingsDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},"YF"),e("b",null,"[Your Firm]"),e(x,{of:"mine"},e("span",{className:"dot a my-dot"}))),e("a",{className:"findb",href:"DeskFileDark.dc.html?find=1","aria-label":"Search clients and amounts",title:"Search clients and amounts"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"11",cy:"11",r:"6.5"}),e("path",{d:"M20 20l-4.2-4.2"})))),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,e("div",{className:"navlab"},"Business"),`
      `,e("a",{className:"nav",href:"DeskHomeDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e(x,{of:"fraud"},e("span",{className:"cnt red",title:"Urgent"},"1")),e(x,{of:"review"},e("span",{className:"cnt"},"15"))),`
      `,e("a",{className:"nav",href:"DeskMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e(x,{of:"messages"},e("span",{className:"cnt"},"2"))),`
      `,e("a",{className:"nav",href:"DeskFileDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 5.300a3.200 3.200 0 1 0 0 6.400a3.200 3.200 0 1 0 0-6.400M3.500 19c.7-3 3-4.600 5.500-4.600s4.800 1.600 5.500 4.600M15.500 5.600a3 3 0 0 1 0 5.800M17.500 14.600c1.600.6 2.600 2 3 4.400"})),e("span",null,"Clients")),`
      `,e("a",{className:"nav",href:"DeskPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5.5 6h13A2.5 2.500 0 0 1 21 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 15.500v-7A2.500 2.500 0 0 1 5.500 6zM12 9.400a2.600 2.600 0 1 0 0 5.200a2.600 2.600 0 1 0 0-5.200M6.500 9.500v.01M17.500 14.500v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"DeskDeadlinesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 5h12a2.500 2.500 0 0 1 2.500 2.500v10A2.500 2.500 0 0 1 18 20H6a2.500 2.500 0 0 1-2.500-2.500v-10A2.500 2.500 0 0 1 6 5zM3.500 10h17M8 3v4M16 3v4"})),e("span",null,"Deadlines")),`
      `,e("a",{className:"nav",href:"DeskBillingDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 10.500h18M7 14.500h4"})),e("span",null,"Billing"),e(x,{of:"bill"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskBooksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 6.500C10.300 5.300 8 4.700 4 4.700v13c4 0 6.300.6 8 1.800 1.700-1.200 4-1.800 8-1.800v-13c-4 0-6.300.6-8 1.800zM12 6.500v13"})),e("span",null,"Books")),`
    `),e("div",null,e("div",{className:"navlab"},"Personal"),`
      `,e("a",{className:"nav",href:"DeskMoneyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16v12H4zM4 7l3-3h10v3M15 13h2"})),e("span",null,"Overview")),`
      `,e("a",{className:"nav",href:"DeskHistoryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DeskTaxDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"DeskDocsDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"DeskMineDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M3.500 8.500A2.500 2.500 0 0 1 6 6h11.500v3M3.500 8.500V17A2.500 2.500 0 0 0 6 19.500h13a1.500 1.500 0 0 0 1.500-1.500v-7.500A1.500 1.500 0 0 0 19 9H6A2.500 2.500 0 0 1 3.500 8.500zM16.500 14.200v.01"})),e("span",null,"My Money"),e(x,{of:"money"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
    `),e("div",null,e("div",{className:"navlab"},"System"),`
      `,e("a",{className:"nav",href:"DeskAccuracyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3.500l7 3v5.200c0 4.300-3 7.400-7 8.800-4-1.400-7-4.500-7-8.800V6.500zM9 12l2 2 4-4"})),e("span",null,"System"),e(x,{of:"system"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLinksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})),e("span",null,"Connections"),e(x,{of:"links"},e("span",{className:"dot r",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLibraryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6.500 3.500H18v14H6.500A2 2 0 0 0 4.500 19.500V5.500a2 2 0 0 1 2-2zM4.500 19.500a1.500 1.500 0 0 0 1.500 1.500H18M8.500 7.500h6"})),e("span",null,"Library"),e(x,{of:"lib"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
    `)),`
  `),`
  `,e("main",{className:"main"},`
  `,e("div",{className:"page"},`
    `,e("header",{className:"top perhead"},e("span",{className:"solohide",style:{display:"grid",gap:"2px"}},e("h1",{className:"title"},"Documents")),e("label",{className:"dx-new"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 5v14M5 12h14"})),"Add a Document",e("input",{type:"file",multiple:!0,"aria-label":"Add a document",onChange:r.add}))),`
    `,e("div",{className:"dx"},e("div",{className:"dx-in"},`
      `,r.top?e(l.Fragment,null,e("div",{className:"dx-fs "+y(r.fsC)},z(r.folders,(t,h)=>e(l.Fragment,{key:h},e("button",{type:"button",className:"dx-f "+y(t?.now),style:{"--w":""+y(t?.w)},onClick:t?.go,"aria-expanded":t?.on},e("span",{className:"dx-ic","aria-hidden":"true"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:t?.d}))),e("span",{className:"dx-t"},e("b",null,c(t?.k)),e("small",null,c(t?.n)),t?.soon?e(l.Fragment,null,e("small",{className:"soon"},c(t?.soon))):null),e("span",{className:"dx-pv"},z(t?.peek,(M,b)=>e(l.Fragment,{key:b},e("span",null,e("i",null,c(M?.a)),e("em",null,c(M?.b))))))))))):null,`
      `,r.back?e(l.Fragment,null,e("button",{type:"button",className:"dx-link dx-back",onClick:r.shut,"data-back":!0},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Back")):null,`
      `,r.isOpen?e(l.Fragment,null,e("section",{className:"dx-card dx-under"},e("div",{className:"dx-h"},e("h2",null,c(r.open?.k)),e("span",null,e("label",{className:"dx-add"},c(r.open?.add),e("input",{type:"file",multiple:!0,"aria-label":r.open?.add,onChange:r.add})),r.open?.close?e(l.Fragment,null,e("button",{type:"button",className:"dx-link",onClick:r.shut},"Close")):null)),`
        `,z(r.docs,(t,h)=>e(l.Fragment,{key:h},e("div",{className:"dx-r"},e("button",{type:"button",className:"dx-row",onClick:t?.go,"aria-expanded":t?.x},e("span",{className:"dx-ic","aria-hidden":"true"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:t?.d}))),e("span",{className:"w"},e("b",null,c(t?.k)),e("small",null,c(t?.sub))),e("span",{className:"e"},e("svg",{"aria-hidden":"true",width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})))),t?.open?e(l.Fragment,null,e("div",{className:"dx-more"},c(t?.what),e("span",null,e("button",{type:"button",className:"dx-b pri",onClick:t?.dl},"Download"),e("button",{type:"button",className:"dx-b",onClick:t?.rm},"Remove")))):null))),r.none?e(l.Fragment,null,e("p",{className:"dx-none"},"Nothing here yet.")):null)):null,`
    `)),`
  `),`
  `),`
  `,r.hasToast?e(l.Fragment,null,e("div",{role:"status",className:"dx-toast"},e("span",null,c(r.toastMsg)),r.hasUndo?e(l.Fragment,null,e("button",{type:"button",onClick:r.undo},"Undo")):null,e("button",{type:"button",onClick:r.closeToast},"OK"))):null)),Q=A({name:"DeskDocsDark",Component:D,view:P,styles:T,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{Q as a};
