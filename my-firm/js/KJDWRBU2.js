import{a as y,c as d,d as S,e as p,g as x,i as v,j as e,k as B,l as W,n as E}from"./NQYSFAQ2.js";var z=W("DeskMessagesDark"),L=class extends B{constructor(n){super(n);let l=null;try{l=n.phone==="yes"?null:new URLSearchParams(z.search).get("c")}catch{}let o=n.live&&n.live.asked;this.state={sel:o||n.startThread||(n.live?null:l)||"river",fil:"all",chat:!!o}}renderVals(){let n="DeskMessagesDark.dc.html",l="DeskMessages.dc.html",h=!1;try{h=window.top===window&&/DeskMessagesDark.dc.html$/.test(z.pathname)}catch{}if(h&&!this.__lookChecked){this.__lookChecked=!0;let m=null;try{m=localStorage.getItem("deskLook")}catch{}if(m=m||"dark",m==="dark"&&!1||m==="light")try{z.replace(l+z.search)}catch{}}let s=this.__rv()||{},f=this.props.phone==="yes";return s.phShell=f?"shell solo":"shell",s.mCls=f?"m-wrap one":"m-wrap",s.showL=!f||!this.state.chat,s.showC=!f||!!this.state.chat,s.isPh=f,s.backL=()=>this.setState({chat:!1}),s.saveLook=()=>{try{localStorage.setItem("deskLook","light")}catch{}},s}componentDidMount(){this.props.live&&this.props.live.asked&&this.props.live.took()}__rv(){if(this.props.live)return this.props.live.view(this.state,a=>this.setState(a));let n=(a,t,r,b)=>({text:a,when:t,about:b||"",sub:r||"",hasSub:!!r,side:"them"}),l=(a,t)=>({text:a,when:t,about:"",sub:"",hasSub:!1,side:"you"}),o=[{id:"nomad",name:"Nomad Kitchen",who:"Lena K.",lang:"English",tag:"Tue",n:1,msgs:[l("Hi Lena, there was a $1,140 cash deposit on Dec 12. What was it from?","Tue, Dec 22 \xB7 7:20 AM"),n("The cash on the 12th was tips from the weekend.","Tue, Dec 22 \xB7 8:02 PM")]},{id:"river",name:"Riverline Trucking",who:"Hassan A.",lang:"Writes in Somali \xB7 you see English",tag:"Today",msgs:[l("Good morning! Your November report is in Documents. One question: the $4,850 at Twin Ports Truck Repair. Was the transmission repaired or replaced?","Mon, Dec 21 \xB7 7:05 AM"),n("It was repaired, not replaced.","Mon, Dec 21 \xB7 9:12 AM \xB7 translated from Somali","Original: Waa la dayactiray, lama beddelin."),l("Thank you! I\u2019ve recorded it as a repair and added the invoice to your Tax Package. Your tax preparer makes the final call.","Mon, Dec 21 \xB7 9:40 AM"),l("Your fuel card stopped updating yesterday. When you have 30 seconds, press Reconnect on your Dashboard.","Tue, Dec 22 \xB7 6:31 AM \xB7 reminder"),n("Voice note \xB7 0:24 \xB7 played in Somali, shown in English","Tue, Dec 22 \xB7 9:58 PM","Written out: \u201CThe repair shop sent a second invoice for the same transmission job, $480 more. I didn\u2019t agree to that. What should I do?\u201D \xB7 What he\u2019s asking: Twin Ports billed $480 again for the Dec 21 job; the bank shows no second charge yet. Drafted reply below."),l("Your fuel card is connected again, thank you. Your fuel costs and fuel tax report (IFTA) are up to date.","Wed, Dec 23 \xB7 6:30 AM"),l("Draft, waiting for you: Thanks, Hassan. Don\u2019t pay it yet. The Dec 21 invoice was paid in full ($4,850). Ask Twin Ports what the $480 is for; if it\u2019s a mistake, they should cancel it. Send me a photo of the new invoice.","Ready to send \xB7 not sent")]},{id:"sunrise-amina",name:"Sunrise Child Care",who:"Amina",job:"Manager",lang:"English",tag:"Sat",msgs:[n("This was snacks and paper towels for the toddler room. Nothing personal on it.","Fri, Dec 18 \xB7 5:20 PM","","Costco \xB7 $412.18"),l("Perfect, that\u2019s all I needed. Next time you can write that on the receipt before you take the photo.","Sat, Dec 19 \xB7 7:15 AM"),n("Will do, thank you!","Sat, Dec 19 \xB7 9:02 AM")]},{id:"sunrise-fartun",name:"Sunrise Child Care",who:"Fartun A.",job:"Assistant",lang:"English",tag:"Tue",n:2,msgs:[n("I bought wipes and gloves with my own money. Which photo do you need, the receipt or the card?","Tue, Dec 22 \xB7 2:20 PM"),n("It was $23.40 at Target.","Tue, Dec 22 \xB7 2:21 PM")]},{id:"riverline-amina",name:"Riverline Trucking",who:"Amina",job:"Dispatcher",lang:"English",tag:"Dec 15",msgs:[n("This receipt came out faded. Is my photo good enough?","Mon, Dec 14 \xB7 4:12 PM","","Lakeside Fuel \xB7 $54.21"),l("Yes, I can read all of it. Thank you, Amina.","Tue, Dec 15 \xB7 7:05 AM")]},{id:"cedar",name:"Cedar Cleaning Co.",who:"Dana P.",lang:"Writes in Spanish \xB7 you see English",tag:"Dec 6",msgs:[l("Your November report is ready in Documents.","Sun, Dec 6 \xB7 7:15 AM"),n("Thanks!","Sun, Dec 6 \xB7 9:30 AM")]},{id:"blue",name:"Bluewave Logistics",who:"Omar S.",lang:"English",tag:"Dec 6",msgs:[l("Your November report is ready in Documents.","Sun, Dec 6 \xB7 7:12 AM")]},{id:"sun",name:"Sunrise Child Care",who:"Ayaan W.",lang:"English",tag:"Dec 6",msgs:[l("Your November report is ready in Documents.","Sun, Dec 6 \xB7 7:10 AM")]}],h={"riverline-amina":{color:"#2563EB",plan:"Complete \xB7 3 trucks",speed:"Same day",need:"8 need you",langName:"English"},"sunrise-amina":{color:"#0F766E",plan:"Books + Tax \xB7 3 sites",speed:"Same day",need:"1 needs you",langName:"English"},"sunrise-fartun":{color:"#0F766E",plan:"Books + Tax \xB7 3 sites",speed:"Same day",need:"1 needs you",langName:"English"},nomad:{color:"#334155",plan:"Books \xB7 restaurant",speed:"Same evening",need:"4 need you",langName:"English"},river:{color:"#2563EB",plan:"Complete \xB7 3 trucks",speed:"About 2 hours",need:"8 need you",langName:"Somali"},sun:{color:"#0F766E",plan:"Books + Tax \xB7 3 sites",speed:"Next morning",need:"1 needs you",langName:"English"},blue:{color:"#0E7490",plan:"Books \xB7 4 trucks",speed:"Same day",need:"1 needs you",langName:"English"},cedar:{color:"#4D7C0F",plan:"Books \xB7 cleaning",speed:"Same day",need:"1 needs you",langName:"Spanish"}},s=this.state;s.gone&&(o[1].msgs=o[1].msgs.filter(a=>!/^Draft/.test(a.text))),o.forEach(a=>{((s.sent||{})[a.id]||[]).forEach(t=>{a.msgs.push(l(t,"Just now")),a.tag="Now"})});let f=(a,t)=>({sent:Object.assign({},s.sent,{[a]:((s.sent||{})[a]||[]).concat([t])})}),m=a=>a.msgs.some(t=>/^Draft/.test(t.text)),k={Now:9,Today:8,Tue:7,Sat:6,"Dec 15":5},C=a=>(a.n?100:0)+(a.id==="nomad"?1:0)+(k[a.tag]||0),A=o.slice().sort((a,t)=>C(t)-C(a)),j=a=>a.split(" ").map(t=>t[0]).slice(0,2).join(""),T=(a,t)=>()=>this.setState(Object.assign({sel:a,chat:!0,fwd:null},t||{})),w=a=>a.n&&!((s.sent||{})[a.id]||[]).length?a.n:0,F=Array.from(new Set(A.map(a=>a.name))).map(a=>{let t=A.filter(r=>r.name===a);return{name:a,initial:j(a),tag:t.slice().sort((r,b)=>(k[b.tag]||0)-(k[r.tag]||0))[0].tag,show:s.fil==="all"||t.some(r=>w(r)||m(r)),people:t.map(r=>({who:r.who,job:r.job||"Owner",n:w(r)?String(w(r)):"",nLabel:w(r)+" waiting for your reply",wait:w(r)||m(r)?"true":"false",ready:m(r),cur:r.id===s.sel?"true":"false",open:T(r.id)}))}}).filter(a=>a.show),c=o.find(a=>a.id===s.sel)||o[1],g=h[c.id],O=a=>/Somali/.test(a.lang)?"Somali":/Spanish/.test(a.lang)?"Spanish":"";return{tap:Object.fromEntries(["A new message opens: pick a client.","Sent. Translated and delivered in the app.","The draft opens for editing.","Draft discarded. Nothing was sent."].map((a,t)=>["b"+t,()=>this.setState({toast:a})])),hasToast:!!s.toast,toastMsg:s.toast||"",closeToast:()=>this.setState({toast:null}),fil:[["all","All"],["unread","Needs Reply"]].map(([a,t])=>({label:t,sel:s.fil===a?"true":"false",pick:()=>this.setState({fil:a})})),groups:F,cur:{none:!1,name:c.name,who:c.who,me:j(c.who),line:(c.job||"Owner")+" \xB7 "+c.name+(g.langName==="English"?"":" \xB7 Writes in "+g.langName),plan:g.plan,speed:g.speed,need:g.need,needCls:"pill am",langName:g.langName,hint:g.langName==="English"?"Write to "+c.who.split(" ")[0]:"Write in English \xB7 "+c.who.split(" ")[0]+" reads it in "+g.langName,first:c.who.split(" ")[0],speedLower:g.speed.toLowerCase(),langLine:g.langName==="English"?"English":"Writes in "+g.langName,reply:"Answers "+g.speed.toLowerCase(),msgs:c.msgs.map((a,t)=>{let r=o.filter(u=>u.name===c.name&&u.id!==c.id),b=u=>T(u.id,{txt:"From "+(a.side==="you"?"me":c.who)+": \u201C"+(/^Voice note/.test(a.text)?a.sub.replace(/^Written out: “/,"").replace(/”.*$/,""):a.text)+"\u201D"}),D=r.length>1,N=/^Draft/.test(a.text),M=/^Voice note/.test(a.text);return{...a,fwd:r.length?D?()=>this.setState({fwd:s.fwd===t?null:t}):b(r[0]):null,fwdK:D||!r.length?"Forward":"Forward to "+r[0].who,asks:D&&s.fwd===t,to:r.map(u=>({k:u.who+" \xB7 "+(u.job||"Owner"),go:b(u)})),isDraft:N,isMsg:!N,isVoice:M,long:"0:24",isText:!M,body:M?a.sub.replace(/^Written out: “/,"").replace(/”.*$/,""):a.text,when:a.when.replace(/^[A-Z][a-z]{2}, /,"").replace(" \xB7 translated"," \xB7 Translated"),text:N?a.text.replace(/^Draft, waiting for you: /,""):a.text}})},txt:s.txt||"",typ:a=>this.setState({txt:a.target.value}),send:a=>{a&&a.preventDefault&&a.preventDefault();let t=(s.txt||"").trim();t&&this.setState(Object.assign({txt:""},f(c.id,t)))},workOn:"",fileQ:"",sendAs:"Send in Somali",sendDraft:()=>{let a=c.msgs.find(t=>/^Draft/.test(t.text));a&&this.setState(Object.assign({gone:!0},f("river",a.text.replace(/^Draft, waiting for you: /,""))))},editDraft:()=>{let a=c.msgs.find(t=>/^Draft/.test(t.text));a&&this.setState({gone:!0,txt:a.text.replace(/^Draft, waiting for you: /,"")})},dropDraft:()=>this.setState({gone:!0,toast:"Draft discarded. Nothing was sent."}),quick:["Thanks, got it!","Please snap the receipt","I\u2019ll check and reply today"].map(a=>({t:a,use:()=>this.setState({toast:"Added to the message box: \u201C"+a+"\u201D"})}))}}},H=y.dark+y.frame+y.firm+`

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

.mtop{display:flex;align-items:flex-end;justify-content:space-between;gap:16px}
.mwrap{display:grid;grid-template-columns:340px minmax(0,1fr);height:100vh;min-height:640px;overflow:hidden;background:var(--panel)}
.mhead{display:flex;align-items:center;justify-content:space-between;padding:20px 16px 4px}
.facts{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;color:var(--muted)}
.facts span+span::before{content:'\xB7';margin-right:14px;color:var(--faint)}
.chead{padding:16px 24px !important}
.msgs{padding:24px 40px !important}
.compose{padding:12px 40px 18px !important}
.bub{max-width:66% !important}
.mlist{display:flex;flex-direction:column;border-right:1px solid var(--line2);min-height:0}
.msearch{display:flex;align-items:center;gap:8px;margin:14px;height:38px;padding:0 12px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--faint);font-size:13px}
.mfil{display:flex;gap:6px;padding:0 14px 12px;border-bottom:1px solid var(--line2)}
.mf{height:28px;padding:0 11px;border-radius:999px;border:1px solid var(--line);background:var(--panel);font:600 12px Geist,system-ui,sans-serif;color:var(--ink2);cursor:pointer}
.mf[aria-selected=true]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.threads{overflow-y:auto;flex:1}
.th{display:flex;gap:12px;width:100%;padding:14px;border:0;border-bottom:1px solid var(--line2);background:transparent;font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.th:hover{background:var(--panel2)}
.th[aria-current=true]{background:var(--brandSoft);box-shadow:inset 3px 0 0 var(--brand)}
.tav{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;font-size:13px;font-weight:600;position:relative}
.tav i{position:absolute;right:-3px;top:-3px;width:11px;height:11px;border-radius:50%;background:#2E90FA;border:2px solid var(--panel)}
.tb{flex:1;min-width:0;display:grid;gap:3px}
.tn{display:flex;justify-content:space-between;gap:8px;font-size:14px;font-weight:650}
.tn small{font-size:12px;font-weight:500;color:var(--faint);white-space:nowrap}
.tl2{font-size:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tl2.strong{color:var(--ink);font-weight:600}
.tags{display:flex;gap:6px;margin-top:2px}
.convo{display:flex;flex-direction:column;min-width:0;min-height:0}
.chead{display:flex;align-items:center;gap:12px;padding:14px 22px;border-bottom:1px solid var(--line2)}
.chead b{font-size:16px;font-weight:600}
.msgs{flex:1;overflow-y:auto;padding:22px;display:flex;flex-direction:column-reverse;gap:14px;background:linear-gradient(180deg,var(--panel2),var(--panel) 160px)}
.day{align-self:center;font-size:12px;font-weight:600;letter-spacing:.04em;color:var(--faint);text-transform:uppercase}
.bub{max-width:74%;display:grid;gap:6px}
.bub.them{align-self:flex-start}.bub.you{align-self:flex-end;justify-items:end}
.bt{padding:11px 14px;border-radius:16px;font-size:14.5px;line-height:1.5}
.them .bt{background:var(--panel);border:1px solid var(--line);border-bottom-left-radius:6px}
.you .bt{background:var(--brand);color:var(--onBrand);border-bottom-right-radius:6px}
.orig{font-size:12.5px;line-height:1.5;color:var(--muted);padding:8px 12px;border-radius:12px;background:var(--panel2);border:1px dashed var(--line)}
.when{font-size:12px;color:var(--faint)}
.voice{display:flex;align-items:center;gap:10px}
.voice .wave{flex:1;height:22px;background:repeating-linear-gradient(90deg,var(--brand) 0 2px,transparent 2px 5px);mask:linear-gradient(90deg,#000 0 70%,rgba(0,0,0,.25) 70%);border-radius:4px;min-width:120px}
.play{flex:none;width:30px;height:30px;border-radius:50%;background:var(--brand);color:var(--onBrand);display:grid;place-items:center;font-size:12px}
.draftc{align-self:stretch;display:grid;gap:10px;padding:14px 16px;border-radius:14px;border:1px solid var(--brandLine);background:var(--brandSoft)}
.draftc p{margin:0;font-size:14.5px;line-height:1.55;color:var(--ink)}
.compose{border-top:1px solid var(--line2);padding:12px 16px 14px;display:grid;gap:10px}
.quick{display:flex;flex-wrap:wrap;gap:6px}
.qr{height:28px;padding:0 11px;border-radius:999px;border:1px solid var(--line);background:var(--panel);font:500 12.5px Geist,system-ui,sans-serif;color:var(--ink2);cursor:pointer}
.qr:hover{border-color:var(--brandLine);background:var(--brandSoft)}
.cbox{display:flex;align-items:flex-end;gap:10px;padding:8px 8px 8px 14px;border-radius:14px;border:1px solid var(--line);background:var(--panel)}
.cbox:focus-within{border-color:var(--brand);box-shadow:var(--focus)}
.cbox textarea{flex:1;border:0;outline:0;resize:none;min-height:44px;font:14.5px/1.5 Geist,system-ui,sans-serif;color:var(--ink);background:transparent;padding:6px 0}
.rail{border-left:1px solid var(--line2);padding:18px;display:grid;gap:16px;align-content:start;overflow-y:auto}
.rk{display:grid;gap:10px}
.kv2{display:flex;justify-content:space-between;gap:12px;font-size:13px}.kv2 span:first-child{color:var(--muted)}.kv2 span:last-child{font-weight:600;text-align:right}
.lab{display:block;font-size:12px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--faint)}
.open{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel);font-size:13px;color:var(--ink);text-decoration:none}
.open:hover{border-color:var(--brandLine);background:var(--brandSoft)}
.note{font-size:12.5px;line-height:1.5;color:var(--muted);padding:10px 12px;border-radius:11px;background:var(--panel2)}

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

.m-wrap{display:grid;grid-template-columns:330px minmax(0,1fr);height:100vh;min-height:560px}.m-list{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--line)}.m-th{flex:1;overflow-y:auto;padding:0 10px 14px;display:grid;gap:4px;align-content:start}
.m-list .seg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));justify-self:stretch;gap:2px}.m-list .seg button{padding:0;font-size:14px}.m-h .btn{flex:none}@media (max-width:1120px){.m-h .btn:first-of-type{display:none}}
.m-c{display:flex;flex-direction:column;min-width:0;min-height:0;background:radial-gradient(60% 40% at 50% 8%,var(--brandSoft),transparent 74%)}.m-h{display:flex;align-items:center;gap:12px;padding:16px 28px;border-bottom:1px solid var(--line)}
.m-m{flex:1;overflow-y:auto;padding:24px 28px;display:flex;flex-direction:column-reverse;scrollbar-width:thin;scrollbar-color:var(--line) transparent}.m-in{width:100%;max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:18px}
.m-b{max-width:78%;display:grid;gap:6px}.m-b.them{align-self:flex-start}.m-b.you{align-self:flex-end;justify-items:end}.m-b .bt{padding:12px 16px;border-radius:18px;border:0;font-size:15.5px;line-height:1.5}.m-b.them .bt{background:var(--panel2);border:1px solid var(--line);border-bottom-left-radius:6px}.m-b.you .bt{background:linear-gradient(135deg,var(--brand),#2D76CC);color:var(--onBrand);border-bottom-right-radius:6px}.m-w{font-size:13px;color:var(--muted)}
.m-v{display:flex;align-items:center;gap:8px;margin-bottom:6px;font-size:14px;font-weight:600;color:var(--brand)}
.m-f{position:relative;display:flex;gap:10px;margin:0 auto;padding:8px 28px 22px;width:100%;max-width:816px;box-sizing:border-box}.m-f input{flex:1;min-width:0;height:56px;padding:0 104px 0 22px;border:1px solid var(--line);border-radius:28px;background:var(--bg);font:400 15.5px Geist,system-ui,sans-serif;color:var(--ink)}.m-f input:focus{outline:2px solid var(--brand);outline-offset:1px}.m-f .btn{position:absolute;right:34px;top:14px;height:44px;padding:0 20px;border-radius:22px}.one .m-f .btn{right:6px}
.m-wrap.one{display:block;height:auto;min-height:0}.one .m-list{border:0}.one .m-top{padding:0 0 12px!important}.one .m-top .title{display:none}.one .seg{margin:0 0 10px!important;justify-self:stretch}.one .m-th{padding:0}.one .m-c{min-height:640px}.one .m-h{padding:6px 0 14px}.one .m-m{padding:18px 0;flex:1}.one .m-b{max-width:88%}.one .m-f{padding:8px 0 0}
@media (max-width:900px){.m-wrap{grid-template-columns:minmax(0,1fr);height:auto}.m-list{border-right:0}.m-c{min-height:70vh}.m-m{padding:20px 16px}.m-h{flex-wrap:wrap;padding:14px 16px}.m-f{padding:8px 16px 16px}}


.shell{grid-template-columns:246px minmax(0,1fr)}



.acctme[aria-current=page]{background:var(--sideOn)}.acctme[aria-current=page] .mark{background:var(--side)}

.sidenav>div+div{padding-top:20px;border-top:1px solid var(--sideLine)}



.lrow{box-sizing:border-box}
.top .eyebrow{order:2;color:var(--muted);font-size:14px;font-weight:400}.top .title{font-size:30px;font-weight:600;letter-spacing:-.025em}
@media (max-width:900px){.shell{grid-template-columns:minmax(0,1fr)}}
@media (min-width:901px) and (max-height:740px){.side .nav{min-height:40px;margin-bottom:2px}.sidenav>div+div{padding-top:14px}}
`,I=i=>e(d.Fragment,null,e("div",{className:i.phShell},`
  `,e("aside",{className:"side","aria-label":"Desk"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"DeskSettingsDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},"YF"),e("b",null,"[Your Firm]"),e(x,{of:"mine"},e("span",{className:"dot a my-dot"}))),e("a",{className:"findb",href:"DeskFileDark.dc.html?find=1","aria-label":"Search clients and amounts",title:"Search clients and amounts"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"11",cy:"11",r:"6.5"}),e("path",{d:"M20 20l-4.2-4.2"})))),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,e("div",{className:"navlab"},"Business"),`
      `,e("a",{className:"nav",href:"DeskHomeDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e(x,{of:"fraud"},e("span",{className:"cnt red",title:"Urgent"},"1")),e(x,{of:"review"},e("span",{className:"cnt"},"15"))),`
      `,e("a",{className:"nav",href:"DeskMessagesDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e(x,{of:"messages"},e("span",{className:"cnt"},"2"))),`
      `,e("a",{className:"nav",href:"DeskFileDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 5.300a3.200 3.200 0 1 0 0 6.400a3.200 3.200 0 1 0 0-6.400M3.500 19c.7-3 3-4.600 5.500-4.600s4.800 1.600 5.500 4.600M15.500 5.600a3 3 0 0 1 0 5.800M17.500 14.600c1.600.6 2.600 2 3 4.400"})),e("span",null,"Clients")),`
      `,e("a",{className:"nav",href:"DeskPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5.5 6h13A2.5 2.500 0 0 1 21 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 15.500v-7A2.500 2.500 0 0 1 5.500 6zM12 9.400a2.600 2.600 0 1 0 0 5.200a2.600 2.600 0 1 0 0-5.200M6.500 9.500v.01M17.500 14.500v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"DeskDeadlinesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 5h12a2.500 2.500 0 0 1 2.500 2.500v10A2.500 2.500 0 0 1 18 20H6a2.500 2.500 0 0 1-2.500-2.500v-10A2.500 2.500 0 0 1 6 5zM3.500 10h17M8 3v4M16 3v4"})),e("span",null,"Deadlines")),`
      `,e("a",{className:"nav",href:"DeskBillingDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 10.500h18M7 14.500h4"})),e("span",null,"Billing"),e(x,{of:"bill"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskBooksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 6.500C10.300 5.300 8 4.700 4 4.700v13c4 0 6.300.6 8 1.800 1.700-1.200 4-1.800 8-1.800v-13c-4 0-6.300.6-8 1.800zM12 6.500v13"})),e("span",null,"Books")),`
    `),e("div",null,e("div",{className:"navlab"},"Personal"),`
      `,e("a",{className:"nav",href:"DeskMoneyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16v12H4zM4 7l3-3h10v3M15 13h2"})),e("span",null,"Overview")),`
      `,e("a",{className:"nav",href:"DeskHistoryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DeskTaxDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"DeskDocsDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"DeskMineDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M3.500 8.500A2.500 2.500 0 0 1 6 6h11.500v3M3.500 8.500V17A2.500 2.500 0 0 0 6 19.500h13a1.500 1.500 0 0 0 1.500-1.500v-7.500A1.500 1.500 0 0 0 19 9H6A2.500 2.500 0 0 1 3.500 8.500zM16.500 14.200v.01"})),e("span",null,"My Money"),e(x,{of:"money"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
    `),e("div",null,e("div",{className:"navlab"},"System"),`
      `,e("a",{className:"nav",href:"DeskAccuracyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3.500l7 3v5.200c0 4.300-3 7.400-7 8.800-4-1.400-7-4.500-7-8.800V6.500zM9 12l2 2 4-4"})),e("span",null,"System"),e(x,{of:"system"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLinksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})),e("span",null,"Connections"),e(x,{of:"links"},e("span",{className:"dot r",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLibraryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6.500 3.500H18v14H6.500A2 2 0 0 0 4.500 19.500V5.500a2 2 0 0 1 2-2zM4.500 19.500a1.500 1.500 0 0 0 1.500 1.500H18M8.500 7.500h6"})),e("span",null,"Library"),e(x,{of:"lib"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
    `)),`
  `),`
  `,e("main",{className:"main"},e("section",{className:i.mCls},`
      `,i.showL?e(d.Fragment,null,e("div",{className:"m-list"},e("div",{className:"f-hd m-top",style:{padding:"24px 20px 14px"}},e("h1",{className:"title",style:{margin:"0",fontSize:"26px"}},"Messages"),e("button",{type:"button",className:"btn pri sm",onClick:i.tap?.b0},"New")),`
        `,e("div",{className:"seg",role:"tablist","aria-label":"Show",style:{margin:"0 20px 14px"}},v(i.fil,(n,l)=>e(d.Fragment,{key:l},e("button",{type:"button",role:"tab","aria-selected":n?.sel,onClick:n?.pick,style:{flex:"1"}},p(n?.label))))),`
        `,e("div",{className:"m-th"},v(i.groups,(n,l)=>e(d.Fragment,{key:l},e("section",{className:"m-g","aria-label":n?.name},e("div",{className:"m-gh"},e("span",{className:"f-av"},p(n?.initial)),e("b",null,p(n?.name)),e("small",null,p(n?.tag))),v(n?.people,(o,h)=>e(d.Fragment,{key:h},e("button",{type:"button",className:"m-one","data-wait":o?.wait,"aria-current":o?.cur,onClick:o?.open},e("b",null,p(o?.who)),e("small",null,p(o?.job)),o?.ready?e(d.Fragment,null,e("span",{className:"m-rdy"},"Reply Ready")):null,o?.n?e(d.Fragment,null,e("span",{className:"m-n","aria-label":o?.nLabel},p(o?.n))):null))))))))):null,`
      `,i.showC?e(d.Fragment,null,e("div",{className:"m-c"},i.isPh?e(d.Fragment,null,e("button",{type:"button",className:"f-link",style:{justifySelf:"start",alignSelf:"flex-start"},onClick:i.backL,"data-back":!0},"\u2039 Back")):null,e("div",{className:"m-h"},e("span",{className:"f-av"},p(i.cur?.me)),e("span",{className:"m-who"},e("b",null,p(i.cur?.who)),e("small",null,p(i.cur?.line))),e("a",{className:"btn sm",href:"DeskHomeDark.dc.html"},p(i.cur?.need)),e("a",{className:"btn sm",href:"DeskFileDark.dc.html"+S(i.fileQ)},"Client File")),`
        `,e("div",{className:"m-m"},e("div",{className:"m-in"},i.cur?.none?e(d.Fragment,null,e("span",{className:"m-w",style:{alignSelf:"center"}},"No messages yet")):null,v(i.cur?.msgs,(n,l)=>e(d.Fragment,{key:l},e("div",{style:{display:"contents"}},`
          `,n?.isMsg?e(d.Fragment,null,e("div",{className:"m-b "+S(n?.side)},e("div",{className:"bt"},n?.isVoice?e(d.Fragment,null,e("button",{type:"button",className:"m-v","aria-label":"Play",onClick:n?.play,style:{border:"0",padding:"0",background:"none",fontFamily:"inherit",cursor:"pointer"}},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M8 5l11 7-11 7z"})),"Voice note \xB7 ",p(n?.long))):null,n?.about?e(d.Fragment,null,e("span",{style:{display:"block",marginBottom:"5px",fontSize:"13px",fontWeight:"600",opacity:".8"}},p(n?.about))):null,p(n?.body)),e("span",{className:"m-w"},p(n?.when),n?.okWords?e(d.Fragment,null,e("button",{type:"button",className:"m-fw",onClick:n?.okWords},"The Words Are Right")):null,n?.fixWords?e(d.Fragment,null,e("button",{type:"button",className:"m-fw",onClick:n?.fixWords},p(n?.fixK))):null,n?.fwd?e(d.Fragment,null,e("button",{type:"button",className:"m-fw",onClick:n?.fwd},p(n?.fwdK))):null),n?.asks?e(d.Fragment,null,e("span",{className:"m-to"},v(n?.to,(o,h)=>e(d.Fragment,{key:h},e("button",{type:"button",onClick:o?.go},p(o?.k)))))):null)):null,`
          `,n?.isDraft?e(d.Fragment,null,e("div",{className:"f-hero",style:{display:"grid",gap:"12px",padding:"18px 20px"}},e("span",{className:"f-l",style:{fontSize:"14px"}},"Reply ready for you to check"),e("span",{style:{fontSize:"15.5px",lineHeight:"1.55"}},p(n?.text)),e("span",{className:"row",style:{gap:"8px"}},e("button",{type:"button",className:"btn pri sm",onClick:i.sendDraft},p(i.sendAs)),e("button",{type:"button",className:"btn sm",onClick:i.editDraft},"Edit"),e("button",{type:"button",className:"f-link",style:{minHeight:"34px",marginLeft:"6px"},onClick:i.dropDraft},"Discard")))):null))))),`
        `,e("form",{className:"m-f",onSubmit:i.send},e("label",{htmlFor:"reply",style:{position:"absolute",width:"1px",height:"1px",overflow:"hidden",clip:"rect(0 0 0 0)"}},"Write a message"),e("input",{id:"reply",autoComplete:"off",placeholder:i.cur?.hint,value:i.txt??"",onInput:i.typ}),e("button",{type:"submit",className:"btn pri","aria-label":"Send"},"Send")))):null,`
    `),i.workOn?e(d.Fragment,null,e("i",{hidden:!0,"data-work":i.workOn})):null),`
  `,i.hasToast?e(d.Fragment,null,e("div",{role:"status",className:"toast"},e("span",{style:{flex:"1"}},p(i.toastMsg)),e("button",{type:"button",onClick:i.closeToast},"OK"))):null)),Q=E({name:"DeskMessagesDark",Component:L,view:I,styles:H,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{Q as a};
