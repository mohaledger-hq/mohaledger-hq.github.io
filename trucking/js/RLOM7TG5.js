import{a as r,b as i,c as p,d as n,e as c,i as e,j as u,k as g,l as x}from"./VESAOT6J.js";import"./UUPYQBEP.js";var C=g("InvoiceWebDark"),h=class extends u{constructor(o){super(o);let a=o.startStep;this.state={step:a==="ready"||a==="sent"?a:"waiting"}}renderVals(){let o=this.props.live,a=o||{load:"77131",broker:"Prairie Freight Brokers",short:"Prairie Freight",amt:"$2,940.00",step:"waiting",waitText:"Waiting for the signed BOL. Amina is getting it. The invoice can go out the moment it\u2019s in.",number:"RL-1061",date:"Dec 23, 2026",from:"Riverline Trucking LLC",billTo:"Accounts payable",picked:"Picked up Dec 21 \xB7 Fargo, ND",dropped:"Delivered Dec 22 \xB7 Des Moines, IA",due:"Jan 22, 2027",terms:"30 days",rc:{note:"2 pages \xB7 from Amina, Dec 19",state:"Attached"},by:"Amina",bol:null,factor:"Bison Factoring",sentTitle:"Invoice Sent",sentText:"",status:"Waiting for payment",after:""},s=o?o.step:this.state.step,l=o?o.bol:{text:"Amina added the signed BOL today at 4:12 PM.",note:"1 page \xB7 from Amina, today 4:12 PM"},f=this.state.to||a.broker,d=o?!!l:s!=="waiting";return{load:a.load,broker:a.broker,short:a.short,amt:a.amt,waitText:a.waitText,bolText:l?l.text:"",number:a.number,date:a.date,from:a.from,billTo:a.billTo,picked:a.picked,dropped:a.dropped,due:a.due,terms:a.terms,rcNote:a.rc.note,rcState:a.rc.state,rcColor:a.rc.state==="Attached"?"var(--brand)":"var(--amber)",by:a.by,sample:!o,isLive:!!o,bolHref:o?o.bolHref:"",factor:a.factor,sendFactor:()=>o?o.send(!0):this.setState({step:"sent",to:a.factor}),sentTitle:a.sentTitle,sentText:o?o.sentText:f+" has the invoice, the rate confirmation and the signed BOL. Sent today at 4:15 PM.",status:a.status,after:a.after||"It stays under Still owed until the money lands in your bank. Then your bookkeeper marks it paid. If they pay late, you\u2019ll get a reminder you can send with one click.",click:Object.fromEntries(["Invoice sent to Prairie Freight Brokers."].map((m,b)=>["b"+b,()=>this.setState({toast:m})])),hasToast:!!this.state.toast,toastMsg:this.state.toast||"",closeToast:()=>this.setState({toast:null}),isWaiting:s==="waiting",isReady:s==="ready",isSent:s==="sent",isOpen:s!=="sent",bolState:d?"Attached":"Missing",bolColor:d?"var(--brand)":"var(--amber)",bolNote:d?l.note:"Not in yet",bolArrives:()=>this.setState({step:"ready"}),send:()=>o?o.send(!1):this.setState({step:"sent",to:""})}}},y=r.dark+r.frame+r.clients+r.trucking+r.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}


