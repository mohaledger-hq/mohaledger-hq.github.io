import{a as A,c as d,d as h,e as i,g as k,i as y,j as e,k as J,l as ee,n as ae}from"./UAQIVDER.js";var O=ee("ClientsDark"),E=class extends J{constructor(t){super(t);let r=null;try{r=new URLSearchParams(O.search).get("client")||sessionStorage.getItem("timeClient"),setTimeout(()=>{try{sessionStorage.removeItem("timeClient")}catch{}},400)}catch{}/^[\w-]{3,40}$/.test(r||"")||(r=null),this.state={view:t.startView||(r?"client":"overview"),client:t.startClient||r}}renderVals(){let t="ClientsDark.dc.html",r="Clients.dc.html",m=!1;try{m=window.top===window&&/ClientsDark.dc.html$/.test(O.pathname)}catch{}if(m&&!this.__lookChecked){this.__lookChecked=!0;let g=null;try{g=localStorage.getItem("deskLook")}catch{}if(g=g||"dark",g==="dark"&&!1||g==="light")try{O.replace(r+O.search)}catch{}}let u=this.__rv()||{};if(u.phShell=this.props.phone==="yes"?"shell solo":"shell",u.topCls=u.hasBack?"top keep":"top",u.upTo=!u.hasBack&&this.props.phone!=="yes",this.props.phone==="yes"){let g=!!u.hasBack;u.hasBack=!1,window.__timeBack=()=>this.setState({view:"overview"}),setTimeout(()=>{window.__timeAt&&window.__timeAt(g)},0)}return u.saveLook=()=>{try{localStorage.setItem("deskLook","light")}catch{}},u}__rv(){let t=this.props.live,r=t||{month:"December 2026",nowMonth:"December",clients:[{id:"river",name:"Riverline Trucking",plan:"Complete",fee:999,extra:"3 trucks \xB7 2 helpers",costs:{qbo:59.5,bank:1.5,ai:7,payroll:79,other:0},time:[3,1.5,1,1],hours:6.5,rate:131,short:"Fuel card broke for 3 days",why:"Close, but under. This month took 6.5 hours, up from 5.0: the fuel card broke for 3 days, the $4,850 repair needed checking, and the Zelle to a driver outside payroll took a call. QuickBooks ($59.50) and payroll ($79) are the biggest costs.",fixes:["Bring hours down to about 6 a month: when the fuel card is fixed, this drops on its own.","Or move the fee to about $1,080 a month at the next price review.","Tax Package hours land in January and February, so check those months too."]},{id:"blue",name:"Bluewave Logistics",plan:"Books",fee:450,extra:"4 trucks",costs:{qbo:10,bank:1,ai:4,payroll:0,other:0},time:[1.5,.5,.5,.5],hours:3,rate:145,short:"Low fee for 4 trucks",why:"Close, but under. Four trucks on the Books plan: $400 plus $50 for the fourth truck. 3 hours a month is fair work for the plan, but the fee is low for a fleet this size.",fixes:["Offer Complete: invoices and payroll would pay for themselves at 4 trucks.","Or raise the extra-truck price to about $115."]},{id:"sun",name:"Sunrise Child Care",plan:"Books + Tax",fee:639,extra:"3 sites \xB7 +2 helpers",costs:{qbo:178.5,bank:3,ai:12,payroll:0,other:0},time:[4,2,1.5,1.5],hours:9,rate:50,short:"Three sites billed as one",why:"Underpriced. Three businesses billed as one: each site has its own books, bank accounts and tax return, so you keep 3 QuickBooks files ($178.50) and spend 9 hours a month.",fixes:["Bill each site separately (Books + Tax \xD7 3).","Or move the fee to about $1,570 a month for all three."]},{id:"nomad",name:"Nomad Kitchen",plan:"Books",fee:400,extra:"",costs:{qbo:59.5,bank:1,ai:10,payroll:0,other:0},time:[3.5,1.5,1,1.5],hours:7.5,rate:44,short:"Cash and tips sorted by hand",why:"Underpriced. Lots of cash and tips to sort by hand, and the restaurant needs QuickBooks Essentials ($59.50). 7.5 hours a month for $400.",fixes:["Lena already asked to upgrade to Books + Tax: set the new fee to about $1,200 a month.","Or cut the hours with a daily cash count sheet Lena photographs."]},{id:"cedar",name:"Cedar Cleaning Co.",plan:"Books",fee:400,extra:"",costs:{qbo:10,bank:.5,ai:3,payroll:0,other:0},time:[.5,.25,.25,.5],hours:1.5,rate:258,short:"Simple books, quick answers",why:"Simple books: one bank account, few purchases, and Dana answers questions the same day. 1.5 hours a month for a $400 fee.",fixes:["Nothing to fix. Offer Books + Tax before tax season; the extra work is small for this client."]},{id:"yusuf",name:"Yusuf A. \xB7 partner driver",plan:"Books",fee:300,extra:"$100 off, under Riverline",costs:{qbo:10,bank:.5,ai:2,payroll:0,other:0},time:[.5,.25,0,.25],hours:1,rate:288,short:"One truck, one weekly pay",why:"One truck, one weekly settlement from Riverline, fuel and a truck payment. Code reads the settlements, so it takes about an hour a month.",fixes:["Nothing to fix. More partner drivers like this are the best hours you have."]}],shared:[["Hosting, Texts and Backups",82],["Insurance (E&O and Cyber)",75]],today:[{k:"Riverline Trucking",v:6.5},{k:"Sunrise Child Care",v:4},{k:"Nomad Kitchen",v:3},{k:"Bluewave Logistics",v:2.5},{k:"Cedar Cleaning Co.",v:1.5},{k:"Yusuf A. \xB7 partner driver",v:1}]},c=this.state,m="var(--ink)",u="var(--green)",g="var(--amber)",L="var(--pp)",p=a=>(a<0?"\u2013 ":"")+"$"+Math.abs(a).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),F=a=>Math.round(a*100)/100,C=a=>a.reduce((n,l)=>n+l,0),I=a=>a.none?"\u2013":(a.rateN<0?"\u2013 $":"$")+Math.abs(a.rateN).toLocaleString("en-US"),f=r.clients.map(a=>{let n=C(Object.values(a.costs)),l=a.fee-n,v=a.hours<1,N=v?0:Math.round(l/a.hours),x=v?0:N>=150?1:N>=100?2:3;return Object.assign({},a,{cost:n,profit:l,none:v,rateN:N,s:x,word:v&&a.hours?"Too Early to Say":["No Time Yet","On Goal","Close","Too Low"][x],pill:x===1?"pill bl":x?"pill am":"pill gy",tone:x===1||!x?L:"var(--need)",color:x===1?u:x?g:m})}),K=(a,n)=>a.none-n.none||a.rateN-n.rateN,P=["Daily Reviews","Messages","Calls","Month-End Close"],R={qbo:["QuickBooks","QuickBooks"],bank:["Bank Links (Plaid)","bank links"],ai:["AI Reading","AI"],payroll:["Payroll (Gusto)","payroll"],other:["Other","other"]},ne={"Insurance (E&O and Cyber)":"A year\u2019s cost, by the month","Hosting, Texts and Backups":"Runs the app for every client"},D=C(f.map(a=>a.fee)),G=C(f.map(a=>a.cost)),w=F(C(f.map(a=>a.hours))),B=G+C(r.shared.map(a=>a[1])),q=D-B,j=w?Math.round(q/w):0,_=a=>Math.max(.01,...f.map(n=>n[a])),z=(a,n)=>Math.max(0,Math.min(100,Math.round(a/(n||1)*100))),U=a=>Math.max(2,z(a,250))+"%",Y=a=>a+(a===1?" hour":" hours"),T=f.filter(a=>a.s===3).sort(K).slice(0,2).map(a=>a.name),te=w?T.length?(T.length===1?"One client pulls it down: ":"Two clients pull it down: ")+T.join(" and ")+". Fix "+(T.length===1?"that one":"those")+" to get closer to $150.":j>=150?"You\u2019re at your goal.":"Every client is close. Small changes get you to $150.":"No hours counted yet. They\u2019re counted while you work on your Dashboard, in Messages and each client\u2019s file.",M=(a,n)=>()=>this.setState({view:a,client:n||c.client,call:0}),S=(a,n,l,v,N,x,se)=>({k:a,v:n,sub:l||"",color:v||m,go:N||(()=>{}),goCls:N?"go":"",hasBar:x!==void 0,w:x||0,barColor:se||"var(--brand)"}),$=Object.keys(R).map(a=>[R[a][0],C(f.map(n=>n.costs[a]||0)),f.filter(n=>n.costs[a]).map(n=>(n.short||n.name.split(" ")[0])+" "+p(n.costs[a])).join(" \xB7 ")]).concat(r.shared.map(([a,n])=>[a,n,ne[a]||"Shared by every client"])).filter(a=>a[1]).sort((a,n)=>n[1]-a[1]).map(([a,n,l])=>S(a,p(n),l,m,null,z(n,B),L)),Q=a=>Object.keys(a.costs).filter(n=>a.costs[n]).map(n=>R[n][1]+" "+p(a.costs[n])).join(" \xB7 ")||"No costs of its own",W=a=>f.slice().sort((n,l)=>a(l)-a(n)),oe={fees:["Revenue","what you charge each client",[["By Client",p(D),W(a=>a.fee).map(a=>S(a.name,p(a.fee),a.plan+(a.extra?" \xB7 "+a.extra:""),m,M("client",a.id),z(a.fee,_("fee"))))]],"QuickBooks is part of each client\u2019s fee; you pay Intuit and Plaid as the middleman, so those show under Costs."],costs:["Costs","what it cost you to run the business",[["What You Pay For",p(B),$],["By Client",p(G),W(a=>a.cost).map(a=>S(a.name,p(a.cost),Q(a),m,M("client",a.id)))]],"By Client leaves out insurance and hosting, because every client shares those. No tax software: you get the Tax Package ready and the client\u2019s own preparer files."],profit:["Profit","revenue minus costs",[["Profit by Client",p(D-G),W(a=>a.profit).map(a=>S(a.name,p(a.profit),p(a.fee)+" revenue \u2212 "+p(a.cost)+" costs",u,M("client",a.id),z(a.profit,_("profit")),L))],["Money Going Out","\u2013 "+p(B),$]],"Profit is before your own taxes. By Client leaves out insurance and hosting."],hours:["Your Hours",Y(w),[["By Client",w+" h",W(a=>a.hours).map(a=>S(a.name,a.hours+" h",P.map((n,l)=>n+" "+a.time[l]+" h").join(" \xB7 "),m,M("client",a.id),z(a.hours,_("hours"))))],["By Kind of Work",w+" h",P.map((a,n)=>[a,F(C(f.map(l=>l.time[n])))]).sort((a,n)=>n[1]-a[1]).map(([a,n])=>S(a,n+" h","",m,null,z(n,w)))]],"Hours are counted as you work: time on each client\u2019s Dashboard items, Messages and file, and the calls you log."]},V=c.view,s=f.find(a=>a.id===c.client),b=oe[V],H=V==="client"&&s,ie=s?Math.max(.01,...s.time):1,X=F(C(r.today.map(a=>a.v))),Z=b?[b[0],r.month+" \xB7 "+b[1]]:H?[s.name,s.plan+" \xB7 "+p(s.fee)+" a month"+(s.extra?" \xB7 "+s.extra:"")]:["Time & Profit",r.month+" \xB7 so far"],re=a=>()=>{let n=(a===60?"1 hour":a+" minutes")+" added to "+r.nowMonth+".";this.setState({call:0}),t?t.logCall(s.id,a,n,l=>this.setState(l)):this.setState({toast:n})};return{live:t,v:{overview:!b&&!H,list:!!b,client:!!H},title:Z[0],subtitle:Z[1],hasBack:!!(b||H),back:M("overview"),avgN:w?(j<0?"\u2013 $":"$")+Math.abs(j).toLocaleString("en-US"):"\u2013",avgPct:z(j,250)+"%",tgtPct:"60%",tgtPct2:"60%",pull:te,tiles:[["Revenue",p(D),"fees","transparent",0],["Costs","\u2013 "+p(B),"costs","var(--pc)",1],["Profit Before Taxes",p(q),"profit",L,1],["Hours You Worked",w+"","hours","transparent",0]].map(([a,n,l,v,N],x)=>({k:a,v:n,dot:v,dw:N?"10px":"0px",dg:N?"9px":"0px",bt:x?"1px":"0px",open:M(l)})),clientRows:f.slice().sort(K).map(a=>({name:a.name,plan:a.plan+" \xB7 $"+a.fee.toLocaleString("en-US"),hours:a.hours+" h",status:a.word,pill:a.pill,c:a.tone,big:I(a),short:a.short,ini:a.name.split(" ").map(n=>n[0]).slice(0,2).join(""),w:a.none?"0%":U(a.rateN),open:M("client",a.id)})),hasMin:r.today.length>0,minT:X+(X===1?" minute":" minutes")+" today \xB7 goal is 5 each",mins:r.today.map(a=>({k:a.k,s:a.v>5?"Over your 5-minute goal":"Within your goal",v:a.v+" min",w:z(a.v,5)+"%",c:a.v>5?g:m,bg:a.v>5?g:"var(--brand)"})),groups:b?b[2].map(([a,n,l])=>({title:a,total:n,rows:l})):[],foot:b?b[3]:"",cl:s?{rateShort:I(s),status:s.word,pill:s.pill,c:s.tone,w:s.none?"0%":U(s.rateN),why:s.why,fixes:s.fixes.map((a,n)=>({n:String(n+1),t:a})),hours:Y(s.hours).replace("h","H"),money:[["Revenue",s.plan+(s.extra?" \xB7 "+s.extra:""),p(s.fee),m],["Costs",Q(s),"\u2013 "+p(s.cost),g],["Profit","Revenue minus costs",p(s.profit),u],["Per Hour",p(s.profit)+" \xF7 "+Y(s.hours),I(s),s.color]].map(([a,n,l,v])=>({k:a,sub:n,v:l,color:v})),time:P.map((a,n)=>({k:a,v:s.time[n]+" h",w:z(s.time[n],ie)}))}:{},callN:!c.call,callO:!!c.call,callGo:()=>this.setState({call:1}),callNo:()=>this.setState({call:0}),calls:[5,15,30,60].map(a=>({k:a===60?"1 hour":a+" min",l:"Log a call of "+(a===60?"1 hour":a+" minutes"),go:re(a)})),hasToast:!!c.toast,toastMsg:c.toast||"",closeToast:()=>this.setState({toast:null})}}},le=A.dark+A.frame+A.firm+`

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

.hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px}
.avg{display:grid;gap:14px;padding:22px 24px;background:radial-gradient(120% 140% at 100% 0%,var(--brandSoft) 0%,var(--panel) 55%)}
.avgn{font-size:44px;font-weight:600;letter-spacing:-.03em;line-height:1}
.avgn small{font-size:18px;font-weight:600;color:var(--muted);letter-spacing:0;margin-left:6px}
.gauge{position:relative;height:12px;border-radius:99px;background:var(--line2);overflow:visible}
.gauge>span{position:absolute;inset:0 auto 0 0;border-radius:99px;background:linear-gradient(90deg,#F79009,#FDB022)}
.gauge>i{position:absolute;top:-6px;bottom:-6px;width:2px;background:var(--ink);border-radius:2px}
.gauge>b{position:absolute;top:-26px;transform:translateX(-50%);font-size:12px;font-weight:650;color:var(--ink2);white-space:nowrap}
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tile{display:grid;gap:4px;padding:16px 18px;border-radius:14px;border:1px solid var(--line);background:var(--panel);box-shadow:var(--shadow);font-family:inherit;color:var(--ink);text-align:left;cursor:pointer}
.tile:hover{border-color:var(--brandLine)}
.tile .tk{font-size:13px;font-weight:600;color:var(--muted)}
.tile .tv{font-size:22px;font-weight:600;letter-spacing:-.02em}
.tile .ts{font-size:12px;color:var(--faint)}
.grid2{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px;align-items:start}
.chart{display:grid}
.crow{display:grid;grid-template-columns:200px minmax(0,1fr) 84px 116px;align-items:center;gap:16px;padding:14px 20px;border:0;border-bottom:1px solid var(--line2);background:transparent;font-family:inherit;color:var(--ink);text-align:left;cursor:pointer;width:100%}
.crow:hover{background:var(--panel2)}
.crow:last-child{border-bottom:0}
.crow b{display:block;font-size:14px;font-weight:650}.crow small{display:block;font-size:12px;color:var(--faint);margin-top:2px}
.track{position:relative;height:26px}
.track .fill{position:absolute;left:0;top:6px;height:14px;border-radius:5px}
.track .tgt{position:absolute;top:-14px;bottom:-14px;width:0;border-left:2px dashed var(--ink2);opacity:.55}
.crate{font-size:16px;font-weight:600;text-align:right}
.axis{display:grid;grid-template-columns:200px minmax(0,1fr) 84px 116px;gap:16px;padding:10px 20px 0;font-size:12px;color:var(--faint)}
.axis span:nth-child(2){position:relative;height:16px}
.axis i{position:absolute;transform:translateX(-50%);font-style:normal;white-space:nowrap}
.act{display:grid;gap:10px;padding:16px 18px;border-bottom:1px solid var(--line2)}
.act:last-child{border-bottom:0}
.act b{font-size:14px}
.act .chg{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink2)}
.lrow{display:flex;align-items:center;gap:14px;padding:13px 20px;border:0;border-bottom:1px solid var(--line2);background:transparent;width:100%;font-family:inherit;color:var(--ink);text-align:left}
.lrow.go{cursor:pointer}.lrow.go:hover{background:var(--panel2)}
.lrow:last-child{border-bottom:0}
.lrow b{font-size:14px;font-weight:600}.lrow small{display:block;font-size:12.5px;color:var(--muted);margin-top:2px;line-height:1.45}
.mini{height:6px;border-radius:99px;background:var(--line2);overflow:hidden;margin-top:8px;max-width:420px}.mini span{display:block;height:100%;border-radius:99px}
.amtv{font-size:15px;font-weight:600;white-space:nowrap}
.crumb{display:inline-flex;align-items:center;gap:6px;border:0;background:none;padding:0;font:600 14px Geist,system-ui,sans-serif;color:var(--brand);cursor:pointer}
.chero{display:grid;grid-template-columns:auto minmax(0,1fr);gap:24px;align-items:center;padding:22px 24px}
.ring{width:132px;height:132px;border-radius:50%;display:grid;place-items:center;position:relative}
.ring::after{content:"";position:absolute;inset:12px;border-radius:50%;background:var(--panel)}
.ring span{position:relative;z-index:1;display:grid;justify-items:center;line-height:1.1}
.ring b{font-size:26px;font-weight:600;letter-spacing:-.02em}.ring small{font-size:12px;color:var(--muted)}
.fix{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;align-items:start;font-size:14px;line-height:1.5;color:var(--ink2)}
.fix i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--brandSoft);color:var(--brandInk);font-size:12px;font-weight:600}
.bars{display:grid;gap:12px;padding:16px 20px}
.hb{display:grid;grid-template-columns:140px minmax(0,1fr) 54px;gap:12px;align-items:center;font-size:13px}
.hb .t{height:10px;border-radius:99px;background:var(--line2);overflow:hidden}.hb .t span{display:block;height:100%;background:var(--brand);border-radius:99px}
.hb b{text-align:right;font-weight:650}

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
.solo .grid2>div{grid-template-columns:minmax(0,1fr)}.solo .grid2>*,.solo .grid2 .panel{min-width:0}.solo .lrow>span:first-child{min-width:0;overflow-wrap:anywhere}.solo .lrow b,.solo .lrow small{white-space:normal}.solo .amtv{flex:none;margin-left:12px}
.top .eyebrow{order:2;color:var(--muted);font-size:14px;font-weight:400}.top .title{font-size:30px;font-weight:600;letter-spacing:-.025em}
@media (max-width:900px){.shell{grid-template-columns:minmax(0,1fr)}}
@media (min-width:901px) and (max-height:740px){.side .nav{min-height:40px;margin-bottom:2px}.sidenav>div+div{padding-top:14px}}


.bp{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:5px 12px}.bp>span:first-child{grid-column:1}.bpbar{grid-column:1/-1;grid-row:2}
.bp b{display:block;font-size:13.5px;font-weight:650}.bp small{display:block;font-size:12px;color:var(--muted)}
.bpbar{height:8px;border-radius:99px;background:var(--line2);overflow:hidden}.bpbar i{display:block;height:100%;border-radius:99px;background:var(--brand)}
.bpn{font-size:13.5px;font-weight:600;text-align:right}.bpa{font-size:12px;color:var(--muted);text-align:right}
.solo .bpa:empty{display:none}
`,pe=o=>e(d.Fragment,null,e("div",{className:o.phShell},`
  `,e("aside",{className:"side","aria-label":"Desk"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"DeskSettingsDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},"YF"),e("b",null,"[Your Firm]"),e(k,{of:"mine"},e("span",{className:"dot a my-dot"}))),e("a",{className:"findb",href:"DeskFileDark.dc.html?find=1","aria-label":"Search clients and amounts",title:"Search clients and amounts"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"11",cy:"11",r:"6.5"}),e("path",{d:"M20 20l-4.2-4.2"})))),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,e("div",{className:"navlab"},"Business"),`
      `,e("a",{className:"nav",href:"DeskHomeDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e(k,{of:"fraud"},e("span",{className:"cnt red",title:"Urgent"},"1")),e(k,{of:"review"},e("span",{className:"cnt"},"15"))),`
      `,e("a",{className:"nav",href:"DeskMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e(k,{of:"messages"},e("span",{className:"cnt"},"2"))),`
      `,e("a",{className:"nav",href:"DeskFileDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 5.300a3.200 3.200 0 1 0 0 6.400a3.200 3.200 0 1 0 0-6.400M3.500 19c.7-3 3-4.600 5.500-4.600s4.800 1.600 5.500 4.600M15.500 5.600a3 3 0 0 1 0 5.800M17.500 14.600c1.600.6 2.600 2 3 4.400"})),e("span",null,"Clients")),`
      `,e("a",{className:"nav",href:"DeskPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5.5 6h13A2.5 2.500 0 0 1 21 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 15.500v-7A2.500 2.500 0 0 1 5.500 6zM12 9.400a2.600 2.600 0 1 0 0 5.200a2.600 2.600 0 1 0 0-5.200M6.500 9.500v.01M17.500 14.500v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"DeskDeadlinesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 5h12a2.500 2.500 0 0 1 2.500 2.500v10A2.500 2.500 0 0 1 18 20H6a2.500 2.500 0 0 1-2.500-2.500v-10A2.500 2.500 0 0 1 6 5zM3.500 10h17M8 3v4M16 3v4"})),e("span",null,"Deadlines")),`
      `,e("a",{className:"nav",href:"DeskBillingDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 10.500h18M7 14.500h4"})),e("span",null,"Billing"),e(k,{of:"bill"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskBooksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 6.500C10.300 5.300 8 4.700 4 4.700v13c4 0 6.300.6 8 1.800 1.700-1.200 4-1.800 8-1.800v-13c-4 0-6.300.6-8 1.800zM12 6.500v13"})),e("span",null,"Books")),`
    `),e("div",null,e("div",{className:"navlab"},"Personal"),`
      `,e("a",{className:"nav",href:"DeskMoneyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16v12H4zM4 7l3-3h10v3M15 13h2"})),e("span",null,"Overview")),`
      `,e("a",{className:"nav",href:"DeskHistoryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DeskTaxDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"DeskDocsDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"DeskMineDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M3.500 8.500A2.500 2.500 0 0 1 6 6h11.500v3M3.500 8.500V17A2.500 2.500 0 0 0 6 19.500h13a1.500 1.500 0 0 0 1.500-1.500v-7.500A1.500 1.500 0 0 0 19 9H6A2.500 2.500 0 0 1 3.500 8.500zM16.500 14.200v.01"})),e("span",null,"My Money"),e(k,{of:"money"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
    `),e("div",null,e("div",{className:"navlab"},"System"),`
      `,e("a",{className:"nav",href:"DeskAccuracyDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3.500l7 3v5.200c0 4.300-3 7.400-7 8.800-4-1.400-7-4.500-7-8.800V6.500zM9 12l2 2 4-4"})),e("span",null,"System"),e(k,{of:"system"},e("span",{className:"dot n",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLinksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})),e("span",null,"Connections"),e(k,{of:"links"},e("span",{className:"dot r",style:{marginLeft:"auto"}}))),`
      `,e("a",{className:"nav",href:"DeskLibraryDark.dc.html"},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6.500 3.500H18v14H6.500A2 2 0 0 0 4.500 19.500V5.500a2 2 0 0 1 2-2zM4.500 19.500a1.500 1.500 0 0 0 1.500 1.500H18M8.500 7.500h6"})),e("span",null,"Library"),e(k,{of:"lib"},e("span",{className:"dot a",style:{marginLeft:"auto"}}))),`
    `)),`
  `),`
  `,e("main",{className:"main"},`
  `,e("div",{className:"page"},`
    `,o.hasBack?e(d.Fragment,null,e("button",{type:"button",className:"crumb",onClick:o.back,"data-back":!0},"\u2039 Back")):null,`
    `,o.upTo?e(d.Fragment,null,e("a",{className:"crumb",href:"DeskFileDark.dc.html",style:{textDecoration:"none"},"data-back":!0},"\u2039 Back")):null,`
    `,e("header",{className:o.topCls},`
      `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{className:"eyebrow"},i(o.subtitle)),e("h1",{className:"title"},i(o.title))),`
      
    `),`
    `,o.v?.overview?e(d.Fragment,null,`
      `,e("section",{className:"f-hero f-2",style:{gap:"20px 44px"}},`
        `,e("div",{style:{display:"grid",gap:"20px",alignContent:"space-between"}},e("div",{style:{display:"grid",gap:"6px"}},e("h2",{className:"f-l",style:{margin:"0"}},"Profit per Hour You Work"),e("span",{className:"f-big"},i(o.avgN)),e("span",{className:"f-l"},"Goal is $150")),`
          `,e("div",{style:{display:"grid",gap:"10px"}},e("span",{className:"f-track",style:{height:"12px"}},e("i",{style:{width:""+h(o.avgPct)}}),e("u",{style:{left:"60%"}})),e("span",{className:"f-l",style:{fontWeight:"400",lineHeight:"1.5"}},i(o.pull)))),`
        `,e("div",null,y(o.tiles,(t,r)=>e(d.Fragment,{key:r},e("button",{type:"button",className:"f-row",style:{minHeight:"56px",borderTopWidth:""+h(t?.bt)},onClick:t?.open},e("span",{style:{display:"flex",alignItems:"center"}},e("i",{className:"f-sw","aria-hidden":"true",style:{width:""+h(t?.dw),marginRight:""+h(t?.dg),background:""+h(t?.dot)}}),i(t?.k)),e("span",{style:{fontSize:"17px"}},i(t?.v),e("span",{"aria-hidden":"true",style:{color:"var(--glowSub)",fontWeight:"400"}},"\u203A")))))),`
      `),`
      `,e("div",{className:"f-hd"},e("h2",{className:"f-h"},"By Client"),e("span",{className:"f-mini"},"Lowest first \xB7 the line marks $150")),`
      `,e("div",{className:"f-3"},y(o.clientRows,(t,r)=>e(d.Fragment,{key:r},e("button",{type:"button",className:"f-card f-c",onClick:t?.open},e("span",{className:"f-who"},e("span",{className:"f-av"},i(t?.ini)),e("span",null,e("b",null,i(t?.name)),e("small",null,i(t?.plan)," \xB7 ",i(t?.hours)))),`
        `,e("span",{className:"f-hd",style:{alignItems:"baseline",flexWrap:"wrap",gap:"6px 12px"}},e("span",{style:{whiteSpace:"nowrap",fontSize:"28px",fontWeight:"600",letterSpacing:"-0.03em"}},i(t?.big),e("small",{style:{marginLeft:"5px",fontSize:"14px",fontWeight:"500",letterSpacing:"0",color:"var(--muted)"}},"an hour")),e("span",{className:t?.pill},i(t?.status))),`
        `,e("span",{className:"f-track"},e("i",{style:{width:""+h(t?.w),background:""+h(t?.c)}}),e("u",{style:{left:"60%"}})),e("span",{className:"f-mini"},i(t?.short)))))),`
      `,o.hasMin?e(d.Fragment,null,e("section",{className:"f-card f-list",style:{background:"var(--panel)"}},e("details",{className:"f-det"},e("summary",null,e("span",null,e("b",null,"Your Minutes per Client"),e("small",null,i(o.minT)))),e("div",{className:"b"},`
        
        `,e("div",{style:{display:"grid",gap:"10px",padding:"14px 20px 18px"}},`
          `,y(o.mins,(t,r)=>e(d.Fragment,{key:r},e("div",{className:"bp"},e("span",null,e("b",null,i(t?.k)),e("small",null,i(t?.s))),e("span",{className:"bpbar"},e("i",{style:{width:""+h(t?.w),background:""+h(t?.bg)}})),e("span",{className:"bpn",style:{color:""+h(t?.c)}},i(t?.v)),e("span",{className:"bpa"})))),`
        `),`
        `,e("p",{className:"faint",style:{margin:"0",padding:"0 20px 16px",fontSize:"12.5px",lineHeight:"1.5"}},"Counted while each client\u2019s Dashboard is open."),`
      `)))):null,`
    `):null,`
    `,o.v?.list?e(d.Fragment,null,`
      `,e("div",{className:"grid2"},`
        `,e("div",{style:{display:"grid",gap:"16px"}},`
          `,y(o.groups,(t,r)=>e(d.Fragment,{key:r},`
            `,e("section",{className:"panel"},`
              `,e("div",{className:"ph"},e("h2",null,i(t?.title)),e("span",{className:"amtv"},i(t?.total))),`
              `,y(t?.rows,(c,m)=>e(d.Fragment,{key:m},`
                `,e("button",{type:"button",className:"lrow "+h(c?.goCls),onClick:c?.go},`
                  `,e("span",{style:{flex:"1",minWidth:"0"}},e("b",null,i(c?.k)),e("small",null,i(c?.sub)),c?.hasBar?e(d.Fragment,null,e("span",{className:"mini"},e("span",{style:{width:""+h(c?.w)+"%",background:""+h(c?.barColor)}}))):null),`
                  `,e("span",{className:"amtv",style:{color:""+h(c?.color)}},i(c?.v)),`
                `),`
              `)),`
            `),`
          `)),`
        `),`
        `,e("aside",{className:"panel",style:{padding:"18px 20px",display:"grid",gap:"8px"}},e("span",{className:"lab",style:{margin:"0"}},"About these numbers"),e("span",{className:"muted",style:{fontSize:"13px",lineHeight:"1.55"}},i(o.foot))),`
      `),`
    `):null,`
    `,o.v?.client?e(d.Fragment,null,`
      `,e("section",{className:"f-hero",style:{display:"grid",gap:"14px"}},e("span",{className:"f-hd"},e("span",{className:"f-l"},"You make on this client"),e("span",{className:o.cl?.pill},i(o.cl?.status))),e("span",{className:"f-big"},i(o.cl?.rateShort),e("small",{style:{marginLeft:"8px",fontSize:"18px",fontWeight:"500",letterSpacing:"0",color:"var(--glowSub)"}},"an hour")),e("span",{style:{display:"grid",gap:"8px"}},e("span",{className:"f-track",style:{height:"12px"}},e("i",{style:{width:""+h(o.cl?.w),background:""+h(o.cl?.c)}}),e("u",{style:{left:"60%"}})),e("span",{className:"f-l",style:{paddingLeft:"52%",fontSize:"14px"}},"Goal $150")),e("span",{style:{fontSize:"15.5px",lineHeight:"1.55",color:"var(--ink)"}},i(o.cl?.why))),`
      `,e("div",{className:"grid2"},`
        `,e("div",{style:{display:"grid",gap:"16px"}},`
          `,e("section",{className:"panel"},e("div",{className:"ph"},e("h2",null,"What Would Fix It")),e("div",{style:{display:"grid",gap:"12px",padding:"16px 20px"}},y(o.cl?.fixes,(t,r)=>e(d.Fragment,{key:r},e("div",{className:"fix"},e("i",null,i(t?.n)),e("span",null,i(t?.t))))))),`
          `,e("section",{className:"panel"},e("div",{className:"ph"},e("h2",null,"The Money")),`
            `,y(o.cl?.money,(t,r)=>e(d.Fragment,{key:r},e("div",{className:"lrow"},e("span",{style:{flex:"1"}},e("b",null,i(t?.k)),e("small",null,i(t?.sub))),e("span",{className:"amtv",style:{color:""+h(t?.color)}},i(t?.v))))),`
          `),`
        `),`
        `,e("section",{className:"panel"},e("div",{className:"ph"},e("h2",null,"Where ",i(o.cl?.hours)," Went"),o.callN?e(d.Fragment,null,e("button",{type:"button",className:"btn sm",onClick:o.callGo},"Log a Call")):null),o.callO?e(d.Fragment,null,e("div",{style:{display:"grid",gap:"10px",padding:"14px 18px",borderBottom:"1px solid var(--line2)"}},e("b",{style:{fontSize:"14px"}},"How long was the call?"),e("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px"}},y(o.calls,(t,r)=>e(d.Fragment,{key:r},e("button",{type:"button",className:"btn sm","aria-label":t?.l,onClick:t?.go},i(t?.k)))),e("button",{type:"button",className:"btn sm",onClick:o.callNo},"Cancel")))):null,`
          `,e("div",{className:"bars"},y(o.cl?.time,(t,r)=>e(d.Fragment,{key:r},e("div",{className:"hb"},e("span",null,i(t?.k)),e("span",{className:"t"},e("span",{style:{width:""+h(t?.w)+"%"}})),e("b",null,i(t?.v)))))),`
        `),`
      `),`
    `):null,`
  `),`
  `),`
  `,o.hasToast?e(d.Fragment,null,e("div",{role:"status",className:"toast"},e("span",{style:{flex:"1"}},i(o.toastMsg)),e("button",{type:"button",onClick:o.closeToast},"OK"))):null)),be=ae({name:"ClientsDark",Component:E,view:pe,styles:le,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{be as a};
