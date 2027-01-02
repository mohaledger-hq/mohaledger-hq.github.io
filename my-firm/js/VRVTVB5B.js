import{a as w,c as r,e as s,g as h,i as u,j as e,k as A,l as T,n as B}from"./UAQIVDER.js";var M=T("DeskOnboardDark"),C=class extends A{constructor(a){super(a),this.state={track:a.startView==="track"?"sample":"",kind:"trucking",tax:"llcs",lang:"en",plan:"",v:{},open:"",toast:""}}renderVals(){let a=this.__rvP();return a.phShell=this.props.phone==="yes"?"shell solo":"shell",a}__rvP(){let a="DeskOnboardDark.dc.html",o="DeskOnboard.dc.html",x=!1;try{x=window.top===window&&/DeskOnboardDark.dc.html$/.test(M.pathname)}catch{}if(x&&!this.__lookChecked){this.__lookChecked=!0;let d=null;try{d=localStorage.getItem("deskLook")}catch{}if(d=d||"dark",d==="dark"&&!1||d==="light")try{M.replace(o+M.search)}catch{}}let f=this.__rv()||{};return f.saveLook=()=>{try{localStorage.setItem("deskLook","light")}catch{}},f}__rv(){let a=this.state,o=this.props.live,i=a.v,x=t=>t?"true":"false",f=[["books","Books",400,1,50],["books_tax","Books + Tax",599,1,100],["complete","Complete",999,3,125]].map(t=>{let p=o&&o.prices[t[0]];return p?[t[0],t[1],...p]:t}),d=a.kind==="trucking",m=a.kind==="agent",b=Math.min(500,Number(String(i.units||"").replace(/\D/g,""))||0),j=d?b>=3?"complete":b===2?"books_tax":"books":a.kind==="child_care"?"complete":"books_tax",y=a.plan||j,F=d?["One truck, leased onto someone else\u2019s authority","1 or 2 trucks with their own authority","3 or more trucks, or a dispatcher or drivers"]:a.kind==="child_care"?["Child care in a home","Child care in a home, with taxes","A child care center"]:["Bookkeeping and reports","Adds taxes and the Tax Package","Their whole back office"],L=t=>t[2]+(d?Math.max(0,b-t[3])*t[4]:0),S=i.price===void 0?String(L(f.find(t=>t[0]===y))):i.price,O=t=>p=>this.setState({v:{...this.state.v,[t]:p.target.value},bad:""}),z=(t,p,c)=>p.map(([g,v])=>({k:v,on:x(c===g),pick:()=>this.setState({[t]:g,bad:"",...t==="kind"?{plan:"",v:{...a.v,price:void 0}}:{}})})),k=(t,p)=>{a.busy||(this.setState({busy:!0,bad:"",toast:""}),Promise.resolve().then(t).then(c=>{this.setState({busy:!1}),p(c)},c=>this.setState({busy:!1,bad:c&&c.message||"That didn\u2019t save. Check your internet and try again."})))},W=m?[["owner","Add their name."],["email","Add their email."]]:[["name","Add the business name."],["owner","Add the owner\u2019s name."],["email","Add the owner\u2019s email."]],H=()=>{let t=W.find(([c])=>!String(i[c]||"").trim());if(t)return this.setState({bad:t[1]});if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.email.trim()))return this.setState({bad:"Check the email."});if(d&&!b)return this.setState({bad:"How many trucks?"});let p=Math.round(Number(String(S).replace(/[$,\s]/g,""))*100);if(!m&&!(p>=100))return this.setState({bad:"The price needs a number, like 599."});if(m)return k(()=>o&&o.addAgent(i.owner,i.email),()=>this.setState({v:{},toast:i.owner.trim()+" is invited."}));k(()=>o?o.add({name:i.name,industry:a.kind,biz_type:a.tax,units:String(b),owner:i.owner,phone:i.phone||"",email:i.email,language:a.lang,plan:y,price_cents:p,free_months:a.free?2:0,invite:(i.invite||"").trim()}):"sample",c=>this.setState({track:c,v:{},plan:"",free:!1,open:""}))},_={code:"sample",name:"Lakeview Haulers",sub:"Complete \xB7 4 trucks \xB7 $1,124 a month \xB7 free until March 1",first:"Omar",email:"omar@example.com",signed:!0,steps:[["invite","Invited","Dec 22",!0],["signed","Signed In","Omar F.",!0],["bank","Bank and Cards","2 accounts",!0],["qbo","QuickBooks","",!1],["trucks","Trucks and Trailers","4 trucks, 0 trailers",!0],["team","Team","3 drivers and a dispatcher",!0],["pay","Payroll","",!1],["year","The Last 12 Months","1,958 of 2,140 payments sorted",!1]]},l=a.track?o?o.setup.find(t=>t.code===a.track)||null:_:null,I={signed:"Waiting on Them",bank:"Waiting on Them",team:"Optional",pay:"Optional",rooms:"Waiting on Them",year:l&&l.steps.find(t=>t[0]==="bank")[3]?"Working on It":"After the Bank"},N=t=>{this.setState({v:{},open:"",toast:t})};return{isForm:!l,isTrack:!!l,title:l?l.name:"",sub:l?l.sub:"",backToForm:()=>this.setState({track:"",bad:"",open:""}),whoT:m?"The Agent":"The Business",kinds:z("kind",[["trucking","Trucking"],["child_care","Child Care"],["agent","Life Agent"]],a.kind),taxes:z("tax",[["llc1","Owner\u2019s Return"],["llcs","S Corp"],["llc2","Partnership"],["llcc","C Corp"]],a.tax),langs:z("lang",[["en","English"],["so","Somali"],["es","Spanish"]],a.lang),isBiz:!m,isAgent:m,isTruck:d,ownerK:m?"Name":"Owner\u2019s Name",pair:m?"":"ob-half",v:{name:i.name||"",units:i.units||"",owner:i.owner||"",email:i.email||"",phone:i.phone||"",invite:i.invite||"",price:S,mail:i.mail===void 0?l?l.email:"":i.mail,tNo:i.tNo||"",tModel:i.tModel||"",ccap:i.ccap===void 0?l&&l.ccap||"":i.ccap},set:Object.fromEntries(["name","units","owner","email","phone","invite","price","mail","tNo","tModel","ccap"].map(t=>[t,O(t)])),plans:f.map((t,p)=>({k:t[1],price:"$"+L(t).toLocaleString("en-US"),who:F[p],on:x(y===t[0]),pick:()=>this.setState({plan:t[0],v:{...a.v,price:void 0}})})),free:!!a.free,setFree:()=>this.setState({free:!a.free}),bad:a.bad||"",send:H,sendK:a.busy?"Sending\u2026":"Send Invite",hasSetup:!!o&&o.setup.some(t=>!t.done),setup:o?o.setup.filter(t=>!t.done).map(t=>({name:t.name,left:t.left,open:()=>this.setState({track:t.code,bad:""})})):[],steps:l?l.steps.map(([t,p,c,g])=>{let v={invite:l.signed?"":"Send Again",trucks:"Add a Trailer",ccap:g?"Change":"Set"}[t]||"",D=t==="qbo"&&!g;return{k:p,s:c,dot:"ob-dot"+(g?" ok":""),act:v,link:D,side:!v&&!D&&!g&&I[t]||"",go:()=>this.setState({open:a.open===t?"":t,bad:""}),isMail:t==="invite"&&a.open===t,isTrailer:t==="trucks"&&a.open===t,isCcap:t==="ccap"&&a.open===t}}):[],sendAgain:()=>k(()=>o&&o.again(l.id,i.mail===void 0?l.email:i.mail),()=>N("The invite is on its way.")),addTrailer:()=>/^[1-9]\d{0,3}$/.test(String(i.tNo||"").trim())?k(()=>o&&o.trailer(l.id,i.tNo,i.tModel||""),()=>N("Trailer added.")):this.setState({bad:"The trailer number is 1 to 4 digits."}),saveCcap:()=>i.ccap?k(()=>o&&o.ccap(l.id,i.ccap),()=>N("Saved.")):this.setState({bad:"Choose the day."}),hasToast:!!a.toast,toast:a.toast,closeToast:()=>this.setState({toast:""})}}},P=w.dark+w.frame+w.firm+`

body{margin:0}
a{color:#C9D2E0}a:hover{color:#E1E6EE}


.pl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.pc{position:relative;display:grid;align-content:start;gap:6px;padding:16px;border:2px solid var(--line);border-radius:14px;background:var(--panel);font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.pc[aria-checked=true]{border-color:var(--brand);background:var(--brandSoft)}
.pc .nm{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:16px;font-weight:600}
.pc .pr{font-size:22px;font-weight:600;letter-spacing:-.02em}.pc .pr small{font-size:13px;font-weight:500;color:var(--muted);letter-spacing:0}
.pc .who{font-size:13px;line-height:1.4;color:var(--ink2)}.pc .adds{font-size:12.5px;line-height:1.45;color:var(--muted)}
.pc .rp{font-size:12px;color:var(--muted)}
.cx{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 20px;padding:14px 16px;border-radius:12px;background:var(--panel2);border:1px solid var(--line)}
.cx h3{grid-column:1/-1;margin:0 0 2px;font-size:14px;font-weight:600}
.cx>span{display:flex;gap:8px;font-size:13.5px;line-height:1.4}.cx b{font-weight:650}.cx i{font-style:normal;color:var(--green);font-weight:600}
.cx small{display:block;color:var(--muted);font-size:12px}
.ps{display:grid;gap:6px;padding:14px 16px;border-radius:12px;border:1px solid var(--line)}
.ps .r{display:flex;justify-content:space-between;gap:12px;font-size:14px}.ps .r.t{padding-top:8px;border-top:1px solid var(--line2);font-size:16px;font-weight:600}
.ps .muted{color:var(--muted)}
.ck{display:flex;align-items:flex-start;gap:10px;min-height:44px;font-size:15px;line-height:1.4}.ck input{flex:none;width:20px;height:20px;margin-top:1px}
.ck small{display:block;font-size:12.5px;color:var(--muted)}
@media (max-width:900px){.pl,.cx{grid-template-columns:1fr}}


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
.main>div{max-width:1240px}
.solo .side{display:none}.solo .page{padding:4px 0 24px;max-width:none;gap:14px}.solo header.top{display:none}.solo .g2,.solo .hgrid,.solo .lib3,.solo .tools,.solo .legend,.solo .gl .goals,.solo .gl .g2,.solo .pl,.solo .cx,.solo .alias{grid-template-columns:minmax(0,1fr)}.solo .tiles,.solo .sum,.solo .gl .tot{grid-template-columns:repeat(2,minmax(0,1fr))}.solo .chart small{font-size:9px}.solo .statusbar{flex-wrap:wrap}.solo .stabs{flex-wrap:nowrap;overflow-x:auto}.solo .stab{flex:none;padding:0 12px;font-size:13px}
.solo .obwrap{padding:4px 0 24px!important;max-width:none!important}.solo .obback{display:none!important}.solo .obhead h1{display:none}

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
`,E=n=>e(r.Fragment,null,e("div",{className:n.phShell},e("aside",{className:"side","aria-label":"Desk"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"DeskSettingsDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},"YF"),e("b",null,"[Your Firm]"),e(h,{of:"mine"},e("span",{className:"dot a my-dot"}))),e("a",{className:"findb",href:"DeskFileDark.dc.html?find=1","aria-label":"Search clients and amounts",title:"Search clients and amounts"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"11",cy:"11",r:"6.5"}),e("path",{d:"M20 20l-4.2-4.2"})))),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,e("div",{className:"navlab"},"Business"),`
      `,e("a",{className:"nav",href:"DeskHomeDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e(h,{of:"fraud"},e("span",{className:"cnt red",title:"Urgent"},"1")),e(h,{of:"review"},e("span",{className:"cnt"},"15"))),`
      `,e("a",{className:"nav",href:"DeskMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e(h,{of:"messages"},e("span",{className:"cnt"},"2"))),`
      `,e("a",{className:"nav",href:"DeskFileDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 5.300a3.200 3.200 0 1 0 0 6.400a3.200 3.200 0 1 0 0-6.400M3.500 19c.7-3 3-4.600 5.500-4.600s4.800 1.600 5.500 4.600M15.500 5.600a3 3 0 0 1 0 5.800M17.500 14.600c1.600.6 2.600 2 3 4.400"})),e("span",null,"Clients")),`
      `,e("a",{className:"nav",href:"DeskPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5.5 6h13A2.5 2.500 0 0 1 21 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 15.500v-7A2.500 2.500 0 0 1 5.500 6zM12 9.400a2.600 2.600 0 1 0 0 5.200a2.600 2.600 0 1 0 0-5.200M6.500 9.500v.01M17.500 14.500v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"DeskDeadlinesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 5h12a2.500 2.500 0 0 1 2.500 2.500v10A2.500 2.500 0 0 1 18 20H6a2.500 2.500 0 0 1-2.500-2.500v-10A2.500 2.500 0 0 1 6 5zM3.500 10h17M8 3v4M16 3v4"})),e("span",null,"Deadlines")),`
      `,e("a",{className:"nav",href:"DeskBillingDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 10.500h18M7 14.500h4"})),e("span",null,"Billing"),e(h,{of:"bill"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskBooksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 6.500C10.300 5.300 8 4.700 4 4.700v13c4 0 6.300.6 8 1.800 1.700-1.200 4-1.800 8-1.800v-13c-4 0-6.300.6-8 1.800zM12 6.500v13"})),e("span",null,"Books")),`
    `),e("div",null,e("div",{className:"navlab"},"Personal"),`
      `,e("a",{className:"nav",href:"DeskMoneyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16v12H4zM4 7l3-3h10v3M15 13h2"})),e("span",null,"Overview")),`
      `,e("a",{className:"nav",href:"DeskHistoryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DeskTaxDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"DeskDocsDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"DeskMineDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M3.500 8.500A2.500 2.500 0 0 1 6 6h11.500v3M3.500 8.500V17A2.500 2.500 0 0 0 6 19.500h13a1.500 1.500 0 0 0 1.500-1.500v-7.500A1.500 1.500 0 0 0 19 9H6A2.500 2.500 0 0 1 3.500 8.500zM16.500 14.200v.01"})),e("span",null,"My Money"),e(h,{of:"money"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
    `),e("div",null,e("div",{className:"navlab"},"System"),`
      `,e("a",{className:"nav",href:"DeskAccuracyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3.500l7 3v5.200c0 4.300-3 7.400-7 8.800-4-1.400-7-4.500-7-8.800V6.500zM9 12l2 2 4-4"})),e("span",null,"System"),e(h,{of:"system"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLinksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})),e("span",null,"Connections"),e(h,{of:"links"},e("span",{className:"dot r",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLibraryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6.500 3.500H18v14H6.500A2 2 0 0 0 4.500 19.500V5.500a2 2 0 0 1 2-2zM4.500 19.500a1.500 1.500 0 0 0 1.500 1.500H18M8.500 7.500h6"})),e("span",null,"Library"),e(h,{of:"lib"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
    `)),`
  `),e("main",{className:"main",style:{background:"var(--bg)",fontFamily:"Geist, system-ui, sans-serif",color:"var(--ink)",fontVariantNumeric:"tabular-nums"}},`

  `,e("div",{className:"ob"},`
    `,n.isForm?e(r.Fragment,null,e("header",{className:"ob-top ob-form"},e("a",{className:"fl-back",href:"DeskFileDark.dc.html","data-back":!0},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Back"),e("h1",null,"Add a Client"))):null,`
    `,n.isTrack?e(r.Fragment,null,e("header",{className:"ob-top"},e("button",{type:"button",className:"fl-back",onClick:n.backToForm,"data-back":!0},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Back"),e("h1",null,s(n.title)),e("span",null,s(n.sub)))):null,`
    `,n.isForm?e(r.Fragment,null,e("div",{className:"ob-two"},`
      `,e("section",{className:"ob-c"},e("h2",null,s(n.whoT)),`
        `,e("div",{className:"ob-chips",role:"radiogroup","aria-label":"Kind of business"},u(n.kinds,(a,o)=>e(r.Fragment,{key:o},e("button",{type:"button",role:"radio",className:"ob-chip","aria-checked":a?.on,onClick:a?.pick},s(a?.k))))),`
        `,n.isBiz?e(r.Fragment,null,e("label",{className:"ob-f"},e("span",null,"Business Name"),e("input",{type:"text",value:n.v?.name??"",onChange:n.set?.name})),`
        `,e("div",{className:"ob-g"},"Taxed As",e("div",{className:"ob-chips",role:"radiogroup","aria-label":"Taxed as"},u(n.taxes,(a,o)=>e(r.Fragment,{key:o},e("button",{type:"button",role:"radio",className:"ob-chip","aria-checked":a?.on,onClick:a?.pick},s(a?.k)))))),`
        `,n.isTruck?e(r.Fragment,null,e("label",{className:"ob-f"},e("span",null,"Trucks"),e("input",{type:"text",value:n.v?.units??"",onChange:n.set?.units,inputMode:"numeric",maxLength:"3"}))):null):null,`
        `,e("label",{className:"ob-f"},e("span",null,s(n.ownerK)),e("input",{type:"text",value:n.v?.owner??"",onChange:n.set?.owner,autoComplete:"off"})),`
        `,e("div",{className:n.pair},e("label",{className:"ob-f"},e("span",null,"Email"),e("input",{type:"text",value:n.v?.email??"",onChange:n.set?.email,inputMode:"email",autoComplete:"off"})),n.isBiz?e(r.Fragment,null,e("label",{className:"ob-f"},e("span",null,"Mobile Phone"),e("input",{type:"text",value:n.v?.phone??"",onChange:n.set?.phone,inputMode:"tel",autoComplete:"off"}))):null),`
        `,n.isBiz?e(r.Fragment,null,e("div",{className:"ob-g"},"Language",e("div",{className:"ob-chips",role:"radiogroup","aria-label":"Language"},u(n.langs,(a,o)=>e(r.Fragment,{key:o},e("button",{type:"button",role:"radio",className:"ob-chip","aria-checked":a?.on,onClick:a?.pick},s(a?.k))))))):null,`
      `),`
      `,e("div",{style:{display:"grid",gap:"14px"}},`
        `,e("section",{className:"ob-c"},n.isBiz?e(r.Fragment,null,e("h2",null,"Plan"),`
          `,u(n.plans,(a,o)=>e(r.Fragment,{key:o},e("button",{type:"button",role:"radio",className:"ob-plan","aria-checked":a?.on,onClick:a?.pick},e("b",null,s(a?.k)),e("b",null,s(a?.price)),e("small",null,s(a?.who))))),`
          `,e("label",{className:"ob-f"},e("span",null,"Price a Month"),e("input",{type:"text",value:n.v?.price??"",onChange:n.set?.price,inputMode:"decimal"})),`
          `,e("label",{className:"ob-free"},e("span",null,"First Two Months Free"),e("input",{type:"checkbox",checked:n.free??!1,onChange:n.setFree})),`
          `,e("label",{className:"ob-f"},e("span",null,"Invite Code, If They Have One"),e("input",{type:"text",value:n.v?.invite??"",onChange:n.set?.invite,autoComplete:"off",autoCapitalize:"characters",maxLength:"80",placeholder:"SAHRA-NF"}))):null,`
          `,n.isAgent?e(r.Fragment,null,e("h2",null,"Their Own App"),e("span",{style:{fontSize:"15px",lineHeight:"1.5",color:"var(--muted)"}},"They get the Life Agent app with an empty book. Only they can see what\u2019s in it.")):null,`
          `,n.bad?e(r.Fragment,null,e("p",{className:"ob-bad",role:"alert"},s(n.bad))):null,`
          `,e("button",{type:"button",className:"pn-b pri",onClick:n.send},s(n.sendK)),`
        `),`
        `,n.hasSetup?e(r.Fragment,null,e("section",{className:"ob-c",style:{gap:"0"}},e("h2",{style:{paddingBottom:"8px"}},"Still Setting Up"),u(n.setup,(a,o)=>e(r.Fragment,{key:o},e("button",{type:"button",className:"ob-list",onClick:a?.open},s(a?.name),e("span",null,s(a?.left))))))):null,`
      `),`
    `)):null,`
    `,n.isTrack?e(r.Fragment,null,e("section",{className:"ob-c",style:{gap:"0",maxWidth:"760px"}},u(n.steps,(a,o)=>e(r.Fragment,{key:o},e("div",{className:"ob-row"},e("span",{className:a?.dot},e("svg",{"aria-hidden":"true",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"}))),e("span",null,e("b",null,s(a?.k)),a?.s?e(r.Fragment,null,e("small",null,s(a?.s))):null),`
      `,e("span",null,a?.act?e(r.Fragment,null,e("button",{type:"button",className:"ob-act",onClick:a?.go},s(a?.act))):null,a?.link?e(r.Fragment,null,e("a",{className:"ob-act",href:"DeskLinksDark.dc.html"},"Connect")):null,a?.side?e(r.Fragment,null,e("span",{className:"ob-side"},s(a?.side))):null),`
      `,a?.isMail?e(r.Fragment,null,e("span",{className:"ob-more"},e("label",{className:"ob-f"},e("span",null,"Email"),e("input",{type:"text",value:n.v?.mail??"",onChange:n.set?.mail,inputMode:"email"})),e("button",{type:"button",className:"ob-act",onClick:n.sendAgain},"Send"))):null,`
      `,a?.isTrailer?e(r.Fragment,null,e("span",{className:"ob-more"},e("label",{className:"ob-f"},e("span",null,"Trailer Number"),e("input",{type:"text",value:n.v?.tNo??"",onChange:n.set?.tNo,inputMode:"numeric",maxLength:"4"})),e("label",{className:"ob-f"},e("span",null,"Make and Year"),e("input",{type:"text",value:n.v?.tModel??"",onChange:n.set?.tModel})),e("button",{type:"button",className:"ob-act",onClick:n.addTrailer},"Add"))):null,`
      `,a?.isCcap?e(r.Fragment,null,e("span",{className:"ob-more"},e("label",{className:"ob-f"},e("span",null,"First Day on a CCAP Bill"),e("input",{type:"date",value:n.v?.ccap??"",onChange:n.set?.ccap})),e("button",{type:"button",className:"ob-act",onClick:n.saveCcap},"Save"))):null,`
      `))),n.bad?e(r.Fragment,null,e("p",{className:"ob-bad",role:"alert"},s(n.bad))):null)):null,`
  `),`
  `,n.hasToast?e(r.Fragment,null,e("div",{role:"status",className:"fl-toast"},e("span",null,s(n.toast)),e("button",{type:"button",onClick:n.closeToast},"OK"))):null))),J=B({name:"DeskOnboardDark",Component:C,view:E,styles:P,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{J as a};
