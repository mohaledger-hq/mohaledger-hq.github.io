import{a as g,b as r,c as v,d as o,e as W,g as x,i as e,j as H,k as L,l as B}from"./XZX745YU.js";import"./BPJEZJG5.js";var U=L("CCReceiptWebDark"),S=class extends H{constructor(n){super(n),this.state={step:"upload",truck:"Toddlers",what:"Paint and paper"}}renderVals(){let n=this.props.live,s=n||{email:"sunrise@papers.yourfirm.com",trucks:[{label:"Infants"},{label:"Toddlers"},{label:"Preschool"},{label:"School-Age"},{id:"",label:"Whole center"}],truck:"",waiting:[{store:"Holiday Station",note:"Center van \xB7 Dec 14",amt:"$96.40"},{store:"Target",note:"Classroom & curriculum \xB7 Dec 14 \xB7 Toddlers",amt:"$217.65"},{store:"Cedar Hardware",note:"Repairs & upkeep \xB7 Dec 17 \xB7 Infants",amt:"$186.40"}],sent:[{name:"Holiday Station",state:"Waiting for the bank"},{name:"Best Buy",state:"Waiting for the bank"},{name:"Target, Burnsville",state:"Waiting for the bank"},{name:"Panera, Burnsville",state:"Waiting for the bank"},{name:"Michaels",state:"Waiting for the bank"}],rq:[{id:0,store:"Panera, Burnsville",amt:"$64.80",sub:"Meal",q:"Who was this food for?",opts:[{k:"The Children",say:"Goes with your food costs.",who:!1},{k:"Staff Meeting",say:"Part of it may count. Your bookkeeper checks it.",who:!0},{k:"Personal",say:"Not a business cost.",who:!1}],answer:"",note:""},{id:1,store:"Target, Burnsville",amt:"$92.40",sub:"Mixed Items",q:"Was all of it for the center?",opts:[{k:"All for the Center",say:"Your bookkeeper checks it with the receipt.",who:!1},{k:"Some Personal",say:"Your bookkeeper takes the personal items out.",who:!1},{k:"All Personal",say:"Not a business cost.",who:!1}],answer:"",note:""},{id:2,store:"Best Buy",amt:"$329.00",sub:"Equipment",q:"Who uses the tablet?",opts:[{k:"Only for Work",say:"Potential write-off.",who:!1},{k:"Also at Home",say:"Only the work part can count.",who:!1}],answer:"",note:""}],to:null},d=this.state,h=d.step,f=d.truck,p=n?d.file||{}:{name:"art-supplies-receipt.pdf",read:{store:"Northside Art Supply",total:"$186.40",day:"Dec 23, 10:12 AM"},title:"Receipt Saved",line:"Your bookkeeper matches it to the $186.40 charge from Northside Art Supply when your bank shows it. Your numbers always come from your bank, so nothing changes until then."},y=t=>this.setState(t),w=t=>n?n.choose(t,y):this.setState({step:"review"}),z={upload:["Upload a Receipt","From your computer or your email. Your bookkeeper matches it to your bank."],review:["Check the Details","Read from your file. Nothing is saved until you press Save."],saved:["Upload a Receipt","Done."]},u=s.rq,F=this.state.rq||{},k=(t,l)=>this.setState(i=>({rq:Object.assign({},i.rq,{[t]:l})})),T=t=>{let l=t.opts.findIndex(i=>i.k===t.answer);return l<0?{}:{k:l,ok:1,note:t.note}},m=t=>F[t.id]||T(t),C=(t,l)=>{let i=m(t);k(t.id,l),n&&(l.ok||i.ok)&&n.answer(t.id,l.ok?t.opts[l.k].k:null,l.note||"",()=>k(t.id,i))},R=u.filter(t=>m(t).ok).length,D=u.findIndex(t=>!m(t).ok);return{rqLeft:R===u.length?"All answered":u.length-R+" left",rq:u.map((t,l)=>{let i=m(t),c=i.k===void 0?null:t.opts[i.k];return{show:l<=D||D<0,store:t.store,amt:t.amt,sub:t.sub,q:t.q,ask:!c,who:!!c&&!i.ok,done:!!i.ok,note:i.note||"",type:b=>k(t.id,Object.assign({},i,{note:b.target.value})),save:()=>{(i.note||"").trim()&&C(t,Object.assign({},i,{ok:1}))},ans:c?c.k+(i.note?" \xB7 "+i.note:""):"",why:c?c.say:"",undo:()=>C(t,{}),opts:t.opts.map((b,M)=>({k:b.k,go:()=>b.who?k(t.id,{k:M,ok:0}):C(t,{k:M,ok:1})}))}}).filter(t=>t.show),hasRq:u.length>0,title:z[h][0],sub:z[h][1],isUpload:h==="upload",isReview:h==="review",isSaved:h==="saved",pick:()=>w(null),over:t=>t.preventDefault(),drop:t=>{t.preventDefault(),n?n.dropped(t.dataTransfer.files,y):w(null)},save:()=>n?n.save(d,y):this.setState({step:"saved"}),again:()=>n?n.again(y):this.setState({step:"upload"}),email:s.email,hasEmail:!!s.email,hasWaiting:s.waiting.length>0,waiting:s.waiting.map(t=>({store:t.store,note:t.note,amt:t.amt,pick:()=>w(t.id)})),drawn:!p.photo,hasPhoto:!!p.photo,photo:p.photo,fileName:p.name,read:p.read||{},what:d.what,typeWhat:t=>this.setState({what:t.target.value}),hasTrucks:s.trucks.length>0,savedTitle:p.title,savedLine:p.line,itCounts:p.many?"they count":"it counts",trucks:s.trucks.map(({label:t})=>({label:t,pressed:f===t?"true":"false",bg:f===t?"var(--ink)":"var(--panel)",fg:f===t?"var(--onBrand)":"var(--ink)",border:f===t?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:t})}))}}},N=g.dark+g.frame+g.clients+g.childcare+g.one+`
body{margin:0} a{color:var(--brand)}

.w-chat .w-main{flex:1 1 auto!important;overflow-y:auto!important;padding:18px 24px!important;background:#0D0F12}

`,j=a=>e(r.Fragment,null,e("div",{className:"w-root",style:{position:"relative",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",fontVariantNumeric:"tabular-nums"}},e("aside",{className:"side","aria-label":"Menu"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"CCProfileWebDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},W(a,"initial","SC")),e("b",null,W(a,"business","Sunrise Child Care"))),e("view-switch",null)),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,`
      `,e("a",{className:"nav",href:"CCHomeWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e("nav-count",{"data-k":"t","data-c":"C"})),`
      `,e("a",{className:"nav",href:"CCMessagesWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e("nav-count",{"data-k":"m","data-c":"C"})),`
      `,e("a",{className:"nav",href:"CCPayrollWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"CCAttendanceWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"9",cy:"8",r:"3.400"}),e("path",{d:"M2.800 20c.3-3.700 2.700-5.800 6.200-5.800 1.700 0 3.100.5 4.200 1.400M14.500 17.500l2.300 2.300 4.400-4.800"})),e("span",null,"Attendance")),`
      `,e("a",{className:"nav",href:"CCRoomsWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"})),e("span",null,"Rooms")),`
      `,e("a",{className:"nav",href:"CCStateWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3l7.5 2.8v5.700c0 4.600-3.100 7.900-7.500 9.500-4.400-1.600-7.500-4.900-7.500-9.500V5.800zM8.800 12l2.300 2.300 4.200-4.500"})),e("span",null,"State and Safety")),`
      `,e("a",{className:"nav",href:"CCHistoryWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"CCDocumentsWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"CCTaxWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"CCLibraryWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"})),e("span",null,"Library")),`
    `)),`
  `),`
  `,e("header",{className:"w-head",style:{display:"grid",gap:"4px"}},`
    `,e("a",{href:"CCHomeWebDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Dashboard"),`
    `,e("h1",{style:{margin:"0",fontSize:"30px",fontWeight:"600"}},o(a.title)),`
    `,e("span",{style:{fontSize:"14px",color:"var(--muted)"}},o(a.sub)),`
  `),`

  `,a.isUpload?e(r.Fragment,null,`
    `,e("main",{className:"w-main",style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr) 400px",gap:"24px",alignItems:"start"}},`
      `,e("div",{style:{display:"grid",gap:"14px"}},`
        `,e("button",{type:"button",onClick:a.pick,onDragOver:a.over,onDrop:a.drop,style:{display:"grid",justifyItems:"center",gap:"10px",padding:"56px 24px",border:"2px dashed #35537A",borderRadius:"var(--r)",background:"var(--panel)",fontFamily:"inherit",color:"var(--ink)",cursor:"pointer"}},`
          `,e("svg",{"aria-hidden":"true",width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"var(--brand)",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"})),`
          `,e("span",{style:{fontSize:"20px",fontWeight:"600"}},"Drag Receipts Here"),`
          `,e("span",{style:{fontSize:"14px",color:"var(--muted)"}},"Photos, PDFs or screenshots. Several at once is fine."),`
          `,e("span",{style:{marginTop:"6px",minHeight:"46px",display:"inline-flex",alignItems:"center",padding:"0 22px",borderRadius:"12px",background:"var(--brand)",color:"var(--onBrand)",fontSize:"15px",fontWeight:"600"}},"Choose Files"),`
        `),`
        `,a.hasEmail?e(r.Fragment,null,"        ",e("div",{style:{display:"grid",gap:"4px",padding:"14px 18px",borderRadius:"16px",background:"var(--panel)",border:"1px solid var(--line)"}},`
          `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},"Got the receipt by email?"),`
          `,e("span",{style:{fontSize:"14px",lineHeight:"1.45",color:"var(--muted)"}},"Forward it to ",e("b",{style:{color:"var(--ink)"}},o(a.email))," and your bookkeeper adds it here."),`
        `),`
        `):null,`
      `),`
      `,e("div",{style:{display:"grid",gap:"14px"}},a.hasWaiting?e(r.Fragment,null,e("section",{style:{display:"grid",background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"6px 18px"}},`
        `,e("span",{style:{padding:"12px 0 6px",fontSize:"15px",fontWeight:"600"}},"Receipts We\u2019re Waiting On"),`
        `,x(a.waiting,(n,s)=>e(r.Fragment,{key:s},`
          `,e("div",{style:{display:"flex",alignItems:"center",gap:"12px",minHeight:"84px",borderTop:"1px solid var(--line2)"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},o(n?.store)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},o(n?.note)),e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--green)"}},"Potential Write-Off")),`
            `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},o(n?.amt)),`
            `,e("button",{type:"button",onClick:n?.pick,style:{minHeight:"36px",padding:"0 12px",border:"1px solid #3F4651",borderRadius:"999px",background:"var(--panel)",fontFamily:"inherit",fontSize:"13px",fontWeight:"600",color:"var(--brand)",cursor:"pointer"}},"Upload"),`
          `),`
        `)),`
      `)):null,a.hasRq?e(r.Fragment,null,e("section",{"data-rq":"","aria-label":"Quick Questions",style:{display:"grid",padding:"6px 18px",borderRadius:"var(--r)",background:"var(--panel)",border:"1px solid #2A3038",color:"var(--ink)"}},e("span",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:"12px",padding:"12px 0 8px"}},e("span",{style:{fontSize:"16px",fontWeight:"600"}},"Quick Questions"),e("span",{style:{fontSize:"14px",color:"var(--muted)"}},o(a.rqLeft))),x(a.rq,(n,s)=>e(r.Fragment,{key:s},e("div",{style:{display:"grid",gap:"10px",padding:"12px 0",borderTop:"1px solid var(--line2)"}},e("span",{style:{display:"flex",alignItems:"flex-start",gap:"12px"}},e("span",{style:{flex:"1",minWidth:"0",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},o(n?.store)),e("span",{style:{fontSize:"13.5px",lineHeight:"1.4",color:"var(--muted)"}},o(n?.sub))),e("span",{style:{fontSize:"15px",fontWeight:"600"}},o(n?.amt))),n?.ask?e(r.Fragment,null,e("span",{style:{fontSize:"15px"}},o(n?.q)),e("span",{role:"group","aria-label":n?.q,style:{display:"flex",flexWrap:"wrap",gap:"8px"}},x(n?.opts,(d,h)=>e(r.Fragment,{key:h},e("button",{type:"button",onClick:d?.go,style:{minHeight:"42px",padding:"0 14px",border:"1px solid #2A3038",borderRadius:"21px",background:"transparent",color:"var(--ink)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},o(d?.k)))))):null,n?.who?e(r.Fragment,null,e("label",{style:{display:"grid",gap:"6px",fontSize:"14px",color:"var(--muted)"}},"Who was there, and why?",e("span",{style:{display:"flex",gap:"8px"}},e("input",{type:"text",value:n?.note??"",onChange:n?.type,style:{flex:"1",minWidth:"0",minHeight:"44px",padding:"0 12px",boxSizing:"border-box",border:"1px solid #2A3038",borderRadius:"10px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"15px"}}),e("button",{type:"button",onClick:n?.save,style:{minHeight:"44px",padding:"0 18px",border:"0",borderRadius:"10px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"Save"))),e("button",{type:"button","data-back":"",onClick:n?.undo,style:{justifySelf:"start",minHeight:"40px",padding:"0",border:"0",background:"none",color:"var(--brand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"Change Answer")):null,n?.done?e(r.Fragment,null,e("span",{style:{display:"flex",alignItems:"center",gap:"12px"}},e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--green)"}},"\u2713 ",o(n?.ans)),e("span",{style:{fontSize:"13.5px",lineHeight:"1.4",color:"var(--muted)"}},o(n?.why))),e("button",{type:"button",onClick:n?.undo,style:{minHeight:"40px",padding:"0 4px",border:"0",background:"none",color:"var(--brand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"Change"))):null))))):null),`
    `),`
  `):null,`

  `,a.isReview?e(r.Fragment,null,`
    `,e("main",{className:"w-main",style:{display:"grid",gridTemplateColumns:"340px minmax(0, 1fr)",gap:"24px",alignItems:"start"}},`
      `,e("div",{style:{display:"grid",justifyItems:"center",gap:"10px",padding:"24px",borderRadius:"var(--r)",background:"var(--line2)"}},`
        `,a.drawn?e(r.Fragment,null,e("div",{"aria-label":"The receipt you uploaded",style:{width:"220px",height:"340px",borderRadius:"8px",background:"#FBF8F2",boxShadow:"0 2px 8px rgba(21, 23, 28, 0.12)",display:"grid",alignContent:"start",gap:"10px",padding:"22px 18px",boxSizing:"border-box"}},`
          `,e("span",{style:{height:"10px",width:"60%",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{height:"6px",width:"80%",borderRadius:"3px",background:"#E2DCD0"}}),`
          `,e("span",{style:{height:"6px",width:"70%",borderRadius:"3px",background:"#E2DCD0"}}),`
          `,e("span",{style:{height:"6px",width:"85%",borderRadius:"3px",background:"#E2DCD0"}}),`
          `,e("span",{style:{height:"6px",width:"50%",borderRadius:"3px",background:"#E2DCD0"}}),`
          `,e("span",{style:{height:"10px",width:"40%",marginTop:"16px",borderRadius:"3px",background:"#CFC8BB"}}),`
        `),`
        `):null,`
        `,a.hasPhoto?e(r.Fragment,null,e("img",{src:a.photo,alt:"The receipt you uploaded",style:{maxWidth:"100%",maxHeight:"460px",borderRadius:"8px",boxShadow:"0 2px 8px rgba(21, 23, 28, 0.12)"}})):null,`
        `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},o(a.fileName)),`
      `),`
      `,e("div",{style:{display:"grid",gap:"14px"}},`
        `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"16px 18px",display:"grid",gap:"10px"}},`
          `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},"Read From the Receipt"),`
          `,e("span",{style:{fontSize:"13px",lineHeight:"1.45",color:"var(--muted)"}},"Read from your file. Anything that can\u2019t be read is left blank, never guessed. The original file is kept."),`
          `,e("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"8px",fontSize:"15px"}},`
            `,e("span",{style:{color:"var(--muted)"}},"Store"),e("span",{style:{textAlign:"right",fontWeight:"600"}},o(a.read?.store)),`
            `,e("span",{style:{color:"var(--muted)"}},"Total"),e("span",{style:{textAlign:"right",fontWeight:"600"}},o(a.read?.total)),`
            `,e("span",{style:{color:"var(--muted)"}},"Date"),e("span",{style:{textAlign:"right"}},o(a.read?.day)),`
          `),`
        `),`
        `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"16px 18px",display:"grid",gap:"10px"}},`
          `,a.hasTrucks?e(r.Fragment,null,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},"Which room? (optional)"),`
          `,e("div",{role:"group","aria-label":"Which room",style:{display:"flex",gap:"8px",flexWrap:"wrap"}},`
            `,x(a.trucks,(n,s)=>e(r.Fragment,{key:s},`
              `,e("button",{type:"button",onClick:n?.pick,"aria-pressed":n?.pressed,style:{minHeight:"44px",padding:"0 16px",borderRadius:"22px",border:"1px solid "+v(n?.border),background:""+v(n?.bg),color:""+v(n?.fg),fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},o(n?.label)),`
            `)),`
          `)):null,`
          `,e("label",{htmlFor:"what",style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingTop:"4px"}},"What was it for? (optional)"),`
          `,e("input",{id:"what",type:"text",value:a.what??"",onChange:a.typeWhat,style:{background:"var(--panel)",fontFamily:"inherit",fontSize:"15px",padding:"12px",border:"1px solid var(--line3)",borderRadius:"10px",color:"var(--ink)"}}),`
        `),`
        `,e("div",{style:{display:"flex",gap:"10px"}},`
          `,e("button",{type:"button",onClick:a.save,style:{flex:"1",minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Save Receipt"),`
          `,e("button",{type:"button",onClick:a.again,style:{minHeight:"52px",padding:"0 20px",border:"1px solid var(--line3)",borderRadius:"14px",background:"var(--panel)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",color:"var(--ink)",cursor:"pointer"}},"Choose a Different File"),`
        `),`
      `),`
    `),`
  `):null,`

  `,a.isSaved?e(r.Fragment,null,`
    `,e("main",{className:"w-main w-narrow",style:{display:"grid",gap:"16px",maxWidth:"620px"}},`
      `,e("div",{style:{display:"grid",gap:"14px",padding:"28px",borderRadius:"var(--r)",background:"var(--panel)",border:"1px solid var(--line)"}},`
        `,e("span",{"aria-hidden":"true",style:{width:"56px",height:"56px",borderRadius:"28px",background:"var(--brandSoft)",color:"var(--brand)",display:"flex",alignItems:"center",justifyContent:"center"}},e("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"}))),`
        `,e("h2",{style:{margin:"0",fontSize:"24px",fontWeight:"600"}},o(a.savedTitle)),e("p",{style:{margin:"0",fontSize:"16px",fontWeight:"600",color:"var(--green)"}},"Potential Write-Off \xB7 your bookkeeper checks if ",o(a.itCounts)),`
        `,e("p",{style:{margin:"0",fontSize:"16px",lineHeight:"1.5",color:"var(--ink2)"}},o(a.savedLine)),`
        `,e("p",{style:{margin:"0",fontSize:"14px",color:"var(--muted)"}},"The original file stays saved with it, for 7 years."),`
        `,e("p",{style:{margin:"0",padding:"10px 12px",borderRadius:"12px",background:"var(--brandSoft)",fontSize:"14px",lineHeight:"1.45",color:"var(--glowSub)"}},e("b",null,"You can throw the paper away.")," A clear copy saved here counts as the receipt for the IRS."),`
        `,e("div",{style:{display:"flex",gap:"10px",paddingTop:"6px"}},`
          `,e("a",{href:"CCHomeWebDark.dc.html",style:{flex:"1",minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
          `,e("button",{type:"button",onClick:a.again,style:{flex:"1",minHeight:"52px",border:"1px solid var(--line3)",borderRadius:"14px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Upload Another"),`
        `),`
      `),`
    `),`
  `):null)),q=B({name:"CCReceiptWebDark",Component:S,view:j,styles:N,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{q as default};
