import{a as l,b as i,c as d,d as s,e as h,g as u,i as e,j as x,k as f,l as y}from"./T5AETMAO.js";import"./7DZ4HVD7.js";var T=f("BigChargeWebDark"),g=class extends x{constructor(t){super(t),this.state={}}renderVals(){let t=this.props.live,r=t||{amt:"$4,850.00",merchant:"Twin Ports Truck Repair",when:"Dec 21, 3:48 PM \xB7 Business checking \u2022\u20224821",head:"Big Charge \xB7 Dec 21, 3:48 PM",alert:!0,alertText:"$4,850.00 at Twin Ports Truck Repair. Was this you?",why:"Your repair charges are usually under $800. This one is much bigger, so we\u2019re checking.",step:"ask",reasons:["Truck repair","Tires or parts","New equipment","Something else (type it)"],reason:"",typed:"",trucks:[{id:"Truck 1",label:"Truck 1"},{id:"Truck 2",label:"Truck 2"},{id:"Truck 3",label:"Truck 3"}],truck:"Truck 2"},o={step:r.step,reason:r.reason,truck:r.truck,typed:r.typed,...this.state},p=o.step,k=r.reasons[r.reasons.length-1],c=a=>{this.setState({step:a===null?"ask":a?"yes":"no"}),t&&t.answer(a,"","",()=>this.setState({step:p}))};return{isAsk:p==="ask",isYes:p==="yes",isNo:p==="no",live:t,head:r.head,alert:r.alert,alertText:r.alertText,amt:r.amt,merchant:r.merchant,when:r.when,why:r.why,snap:"ReceiptWebDark.dc.html?t="+(r.id||""),isOther:o.reason===k,typed:o.typed,typing:a=>this.setState({typed:a.target.value}),done:()=>{t&&t.answer(!0,o.reason===k?o.typed:o.reason,o.truck)},yes:()=>c(!0),no:()=>c(!1),back:()=>c(null),reasons:r.reasons.map(a=>({label:a,pressed:o.reason===a?"true":"false",border:o.reason===a?"2px solid var(--brand)":"1px solid var(--line3)",bg:o.reason===a?"var(--brandSoft)":"var(--panel)",pick:()=>this.setState({reason:a})})),trucks:r.trucks.map(({id:a,label:b})=>({label:b,pressed:o.truck===a?"true":"false",bg:o.truck===a?"var(--ink)":"var(--panel)",fg:o.truck===a?"var(--onBrand)":"var(--ink)",borderColor:o.truck===a?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:a})}))}}},m=l.dark+l.frame+l.clients+l.trucking+l.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}