.w-chat .w-main{flex:1 1 auto!important;overflow-y:auto!important;padding:18px 24px!important;background:#0D0F12}

`,k=t=>e(i.Fragment,null,e("div",{className:"w-root",style:{position:"relative",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",fontVariantNumeric:"tabular-nums"}},e("aside",{className:"side","aria-label":"Menu"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"ProfileWebDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},c(t,"initial","RT")),e("b",null,c(t,"business","Riverline Trucking"))),e("view-switch",null)),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,`
      `,e("a",{className:"nav",href:"OwnerWebDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e("nav-count",{"data-k":"t","data-c":"T"})),`
      `,e("a",{className:"nav",href:"MessagesWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e("nav-count",{"data-k":"m","data-c":"T"})),`
      `,e("a",{className:"nav",href:"TrucksWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M2.5 6.5h11v10h-11z"}),e("path",{d:"M13.5 9.5h4l3 3.5v3.5h-7"}),e("circle",{cx:"6.5",cy:"17.5",r:"1.8"}),e("circle",{cx:"17",cy:"17.5",r:"1.8"})),e("span",null,"Trucks")),`
      `,e("a",{className:"nav",href:"PayrollWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"StateWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3l7.5 2.8v5.700c0 4.600-3.100 7.900-7.500 9.500-4.400-1.600-7.500-4.900-7.500-9.500V5.800zM8.800 12l2.300 2.300 4.200-4.500"})),e("span",null,"State and Safety")),`
      `,e("a",{className:"nav",href:"HistoryWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"DocumentsWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"TaxWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"LibraryWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"})),e("span",null,"Library")),`
    `)),`
  `),`
  `,e("header",{className:"w-head w-narrow",style:{flex:"none",display:"grid",gap:"2px",padding:"10px 16px 12px"}},`
    `,e("a",{href:"IncomeWebDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},`
      `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Revenue"),`
    `,e("h1",{style:{margin:"0",fontSize:"22px",fontWeight:"600"}},"Invoice for Load #",n(t.load)),`
    `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},n(t.broker)," \xB7 ",n(t.amt)),`
  `),`

  `,e("main",{className:"w-main w-narrow",style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"12px",alignContent:"start"}},`
    `,t.isWaiting?e(i.Fragment,null,`
      `,e("div",{style:{display:"flex",alignItems:"flex-start",gap:"8px",padding:"12px 14px",borderRadius:"14px",background:"var(--amberSoft)",color:"var(--amberInk)",fontSize:"14px",lineHeight:"1.45"}},`
        `,e("svg",{"aria-hidden":"true",style:{flex:"none",marginTop:"1px"},width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"12",cy:"12",r:"8.5"}),e("path",{d:"M12 7.5V12l3 2"})),`
        `,e("span",null,n(t.waitText)),`
      `),`
    `):null,`
    `,t.isReady?e(i.Fragment,null,`
      `,e("div",{style:{display:"flex",alignItems:"flex-start",gap:"8px",padding:"12px 14px",borderRadius:"14px",background:"var(--brandSoft)",color:"var(--glowSub)",fontSize:"14px",lineHeight:"1.45"}},`
        `,e("svg",{"aria-hidden":"true",style:{flex:"none",marginTop:"1px"},width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),`
        `,e("span",null,e("strong",null,"Ready to send.")," ",n(t.bolText)),`
      `),`
    `):null,`

    `,t.isOpen?e(i.Fragment,null,`
      `,e("section",{"aria-label":"Invoice",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"16px",display:"grid",gap:"12px"}},`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"12px"}},e("span",{style:{fontSize:"13px",fontWeight:"600",letterSpacing:"0.06em"}},"INVOICE ",n(t.number)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},n(t.date))),`
        `,e("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"12px",fontSize:"13px",lineHeight:"1.4"}},`
          `,e("span",{style:{display:"grid",gap:"2px",alignContent:"start"}},e("span",{style:{color:"var(--muted)"}},"From"),e("span",{style:{fontWeight:"600"}},n(t.from))),`
          `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{style:{color:"var(--muted)"}},"Bill to"),e("span",{style:{fontWeight:"600"}},n(t.broker)),e("span",{style:{color:"var(--ink2)"}},n(t.billTo))),`
        `),`
        `,e("div",{style:{display:"grid",gap:"3px",paddingTop:"10px",borderTop:"1px solid var(--line2)",fontSize:"13px",lineHeight:"1.4"}},`
          `,e("span",{style:{fontWeight:"600"}},"Load #",n(t.load)),`
          `,e("span",{style:{color:"var(--ink2)"}},n(t.picked)),`
          `,e("span",{style:{color:"var(--ink2)"}},n(t.dropped)),`
        `),`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",gap:"12px",paddingTop:"10px",borderTop:"1px solid var(--line2)",fontSize:"14px"}},e("span",null,"Line haul, agreed rate"),e("span",{style:{fontWeight:"600"}},n(t.amt))),`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",gap:"12px",paddingTop:"10px",borderTop:"2px solid var(--ink)",fontSize:"16px",fontWeight:"600"}},e("span",null,"Total due"),e("span",null,n(t.amt))),`
        `,e("span",{style:{fontSize:"13px",lineHeight:"1.4",color:"var(--muted)"}},"Pay by ",n(t.due)," \xB7 ",n(t.terms),", as the rate confirmation says"),`
      `),`

      `,e("section",{"aria-label":"Papers sent with it",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"4px 16px"}},`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",minHeight:"52px",borderBottom:"1px solid var(--line2)",fontSize:"15px"}},`
          `,e("span",{style:{display:"grid",gap:"2px"}},e("span",null,"Rate confirmation"),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},n(t.rcNote))),`
          `,e("span",{style:{flex:"none",fontSize:"13px",fontWeight:"600",color:""+p(t.rcColor)}},n(t.rcState)),`
        `),`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",minHeight:"52px",fontSize:"15px"}},`
          `,e("span",{style:{display:"grid",gap:"2px"}},e("span",null,"Signed BOL"),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},n(t.bolNote))),`
          `,e("span",{style:{flex:"none",fontSize:"13px",fontWeight:"600",color:""+p(t.bolColor)}},n(t.bolState)),`
        `),`
      `),`

      `,e("p",{style:{margin:"0",padding:"0 4px",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"The ",n(t.amt)," comes from the rate confirmation ",n(t.by)," checked when the load was booked."),`
    `):null,`

    `,t.isWaiting?e(i.Fragment,null,`
      `,e("button",{onClick:t.click?.b0,type:"button",disabled:!0,style:{minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--line3)",color:"#FFFFFF",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"not-allowed"}},"Send Invoice"),`
      `,t.sample?e(i.Fragment,null,e("button",{type:"button",onClick:t.bolArrives,style:{minHeight:"44px",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",color:"var(--brand)",cursor:"pointer"}},"Sample: the signed BOL comes in")):null,`
      `,t.isLive?e(i.Fragment,null,e("a",{href:t.bolHref,style:{minHeight:"44px",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",color:"var(--brand)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none"}},"Add the Signed BOL")):null,`
    `):null,`
    `,t.isReady?e(i.Fragment,null,`
      `,e("button",{type:"button",onClick:t.send,style:{minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Send Invoice to ",n(t.short)),`
      `,t.factor?e(i.Fragment,null,e("button",{type:"button",onClick:t.sendFactor,style:{minHeight:"44px",border:"0",background:"transparent",fontFamily:"inherit",cursor:"pointer",padding:"0 4px",fontSize:"13px",lineHeight:"1.45",color:"var(--muted)",textAlign:"center"}},"Send it to ",n(t.factor)," instead")):null,`
    `):null,`

    `,t.isSent?e(i.Fragment,null,`
      `,e("span",{"aria-hidden":"true",style:{width:"64px",height:"64px",borderRadius:"32px",background:"var(--brandSoft)",color:"var(--brand)",display:"flex",alignItems:"center",justifyContent:"center",marginTop:"24px"}},`
        `,e("svg",{width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),`
      `),`
      `,e("h2",{style:{margin:"0",fontSize:"24px",fontWeight:"600"}},n(t.sentTitle)),`
      `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5",color:"var(--ink2)"}},n(t.sentText)),`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"4px 16px"}},`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",gap:"12px",padding:"12px 0",borderBottom:"1px solid var(--line2)",fontSize:"14px"}},e("span",{style:{color:"var(--muted)"}},"Amount"),e("span",{style:{fontWeight:"600"}},n(t.amt))),`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",gap:"12px",padding:"12px 0",borderBottom:"1px solid var(--line2)",fontSize:"14px"}},e("span",{style:{color:"var(--muted)"}},"Due"),e("span",{style:{fontWeight:"600"}},n(t.due))),`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",gap:"12px",padding:"12px 0",fontSize:"14px"}},e("span",{style:{color:"var(--muted)"}},"Status"),e("span",{style:{fontWeight:"600"}},n(t.status))),`
      `),`
      `,e("p",{style:{margin:"0",fontSize:"14px",lineHeight:"1.5",color:"var(--ink2)"}},n(t.after)),`
      `,e("a",{href:"IncomeWebDark.dc.html",style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Back to Revenue"),`
    `):null,`
  `),`
  `,t.hasToast?e(i.Fragment,null,`
    `,e("div",{role:"status",style:{position:"fixed",left:"50%",bottom:"96px",transform:"translateX(-50%)",zIndex:"40",width:"min(420px, calc(100% - 32px))",boxSizing:"border-box",display:"flex",alignItems:"center",gap:"12px",padding:"12px 14px 12px 16px",borderRadius:"14px",background:"var(--ink)",color:"var(--bg)",fontSize:"14px",lineHeight:"1.4",boxShadow:"0 8px 24px rgba(21, 23, 28, 0.25)"}},`
      `,e("span",{style:{flex:"1"}},n(t.toastMsg)),`
      `,e("button",{type:"button",onClick:t.closeToast,style:{flex:"none",minHeight:"36px",padding:"0 12px",border:"0",borderRadius:"10px",background:"rgba(4, 21, 43, 0.12)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"OK"),`
    `),`
  `):null)),M=x({name:"InvoiceWebDark",Component:h,view:k,styles:y,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{M as default};
