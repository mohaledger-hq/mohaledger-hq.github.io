import{a as y,b as o,c as d,d as r,g as b,i as e,j as H,k as D,l as A}from"./XZX745YU.js";import"./BPJEZJG5.js";var Q=D("CCReceiptDark"),W=class extends H{constructor(n){super(n),this.state={step:n.startOffline==="yes"?"saved":"camera",truck:"Toddlers",near:!0}}renderVals(){let n=this.props.live,p=n||{email:"sunrise@papers.yourfirm.com",trucks:[{label:"Infants"},{label:"Toddlers"},{label:"Preschool"},{label:"School-Age"},{id:"",label:"Whole center"}],truck:"",waiting:[{store:"Holiday Station",note:"Center van \xB7 Dec 14",amt:"$96.40"},{store:"Target",note:"Classroom & curriculum \xB7 Dec 14 \xB7 Toddlers",amt:"$217.65"},{store:"Cedar Hardware",note:"Repairs & upkeep \xB7 Dec 17 \xB7 Infants",amt:"$186.40"}],sent:[{name:"Holiday Station",state:"Waiting for the bank"},{name:"Best Buy",state:"Waiting for the bank"},{name:"Target, Burnsville",state:"Waiting for the bank"},{name:"Panera, Burnsville",state:"Waiting for the bank"},{name:"Michaels",state:"Waiting for the bank"}],rq:[{id:0,store:"Panera, Burnsville",amt:"$64.80",sub:"Meal",q:"Who was this food for?",opts:[{k:"The Children",say:"Goes with your food costs.",who:!1},{k:"Staff Meeting",say:"Part of it may count. Your bookkeeper checks it.",who:!0},{k:"Personal",say:"Not a business cost.",who:!1}],answer:"",note:""},{id:1,store:"Target, Burnsville",amt:"$92.40",sub:"Mixed Items",q:"Was all of it for the center?",opts:[{k:"All for the Center",say:"Your bookkeeper checks it with the receipt.",who:!1},{k:"Some Personal",say:"Your bookkeeper takes the personal items out.",who:!1},{k:"All Personal",say:"Not a business cost.",who:!1}],answer:"",note:""},{id:2,store:"Best Buy",amt:"$329.00",sub:"Equipment",q:"Who uses the tablet?",opts:[{k:"Only for Work",say:"Potential write-off.",who:!1},{k:"Also at Home",say:"Only the work part can count.",who:!1}],answer:"",note:""}],to:null},u=this.state.step,h=n?n.count:this.state.count||0,B="1px solid var(--line2)",m=this.state.truck,l=n&&n.cam,c=l?l.ready:this.state.near,g=t=>({label:t,mark:"\u2713",bg:"#1F3A2A",fg:"var(--green)"}),w=t=>({label:t,mark:"\xB7",bg:"#2A2E36",fg:"#C9CDD6"}),f=p.rq,I=this.state.rq||{},k=(t,s)=>this.setState(i=>({rq:Object.assign({},i.rq,{[t]:s})})),T=t=>{let s=t.opts.findIndex(i=>i.k===t.answer);return s<0?{}:{k:s,ok:1,note:t.note}},v=t=>I[t.id]||T(t),C=(t,s)=>{let i=v(t);k(t.id,s),n&&(s.ok||i.ok)&&n.answer(t.id,s.ok?t.opts[s.k].k:null,s.note||"",()=>k(t.id,i))},F=f.filter(t=>v(t).ok).length,z=f.findIndex(t=>!v(t).ok);return{rqLeft:F===f.length?"All answered":f.length-F+" left",rq:f.map((t,s)=>{let i=v(t),x=i.k===void 0?null:t.opts[i.k];return{show:s<=z||z<0,store:t.store,amt:t.amt,sub:t.sub,q:t.q,ask:!x,who:!!x&&!i.ok,done:!!i.ok,note:i.note||"",type:S=>k(t.id,Object.assign({},i,{note:S.target.value})),save:()=>{(i.note||"").trim()&&C(t,Object.assign({},i,{ok:1}))},ans:x?x.k+(i.note?" \xB7 "+i.note:""):"",why:x?x.say:"",undo:()=>C(t,{}),opts:t.opts.map((S,R)=>({k:S.k,go:()=>S.who?k(t.id,{k:R,ok:0}):C(t,{k:R,ok:1})}))}}).filter(t=>t.show),hasRq:f.length>0,offline:n?n.offline:this.props.startOffline==="yes",isCamera:u==="camera",isReview:u==="review",isSaved:u==="saved",camReady:c,camFar:!c&&!(l&&!l.say),camMsg:l?l.say:"Move a little closer \xB7 the total isn\u2019t readable yet",drawn:!n,hasCam:!!n,camOff:!!l&&l.off,sampleFar:!n&&!c,checks:l?l.checks.map(([t,s])=>s?g(t):w(t)):c?[g("Sharp"),g("Bright enough"),g("Whole receipt"),g("Total found"),g("Date found")]:[g("Sharp"),g("Bright enough"),g("Whole receipt"),w("Total"),w("Date")],paperW:c?"220px":"150px",paperH:c?"380px":"260px",frame:c?"var(--brand)":"var(--muted)",shutter:c||l&&l.can?"var(--brand)":"#3A3F49",shutterOff:c||l&&l.can?"false":"true",closer:()=>this.setState({near:!0}),snap:()=>{if(n)return n.snap();this.state.near&&this.setState({count:(this.state.count||0)+1})},hasCount:h>0,countLabel:h+" snapped",done:()=>this.setState({step:"sent"}),isSent:u==="sent",sentLine:n?n.sentLine:(h===1?"1 receipt sent":(h||7)+" receipts sent")+" \xB7 "+p.sent.length+" waiting for the bank charge",hasSent:p.sent.length>0,sent:p.sent.map((t,s)=>({name:t.name,state:t.state,line:s?B:"0"})),retake:()=>this.setState({step:"camera",near:!0}),save:()=>this.setState({step:"saved"}),trucks:p.trucks.map(({label:t})=>({label:t,pressed:m===t?"true":"false",bg:m===t?"var(--ink)":"var(--panel)",fg:m===t?"var(--onBrand)":"var(--ink)",border:m===t?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:t})}))}}},j=y.dark+y.frame+y.clients+y.childcare+y.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}