.w-chat .w-main{flex:1 1 auto!important;overflow-y:auto!important;padding:18px 24px!important;background:#0D0F12}

`,v=n=>e(i.Fragment,null,e("div",{className:"w-root",style:{position:"relative",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",fontVariantNumeric:"tabular-nums"}},e("aside",{className:"side","aria-label":"Menu"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"ProfileWebDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},h(n,"initial","RT")),e("b",null,h(n,"business","Riverline Trucking"))),e("view-switch",null)),`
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
  `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
    `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--muted)"}},s(n.head)),`
    `,e("a",{href:"OwnerWebDark.dc.html",style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},"Close"),`
  `),`

  `,e("main",{className:"w-main w-narrow",style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
    `,n.alert?e(i.Fragment,null,`
    `,e("div",{"aria-label":"How the alert looked on the lock screen",style:{display:"flex",gap:"12px",padding:"12px 14px",borderRadius:"var(--r)",background:"var(--panel)",boxShadow:"0 4px 14px rgba(21, 23, 28, 0.10)"}},`
      `,e("span",{"aria-hidden":"true",style:{flex:"none",width:"36px",height:"36px",borderRadius:"9px",background:"var(--brand)",color:"var(--onBrand)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"600",fontSize:"14px"}},"YF"),`
      `,e("span",{style:{display:"grid",gap:"2px",fontSize:"14px",lineHeight:"1.35"}},e("strong",null,"Big charge on your business account"),e("span",null,s(n.alertText))),`
    `),`
    `):null,`

    `,n.isAsk?e(i.Fragment,null,`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"20px 16px",display:"grid",gap:"12px"}},`
        `,e("h1",{style:{margin:"0",fontSize:"24px",fontWeight:"600"}},"Was this you?"),`
        `,e("span",{style:{fontSize:"34px",fontWeight:"600",letterSpacing:"-0.02em"}},s(n.amt)),`
        `,e("div",{style:{display:"grid",gap:"4px",fontSize:"15px"}},`
          `,e("span",{style:{fontWeight:"600"}},s(n.merchant)),`
          `,e("span",{style:{color:"var(--muted)"}},s(n.when)),`
        `),`
        `,e("p",{style:{margin:"0",padding:"12px 14px",borderRadius:"12px",background:"var(--amberSoft)",color:"var(--amber)",fontSize:"14px",lineHeight:"1.45"}},s(n.why)),`
        `,e("div",{style:{display:"grid",gap:"10px",paddingTop:"4px"}},`
          `,e("button",{type:"button",onClick:n.yes,style:{minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Yes, it was us"),`
          `,e("button",{type:"button",onClick:n.no,style:{minHeight:"52px",border:"1px solid var(--line3)",borderRadius:"14px",background:"var(--panel)",color:"#F28B82",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"No, I don't recognize it"),`
        `),`
      `),`
    `):null,`

    `,n.isYes?e(i.Fragment,null,`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"20px 16px",display:"grid",gap:"12px"}},`
        `,e("h1",{style:{margin:"0",fontSize:"22px",fontWeight:"600"}},"What was it for?"),`
        `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5",color:"var(--ink2)"}},"One click. Big repairs can be written off differently, so this helps."),`
        `,e("div",{style:{display:"grid",gap:"8px"}},`
          `,u(n.reasons,(t,r)=>e(i.Fragment,{key:r},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{minHeight:"48px",textAlign:"left",padding:"0 14px",borderRadius:"12px",border:""+d(t?.border),background:""+d(t?.bg),color:"var(--ink)",fontFamily:"inherit",fontSize:"15px",fontWeight:"500",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,n.isOther?e(i.Fragment,null,e("input",{type:"text",value:n.typed??"",onInput:n.typing,maxLength:"200","aria-label":"What was it for?",placeholder:"A few words are enough",style:{minHeight:"48px",padding:"0 14px",border:"1px solid var(--line3)",borderRadius:"12px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px"}})):null,`
        `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingTop:"4px"}},"Which truck?"),`
        `,e("div",{role:"group","aria-label":"Which truck",style:{display:"flex",gap:"8px"}},`
          `,u(n.trucks,(t,r)=>e(i.Fragment,{key:r},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{flex:"1",minHeight:"44px",borderRadius:"22px",border:"1px solid "+d(t?.borderColor),background:""+d(t?.bg),color:""+d(t?.fg),fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,e("a",{href:n.snap,onClick:n.done,style:{minHeight:"48px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"12px",border:"1px solid var(--line3)",color:"var(--ink)",fontWeight:"600",fontSize:"15px",textDecoration:"none"}},"Add the Invoice Photo"),`
        `,e("a",{href:"OwnerWebDark.dc.html",onClick:n.done,style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
        `,e("button",{type:"button",onClick:n.back,style:{minHeight:"44px",border:"0",background:"transparent",color:"var(--brand)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"Go Back"),`
      `),`
    `):null,`

    `,n.isNo?e(i.Fragment,null,`
      `,e("section",{style:{background:"#2E1A1A",borderRadius:"16px",padding:"20px 16px",display:"grid",gap:"12px",color:"#F6AEA9"}},`
        `,e("h1",{style:{margin:"0",fontSize:"22px",fontWeight:"600",color:"#F28B82"}},"Call Your Bank Now"),`
        `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5"}},"Use the phone number on the back of your card and tell them you don't recognize this charge. Banks act fastest when you call the same day."),`
        `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5"}},"We told your bookkeeper. They'll help you with the paperwork after you call."),`
        `,e("button",{type:"button",onClick:n.back,style:{minHeight:"48px",border:"1px solid #4D2B2B",borderRadius:"12px",background:"var(--panel)",color:"#F28B82",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"I clicked the wrong button"),`
      `),`
    `):null,`

    `,e("p",{style:{margin:"0",padding:"0 4px",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"You only get alerts like this for big or unusual charges and for bank connection problems. Change what counts as big in Settings."),`
  `))),B=y({name:"BigChargeWebDark",Component:g,view:v,styles:m,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{B as default};
