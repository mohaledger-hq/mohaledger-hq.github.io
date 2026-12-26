import{a as h,b as o,c as f,d as t,f as b,h as g,i as e,j as M,k as B,m as j}from"./XCBZDV2G.js";import"./UDEDSTZB.js";var k=B("DeskLinksDark"),z=class extends M{renderVals(){let r="DeskLinks.dc.html",A="Dark.dc.html",N=!1;try{N=window.top===window&&/DeskLinks(Dark)?.dc.html$/.test(k.pathname)}catch{}if(N&&!this.__look){this.__look=!0;let n=null;try{n=localStorage.getItem("deskLook")}catch{}if(n=n||"dark",n!=="dark")try{k.replace(r+k.search)}catch{}}let p=this.props.live,c=this.state||{},s=p||{practice:!0,clients:c.clients||[{id:"river",name:"Riverline Trucking",init:"RT",need:"Fuel Card stopped updating Dec 22",bank:{state:"fix",about:"3 accounts \xB7 fuel card stopped Dec 22"},books:{state:"ok",about:"1,204 entries sent \xB7 6 waiting"},pay:{state:"ok",about:"Next payroll Jan 1"}},{id:"blue",name:"Bluewave Logistics",init:"BL",need:"",bank:{state:"ok",about:"2 accounts \xB7 updated 6:05 AM"},books:{state:"ok",about:"611 entries sent \xB7 2 waiting"},pay:{state:"none",about:"No payroll with you"}},{id:"sun",name:"Sunrise Child Care",init:"SC",need:"",bank:{state:"ok",about:"1 account \xB7 updated 6:04 AM"},books:{state:"ok",about:"908 entries sent \xB7 nothing waiting"},pay:{state:"ok",about:"Next payroll Jan 1"}},{id:"nomad",name:"Nomad Kitchen",init:"NK",need:"",bank:{state:"ok",about:"1 account \xB7 updated 6:04 AM"},books:{state:"ok",about:"433 entries sent \xB7 1 waiting"},pay:{state:"none",about:"No payroll with you"}},{id:"cedar",name:"Cedar Cleaning Co.",init:"CC",need:"QuickBooks isn\u2019t connected yet",bank:{state:"ok",about:"1 account \xB7 updated 6:04 AM"},books:{state:"none",about:"Not connected yet"},pay:{state:"none",about:"No payroll with you"}}],state:[{name:"Child Care Laws and Rules",about:"9 state pages \xB7 checked today at 5:10 AM",ok:!0},{name:"State Bulletins",about:"Your own address for the state\u2019s emails",ok:!1,word:"Not Set Up Yet"},{name:"Sunrise Child Care",about:"Forwards the state\u2019s emails",ok:!1,word:"Not Set Up Yet"}],ai:Object.assign({rows:[{name:"ChatGPT",about:"Gives its opinion",ok:!1},{name:"Gemini",about:"Gives its opinion",ok:!1},{name:"Final Check",about:"Makes the decision",ok:!1}],on:!1,translate:!1,cap:50,spent:"$0.00 of $50 used this month"},c.ai)},C=this.props.phone==="yes",L=c.open||{},v=(n,l,d)=>()=>{try{sessionStorage.setItem(n==="month"?"toolTab":"sysTab",n)}catch{}C?window.__deskGo&&window.__deskGo(d):k.href=l+A},m=n=>n&&this.setState({toast:n}),w=n=>this.setState({q:n}),D=(n,l,d)=>this.setState({q:null,clients:s.clients.map(u=>u.id===n?Object.assign({},u,{need:l==="books"&&d.state==="ok"?"":u.need,[l]:d}):u)}),y=n=>Object.assign({},n,{isOk:n.state==="ok",isFix:n.state==="fix",isNone:n.state==="none",canAsk:n.state!=="ok"}),x=s.clients.filter(n=>n.need).length,S=s.clients.length;return{phShell:C?"shell solo":"shell",practice:s.practice,sysTabs:[["ov","Overview",v("ov","DeskAccuracy","sys")],["month","Month-End",v("month","DeskTools","tools")],["links","Connections",()=>{}],["lib","Library",v("lib","DeskAccuracy","sys")]].map(([n,l,d])=>({label:l,hasN:!1,n:"",go:d,cls:n==="links"?"stab on":"stab",on:n==="links"?"true":"false"})),headline:x?S-x+" of "+S+" All Set":"All Connected",headSub:x?x+(x===1?" client needs":" clients need")+" a connection":"Everything is up to date",list:s.clients.map(n=>{let l=!!L[n.id];return Object.assign({},n,{short:n.name.split(" ")[0],tone:n.need?"var(--need)":"var(--pp)",line:n.need||"Everything is connected",flag:!!n.need,word:n.bank.state==="fix"||n.books.state==="fix"||n.pay.state==="fix"?"Reconnect":"Not Connected",open:l,expanded:l?"true":"false",rot:l?"90deg":"0deg",toggle:()=>this.setState({open:Object.assign({},L,{[n.id]:!l})}),bank:y(n.bank),books:y(n.books),pay:y(n.pay),askWord:n.bank.state==="fix"?"Ask to Reconnect":"Ask to Connect",booksWord:n.books.state==="fix"?"Reconnect to QuickBooks":"Connect to QuickBooks",whose:"Sign In Again",ask:()=>w({title:"Send "+n.name+" a message?",lines:[n.bank.state==="fix"?"Hi, your bank needs you to sign in again so your books stay up to date. Tap Reconnect on your Dashboard. It takes about 30 seconds.":"Hi, please connect your business bank in the app: Account, then Bank Accounts. It takes about two minutes."],word:"Send",yes:()=>p?p.ask(n.id).then(d=>{this.setState({q:null}),m(d)}):this.setState({q:null,toast:"Sent to "+n.name+"."})}),connect:()=>w({title:"Connect "+n.name+" to QuickBooks?",lines:["You sign in with Intuit and pick this client\u2019s company.","The app adds finished entries and reads what changed. It uses this only to keep this client\u2019s books, and never shares it with an AI or anyone else.","You can disconnect at any time. The books stay in QuickBooks."],word:(p?n.practice:s.practice)?"Connect (Practice)":"Agree and Continue",yes:()=>p?p.connect(n.id).then(d=>{this.setState({q:null}),m(d)}):(D(n.id,"books",{state:"ok",about:"Connected just now"}),m(n.name+" is connected to QuickBooks."))}),disconnect:()=>w({title:"Disconnect "+n.name+" from QuickBooks?",lines:["The app stops sending and reading entries, and its access is removed at Intuit.","The books stay in QuickBooks, and you can connect again."],word:"Disconnect",yes:()=>p?p.disconnect(n.id).then(d=>{this.setState({q:null}),m(d)}):(D(n.id,"books",{state:"none",about:"Not connected"}),m(n.name+" is disconnected from QuickBooks."))})})}),state:(s.state||[]).map(n=>({name:n.name,about:n.about,ok:n.ok,off:!n.ok,word:n.word||""})),ai:{rows:s.ai.rows.map(n=>Object.assign({},n,{off:!n.ok})),spent:s.ai.spent,sets:[["on","Sort New Charges",s.ai.on?"The AIs suggest a category for stores no rule knows":"Off. Those charges come to you without a suggestion"]].map(([n,l,d])=>({name:l,about:d,word:s.ai[n]?"Turn Off":"Turn On",label:(s.ai[n]?"Turn off ":"Turn on ")+l,flip:()=>p?p.ai.flip(n,!s.ai[n]).then(m):this.setState({ai:Object.assign({},c.ai,{[n]:!s.ai[n]})})})),caps:[25,50,100].map(n=>({word:"$"+n,cls:n===s.ai.cap?"cn-k on":"cn-k",on:n===s.ai.cap?"true":"false",pick:()=>p?p.ai.setCap(n).then(m):this.setState({ai:Object.assign({},c.ai,{cap:n,spent:"$0.00 of $"+n+" used this month"})})}))},asking:!!c.q,q:c.q||{title:"",lines:[],word:"",yes:()=>{}},shut:()=>this.setState({q:null}),stay:n=>n.stopPropagation(),hasToast:!!c.toast,toastMsg:c.toast||"",closeToast:()=>this.setState({toast:null})}}},F=h.dark+h.frame+h.firm+`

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
.stabs{display:flex;flex-wrap:wrap;gap:6px}
.stab{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--panel);color:var(--muted);font:600 14px Geist,system-ui,sans-serif;cursor:pointer}
.stab.on{background:var(--brandSoft);color:var(--brandInk);border-color:var(--brandLine)}
.stab small{margin-left:6px;font-weight:600;color:var(--amber)}
.solo .stabs{flex-wrap:nowrap;overflow-x:auto}.solo .stab{flex:none;padding:0 12px;font-size:13px}
.top .eyebrow{order:2;color:var(--muted);font-size:14px;font-weight:400}.top .title{font-size:30px;font-weight:600;letter-spacing:-.025em}
@media (max-width:900px){.shell{grid-template-columns:minmax(0,1fr)}}
@media (min-width:901px) and (max-height:740px){.side .nav{min-height:40px;margin-bottom:2px}.sidenav>div+div{padding-top:14px}}

.fxh .f-tile{grid-template-columns:40px minmax(0,1fr);gap:2px 14px;align-items:center;padding:14px 18px}.fxh .f-tile .f-ic{grid-row:1/span 2;margin:0!important}.fxh .f-tile strong{align-self:end}.fxh .f-tile small{align-self:start;font-size:14px;line-height:1.35}
.fxh .f-tile small:last-child{color:var(--muted)}.solo .f-3.two.fxh .f-tile{grid-template-columns:36px minmax(0,1fr);gap:10px;min-height:60px;padding:10px 12px}.solo .fxh .f-tile small{display:none}.solo .fxh .f-tile .f-ic{grid-row:1;width:36px;height:36px}.solo .fxh .f-tile strong{align-self:center;font-size:15px!important;line-height:1.25}
`,O=i=>e(o.Fragment,null,e("div",{className:i.phShell},`
  `,e("aside",{className:"side","aria-label":"Desk"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"DeskSettingsDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},"YF"),e("b",null,"[Your Firm]")),e("a",{className:"findb",href:"DeskFileDark.dc.html?find=1","aria-label":"Search clients and amounts",title:"Search clients and amounts"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"11",cy:"11",r:"6.5"}),e("path",{d:"M20 20l-4.2-4.2"})))),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,e("div",{className:"navlab"},"Business"),`
      `,e("a",{className:"nav",href:"DeskHomeDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e(b,{of:"review"},e("span",{className:"dot r",style:{marginLeft:"auto"},title:"Possible fraud open"}),e("span",{className:"cnt",style:{marginLeft:"8px"}},"23"))),`
      `,e("a",{className:"nav",href:"DeskMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e(b,{of:"messages"},e("span",{className:"cnt"},"2"))),`
      `,e("a",{className:"nav",href:"DeskPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"DeskFileDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"9",cy:"8.5",r:"3.2"}),e("path",{d:"M3.5 19c.7-3 3-4.6 5.5-4.6s4.8 1.6 5.5 4.6"}),e("path",{d:"M15.5 5.6a3 3 0 0 1 0 5.8M17.5 14.6c1.6.6 2.6 2 3 4.4"})),e("span",null,"Clients")),`
      `,e("a",{className:"nav",href:"DeskDeadlinesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3.5",y:"5",width:"17",height:"15",rx:"2.5"}),e("path",{d:"M3.5 10h17M8 3v4M16 3v4"})),e("span",null,"Deadlines")),`
      `,e("a",{className:"nav",href:"DeskAccuracyDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3.5l7 3v5.2c0 4.3-3 7.4-7 8.8-4-1.4-7-4.5-7-8.8V6.5z"}),e("path",{d:"M9 12l2 2 4-4"})),e("span",null,"System"),e(b,{of:"system"},e("span",{className:"dot a",style:{marginLeft:"auto"},title:"Something needs a look"}))),`
    `),e("div",null,e("div",{className:"navlab"},"Personal"),`
      `,e("a",{className:"nav",href:"DeskMoneyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16v12H4zM4 7l3-3h10v3M15 13h2"})),e("span",null,"Overview")),`
      `,e("a",{className:"nav",href:"DeskHistoryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DeskTaxDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"DeskDocsDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
    `)),`
  `),`
  `,e("main",{className:"main"},`
  `,e("div",{className:"page"},`
    `,e("header",{className:"top"},e("span",{style:{display:"grid",gap:"2px"}},e("span",{className:"eyebrow"},"Everything that runs without you"),e("h1",{className:"title"},"System"))),`
    `,e("nav",{className:"stabs","aria-label":"System sections"},`
      `,g(i.sysTabs,(a,r)=>e(o.Fragment,{key:r},e("button",{type:"button",className:a?.cls,"aria-pressed":a?.on,onClick:a?.go},t(a?.label),a?.hasN?e(o.Fragment,null,e("small",null,t(a?.n))):null))),`
    `),e("section",{className:"f-hero",style:{display:"grid",gap:"16px"}},e("div",{className:"f-nums",style:{alignItems:"flex-end",justifyContent:"space-between"}},e("div",{style:{display:"grid",gap:"6px"}},e("h2",{className:"f-l",style:{margin:"0"}},"Banks, QuickBooks and Payroll"),e("span",{className:"f-big"},t(i.headline))),e("span",{className:"f-l",style:{fontWeight:"400"}},t(i.headSub))),`
        `,e("div",{className:"cn-bar"},g(i.list,(a,r)=>e(o.Fragment,{key:r},e("span",null,e("i",{"aria-hidden":"true",style:{background:""+f(a?.tone)}}),e("span",{className:"f-l"},t(a?.short))))))),`
      `,i.practice?e(o.Fragment,null,e("p",{className:"f-mini cn-p"},e("b",null,"Practice mode.")," Every button works on sample accounts. Nothing real is connected until your Plaid and QuickBooks keys are in.")):null,`
      `,e("section",{className:"f-card f-list",style:{background:"var(--panel)"}},g(i.list,(a,r)=>e(o.Fragment,{key:r},e("div",null,e("button",{type:"button",className:"f-li",onClick:a?.toggle,"aria-expanded":a?.expanded},e("span",{className:"f-av"},t(a?.init)),e("span",{className:"g"},e("b",null,t(a?.name)),e("small",null,t(a?.line))),a?.flag?e(o.Fragment,null,e("span",{className:"pill am"},t(a?.word))):null,e("span",{"aria-hidden":"true",style:{color:"var(--muted)",transform:"rotate("+f(a?.rot)+")"}},"\u203A")),`
        `,a?.open?e(o.Fragment,null,e("div",{className:"cn-d"},e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,"Bank and Cards"),e("small",null,t(a?.bank?.about))),a?.bank?.isOk?e(o.Fragment,null,e("span",{className:"cn-c"},e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),"Connected")):null,a?.bank?.isFix?e(o.Fragment,null,e("span",{className:"pill am"},t(a?.whose))):null,a?.bank?.canAsk?e(o.Fragment,null,e("button",{type:"button",className:"btn sm",onClick:a?.ask},t(a?.askWord))):null),e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,"QuickBooks"),e("small",null,t(a?.books?.about))),a?.books?.isOk?e(o.Fragment,null,e("span",{className:"cn-c"},e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),"Connected")):null,a?.books?.isFix?e(o.Fragment,null,e("span",{className:"pill am"},t(a?.whose))):null,a?.books?.canAsk?e(o.Fragment,null,e("button",{type:"button",className:"btn pri sm",onClick:a?.connect},t(a?.booksWord))):null,a?.books?.isOk?e(o.Fragment,null,e("button",{type:"button",className:"f-link",onClick:a?.disconnect,"aria-label":"Disconnect QuickBooks from "+f(a?.name)},"Disconnect")):null),e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,"Gusto Payroll"),e("small",null,t(a?.pay?.about))),a?.pay?.isOk?e(o.Fragment,null,e("span",{className:"cn-c"},e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),"Connected")):null,a?.pay?.isFix?e(o.Fragment,null,e("span",{className:"pill am"},t(a?.whose))):null))):null)))),`
      `,e("section",{className:"f-card cn-ai",style:{background:"var(--panel)"}},e("div",null,e("h2",null,"AI Reviewers"),e("p",{className:"f-mini"},"They only see charges your rules can\u2019t sort, with codes instead of names. Two argue, Final Check decides, and you approve.")),`
        `,g(i.ai?.rows,(a,r)=>e(o.Fragment,{key:r},e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,t(a?.name)),e("small",null,t(a?.about))),a?.ok?e(o.Fragment,null,e("span",{className:"cn-c"},e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),"Ready")):null,a?.off?e(o.Fragment,null,e("span",{className:"cn-no"},"Key Not Added")):null))),`
        `,g(i.ai?.sets,(a,r)=>e(o.Fragment,{key:r},e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,t(a?.name)),e("small",null,t(a?.about))),e("button",{type:"button",className:"btn sm",onClick:a?.flip,"aria-label":a?.label},t(a?.word))))),`
        `,e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,"Monthly Limit"),e("small",null,t(i.ai?.spent))),e("span",{className:"cn-caps",role:"group","aria-label":"Monthly limit"},g(i.ai?.caps,(a,r)=>e(o.Fragment,{key:r},e("button",{type:"button",className:a?.cls,"aria-pressed":a?.on,onClick:a?.pick},t(a?.word))))))),`
      `,e("section",{className:"f-card cn-ai",style:{background:"var(--panel)"}},e("div",null,e("h2",null,"From the State"),e("p",{className:"f-mini"},"Emails and rule changes for your daycares. Each one waits for you on the Dashboard before a daycare sees it.")),`
        `,g(i.state,(a,r)=>e(o.Fragment,{key:r},e("div",{className:"cn-s"},e("span",{className:"g"},e("b",null,t(a?.name)),e("small",null,t(a?.about))),a?.ok?e(o.Fragment,null,e("span",{className:"cn-c"},e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),"Working")):null,a?.off?e(o.Fragment,null,e("span",{className:"cn-no"},t(a?.word))):null)))),`
  `),`
  `),`
  `,i.asking?e(o.Fragment,null,e("div",{className:"cn-veil",onClick:i.shut},e("div",{role:"dialog","aria-modal":"true","aria-label":i.q?.title,className:"cn-dlg",onClick:i.stay},e("h2",null,t(i.q?.title)),g(i.q?.lines,(a,r)=>e(o.Fragment,{key:r},e("p",null,t(a)))),e("div",{className:"cn-go"},e("button",{type:"button",className:"btn pri",onClick:i.q?.yes},t(i.q?.word)),e("button",{type:"button",className:"btn",onClick:i.shut},"Cancel"))))):null,`
  `,i.hasToast?e(o.Fragment,null,e("div",{role:"status",className:"toast"},e("span",{style:{flex:"1"}},t(i.toastMsg)),e("button",{type:"button",onClick:i.closeToast},"OK"))):null)),Q=j({name:"DeskLinksDark",Component:z,view:O,styles:F,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{Q as default};