[data-rq]{flex:none}`,L=a=>e(o.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`

  `,a.isCamera?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column",background:"#111318",color:"#FFFFFF"}},`
      `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
        `,e("a",{href:"CCHomeDark.dc.html",style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"15px",fontWeight:"600",color:"#FFFFFF",textDecoration:"none"}},"Close"),`
        `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},"Snap Receipt"),`
        `,e("span",{style:{width:"44px"}}),`
      `),`
      `,e("div",{style:{flex:"none",display:"flex",justifyContent:"center",paddingTop:"6px"}},`
        `,a.camReady?e(o.Fragment,null,`
          `,e("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"6px 12px",borderRadius:"999px",background:"#1F7A4A",fontSize:"14px",fontWeight:"600",color:"#FFFFFF"}},e("svg",{"aria-hidden":"true",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),"Clear. Total and date can be read."),`
        `):null,`
        `,a.camFar?e(o.Fragment,null,`
          `,e("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"6px 12px",borderRadius:"999px",background:"#5C4019",fontSize:"14px",fontWeight:"600",color:"#FFFFFF"}},r(a.camMsg)),`
        `):null,`
      `),`
      `,e("div",{style:{flex:"none",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"6px",padding:"10px 16px 0"}},`
        `,b(a.checks,(n,p)=>e(o.Fragment,{key:p},e("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px",padding:"4px 10px",borderRadius:"999px",background:""+d(n?.bg),color:""+d(n?.fg),fontSize:"12px",fontWeight:"600"}},r(n?.mark)," ",r(n?.label)))),`
      `),`
      `,e("div",{style:{flex:"1",display:"flex",alignItems:"center",justifyContent:"center",padding:"14px 24px"}},`
        `,a.drawn?e(o.Fragment,null,e("div",{"aria-hidden":"true",style:{width:""+d(a.paperW),height:""+d(a.paperH),borderRadius:"10px",background:"var(--amberSoft)",border:"3px solid "+d(a.frame),display:"grid",gap:"12px",alignContent:"start",padding:"28px 22px",boxSizing:"border-box"}},`
          `,e("span",{style:{display:"block",height:"10px",width:"70%",borderRadius:"3px",background:"#9E9686"}}),`
          `,e("span",{style:{display:"block",height:"6px",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"6px",width:"80%",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"6px",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"6px",width:"60%",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"10px",width:"50%",marginTop:"24px",borderRadius:"3px",background:"#9E9686"}}),`
        `),`
        `):null,`
        `,a.hasCam?e(o.Fragment,null,e("div",{style:{position:"relative",width:"min(100%, 320px)",height:"100%",maxHeight:"460px",borderRadius:"10px",border:"3px solid "+d(a.frame),overflow:"hidden",boxSizing:"border-box",background:"#1B1E25"}},`
          `,e("app-camera",{style:{position:"absolute",inset:"0"}}),`
          `,a.camOff?e(o.Fragment,null,e("span",{style:{position:"absolute",inset:"0",display:"grid",placeContent:"center",padding:"24px",textAlign:"center",fontSize:"15px",lineHeight:"1.5",color:"#C9CDD6"}},"Tap the round button to open your camera.")):null,`
        `)):null,`
      `),`
      `,e("p",{style:{margin:"0",padding:"0 28px",textAlign:"center",fontSize:"14px",lineHeight:"1.45",color:"var(--muted)"}},"Point at the receipt. It takes the photo for you only when all five checks pass. Long receipt? Take two."),`
      `,a.sampleFar?e(o.Fragment,null,`
        `,e("div",{style:{flex:"none",display:"flex",justifyContent:"center",paddingTop:"10px"}},`
          `,e("button",{type:"button",onClick:a.closer,style:{minHeight:"40px",padding:"0 14px",border:"1px solid var(--muted)",borderRadius:"999px",background:"transparent",color:"var(--muted)",fontFamily:"inherit",fontSize:"13px",fontWeight:"600",cursor:"pointer"}},"Sample: hold the phone closer"),`
        `),`
      `):null,`
      `,a.hasCount?e(o.Fragment,null,`
        `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",padding:"0 20px 4px"}},e("span",{style:{padding:"6px 12px",borderRadius:"999px",background:"rgba(255, 255, 255, 0.14)",color:"#FFFFFF",fontSize:"14px",fontWeight:"600"}},r(a.countLabel)),e("button",{type:"button",onClick:a.done,style:{minHeight:"44px",padding:"0 20px",border:"0",borderRadius:"22px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"Done")),`
      `):null,`
      `,e("div",{style:{flex:"none",display:"flex",justifyContent:"center",padding:"18px 0 30px"}},`
        `,e("button",{type:"button",onClick:a.snap,"aria-label":"Take photo","aria-disabled":a.shutterOff,style:{width:"76px",height:"76px",borderRadius:"38px",border:"5px solid var(--panel)",background:""+d(a.shutter),cursor:"pointer"}}),`
      `),`
    `),`
  `):null,`

  `,a.isReview?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column"}},`
      `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
        `,e("button",{type:"button",onClick:a.retake,style:{minHeight:"44px",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",color:"var(--brand)",cursor:"pointer",padding:"0"}},"Retake"),`
        `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},"Check the Details"),`
        `,e("span",{style:{width:"56px"}}),`
      `),`
      `,e("main",{style:{flex:"1",overflowY:"auto",padding:"4px 16px 24px",display:"grid",gap:"12px",alignContent:"start"}},`
        `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"10px"}},`
          `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},"Read From the Receipt"),`
          `,e("span",{style:{fontSize:"13px",lineHeight:"1.45",color:"var(--muted)"}},"Read from the photo on your phone. Anything that can\u2019t be read is left blank, never guessed. The original photo is kept."),`
          `,e("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"8px",fontSize:"15px"}},`
            `,e("span",{style:{color:"var(--muted)"}},"Store"),e("span",{style:{textAlign:"right",fontWeight:"600"}},"Northside Art Supply"),`
            `,e("span",{style:{color:"var(--muted)"}},"Total"),e("span",{style:{textAlign:"right",fontWeight:"600"}},"$186.40"),`
            `,e("span",{style:{color:"var(--muted)"}},"Date"),e("span",{style:{textAlign:"right"}},"Dec 23, 10:12 AM"),`
          `),`
        `),`
        `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"10px"}},`
          `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},"Which room? (optional)"),`
          `,e("div",{role:"group","aria-label":"Which room",style:{display:"flex",gap:"8px",flexWrap:"wrap"}},`
            `,b(a.trucks,(n,p)=>e(o.Fragment,{key:p},`
              `,e("button",{type:"button",onClick:n?.pick,"aria-pressed":n?.pressed,style:{minHeight:"44px",padding:"0 16px",borderRadius:"22px",border:"1px solid "+d(n?.border),background:""+d(n?.bg),color:""+d(n?.fg),fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},r(n?.label)),`
            `)),`
          `),`
          `,e("label",{htmlFor:"what",style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingTop:"4px"}},"What was it for? (optional)"),`
          `,e("input",{id:"what",type:"text",value:"Paint and paper",style:{background:"var(--panel)",fontFamily:"inherit",fontSize:"15px",padding:"12px",border:"1px solid var(--line3)",borderRadius:"10px",color:"var(--ink)"}}),`
        `),`
        `,e("button",{type:"button",onClick:a.save,style:{minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Save Receipt"),`
      `),`
    `),`
  `):null,`

  `,a.isSaved?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column",justifyContent:"center",gap:"16px",padding:"24px"}},`
      `,e("span",{"aria-hidden":"true",style:{width:"64px",height:"64px",borderRadius:"32px",background:"var(--brandSoft)",color:"var(--brand)",display:"flex",alignItems:"center",justifyContent:"center"}},`
        `,e("svg",{width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),`
      `),`
      `,e("h1",{style:{margin:"0",fontSize:"24px",fontWeight:"600"}},"Receipt Saved"),e("p",{style:{margin:"0",fontSize:"16px",fontWeight:"600",color:"var(--green)"}},"Potential Write-Off \xB7 your bookkeeper checks if it counts"),`
      `,a.offline?e(o.Fragment,null,e("p",{style:{margin:"0",padding:"10px 12px",borderRadius:"12px",background:"var(--amberSoft)",fontSize:"14px",lineHeight:"1.45",color:"var(--amberInk)"}},e("b",null,"No signal right now.")," It\u2019s saved on your phone and sends by itself when you\u2019re back in coverage. Nothing is lost.")):null,`
      `,e("p",{style:{margin:"0",fontSize:"16px",lineHeight:"1.5",color:"var(--ink2)"}},"Your bookkeeper matches it to the $186.40 charge from Northside Art Supply when your bank shows it. Your numbers always come from your bank, so nothing changes until then."),`
      `,e("p",{style:{margin:"0",fontSize:"14px",color:"var(--muted)"}},"The original photo stays saved with it, for 7 years."),`
      `,e("p",{style:{margin:"0",padding:"10px 12px",borderRadius:"12px",background:"var(--brandSoft)",fontSize:"14px",lineHeight:"1.45",color:"var(--glowSub)"}},e("b",null,"You can throw the paper away.")," A clear photo saved here counts as the receipt for the IRS."),`
      `,e("div",{style:{display:"grid",gap:"10px",paddingTop:"12px"}},`
        `,e("a",{href:"CCHomeDark.dc.html",style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
        `,e("button",{type:"button",onClick:a.retake,style:{minHeight:"52px",border:"1px solid var(--line3)",borderRadius:"14px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Snap Another"),`
      `),`
    `),`
  `):null,`
  `,a.isSent?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column",minHeight:"0",overflowY:"auto",gap:"14px",padding:"40px 20px 28px"}},`
      `,e("h1",{style:{margin:"0",fontSize:"24px",fontWeight:"600"}},"Receipts Sent"),`
      `,a.offline?e(o.Fragment,null,e("p",{style:{margin:"0",padding:"10px 12px",borderRadius:"12px",background:"var(--amberSoft)",fontSize:"14px",lineHeight:"1.45",color:"var(--amberInk)"}},"Saved on your phone \xB7 sends when you have signal.")):null,`
      `,e("p",{style:{margin:"0",fontSize:"17px",fontWeight:"600",lineHeight:"1.45"}},r(a.sentLine)),`
      `,e("section",{style:{display:"grid",gap:"0",padding:"0 16px",borderRadius:"16px",background:"var(--panel)",border:"1px solid var(--line)"}},`
        `,b(a.sent,(n,p)=>e(o.Fragment,{key:p},e("div",{style:{display:"flex",justifyContent:"space-between",gap:"12px",minHeight:"52px",alignItems:"center",borderTop:""+d(n?.line)}},e("span",{style:{fontSize:"15px"}},r(n?.name)),e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--amber)"}},r(n?.state))))),`
      `),`
      `,e("p",{style:{margin:"0",fontSize:"14px",lineHeight:"1.5",color:"var(--ink2)"}},"Your bookkeeper matches each one when the charge shows up, even with a tip. The missing-receipt count on your Dashboard goes down as each one matches."),`
      `,a.hasRq?e(o.Fragment,null,e("section",{"data-rq":"","aria-label":"Quick Questions",style:{display:"grid",padding:"6px 16px",borderRadius:"16px",background:"var(--panel)",border:"1px solid #2A3038",color:"var(--ink)"}},e("span",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:"12px",padding:"12px 0 8px"}},e("span",{style:{fontSize:"16px",fontWeight:"600"}},"Quick Questions"),e("span",{style:{fontSize:"14px",color:"var(--muted)"}},r(a.rqLeft))),b(a.rq,(n,p)=>e(o.Fragment,{key:p},e("div",{style:{display:"grid",gap:"10px",padding:"12px 0",borderTop:"1px solid var(--line2)"}},e("span",{style:{display:"flex",alignItems:"flex-start",gap:"12px"}},e("span",{style:{flex:"1",minWidth:"0",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},r(n?.store)),e("span",{style:{fontSize:"13.5px",lineHeight:"1.4",color:"var(--muted)"}},r(n?.sub))),e("span",{style:{fontSize:"15px",fontWeight:"600"}},r(n?.amt))),n?.ask?e(o.Fragment,null,e("span",{style:{fontSize:"15px"}},r(n?.q)),e("span",{role:"group","aria-label":n?.q,style:{display:"flex",flexWrap:"wrap",gap:"8px"}},b(n?.opts,(u,h)=>e(o.Fragment,{key:h},e("button",{type:"button",onClick:u?.go,style:{minHeight:"42px",padding:"0 14px",border:"1px solid #2A3038",borderRadius:"21px",background:"transparent",color:"var(--ink)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},r(u?.k)))))):null,n?.who?e(o.Fragment,null,e("label",{style:{display:"grid",gap:"6px",fontSize:"14px",color:"var(--muted)"}},"Who was there, and why?",e("span",{style:{display:"flex",gap:"8px"}},e("input",{type:"text",value:n?.note??"",onChange:n?.type,style:{flex:"1",minWidth:"0",minHeight:"44px",padding:"0 12px",boxSizing:"border-box",border:"1px solid #2A3038",borderRadius:"10px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"15px"}}),e("button",{type:"button",onClick:n?.save,style:{minHeight:"44px",padding:"0 18px",border:"0",borderRadius:"10px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"Save"))),e("button",{type:"button","data-back":"",onClick:n?.undo,style:{justifySelf:"start",minHeight:"40px",padding:"0",border:"0",background:"none",color:"var(--brand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"Change Answer")):null,n?.done?e(o.Fragment,null,e("span",{style:{display:"flex",alignItems:"center",gap:"12px"}},e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--green)"}},"\u2713 ",r(n?.ans)),e("span",{style:{fontSize:"13.5px",lineHeight:"1.4",color:"var(--muted)"}},r(n?.why))),e("button",{type:"button",onClick:n?.undo,style:{minHeight:"40px",padding:"0 4px",border:"0",background:"none",color:"var(--brand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"Change"))):null))))):null,`
      `,e("a",{href:"CCHomeDark.dc.html",style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
    `),`
  `):null)),G=A({name:"CCReceiptDark",Component:W,view:L,styles:j,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{G as default};
