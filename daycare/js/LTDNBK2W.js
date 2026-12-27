import{a as l,b as i,c as d,d as s,e as c,g as u,i as e,j as x,k as f,l as b}from"./34BB24ZZ.js";import"./DR46YQGW.js";var B=f("CCBigChargeWebDark"),g=class extends x{constructor(t){super(t),this.state={}}renderVals(){let t=this.props.live,a=t||{amt:"$865.00",merchant:"Lakeside Plumbing",when:"Dec 15, 2:20 PM \xB7 Business card \u2022\u20224402",head:"Big Charge \xB7 Dec 15, 2:20 PM",alert:!0,alertText:"$865.00 at Lakeside Plumbing. Was this you?",why:"Your repair charges are usually under $500. This one is much bigger, so we\u2019re checking.",step:"ask",reasons:["Repair or upkeep","New equipment","A one-time cost","Something else (type it)"],reason:"",typed:"",trucks:[{id:"Infants",label:"Infants"},{id:"Toddlers",label:"Toddlers"},{id:"Preschool",label:"Preschool"},{id:"School-Age",label:"School-Age"}],truck:"Infants"},o={step:a.step,reason:a.reason,truck:a.truck,typed:a.typed,...this.state},p=o.step,k=a.reasons[a.reasons.length-1],h=r=>{this.setState({step:r===null?"ask":r?"yes":"no"}),t&&t.answer(r,"","",()=>this.setState({step:p}))};return{isAsk:p==="ask",isYes:p==="yes",isNo:p==="no",live:t,head:a.head,alert:a.alert,alertText:a.alertText,amt:a.amt,merchant:a.merchant,when:a.when,why:a.why,snap:"CCReceiptWebDark.dc.html?t="+(a.id||""),isOther:o.reason===k,typed:o.typed,typing:r=>this.setState({typed:r.target.value}),done:()=>{t&&t.answer(!0,o.reason===k?o.typed:o.reason,o.truck)},yes:()=>h(!0),no:()=>h(!1),back:()=>h(null),reasons:a.reasons.map(r=>({label:r,pressed:o.reason===r?"true":"false",border:o.reason===r?"2px solid var(--brand)":"1px solid var(--line3)",bg:o.reason===r?"var(--brandSoft)":"var(--panel)",pick:()=>this.setState({reason:r})})),trucks:a.trucks.map(({id:r,label:y})=>({label:y,pressed:o.truck===r?"true":"false",bg:o.truck===r?"var(--ink)":"var(--panel)",fg:o.truck===r?"var(--onBrand)":"var(--ink)",borderColor:o.truck===r?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:r})}))}}},m=l.dark+l.frame+l.clients+l.childcare+l.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}


.w-chat .w-main{flex:1 1 auto!important;overflow-y:auto!important;padding:18px 24px!important;background:#0D0F12}

`,v=n=>e(i.Fragment,null,e("div",{className:"w-root",style:{position:"relative",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",fontVariantNumeric:"tabular-nums"}},e("aside",{className:"side","aria-label":"Menu"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"CCProfileWebDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},c(n,"initial","SC")),e("b",null,c(n,"business","Sunrise Child Care"))),e("view-switch",null)),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,`
      `,e("a",{className:"nav",href:"CCHomeWebDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e("nav-count",{"data-k":"t","data-c":"C"})),`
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
  `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
    `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--muted)"}},s(n.head)),`
    `,e("a",{href:"CCHomeWebDark.dc.html",style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},"Close"),`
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
          `,u(n.reasons,(t,a)=>e(i.Fragment,{key:a},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{minHeight:"48px",textAlign:"left",padding:"0 14px",borderRadius:"12px",border:""+d(t?.border),background:""+d(t?.bg),color:"var(--ink)",fontFamily:"inherit",fontSize:"15px",fontWeight:"500",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,n.isOther?e(i.Fragment,null,e("input",{type:"text",value:n.typed??"",onInput:n.typing,maxLength:"200","aria-label":"What was it for?",placeholder:"A few words are enough",style:{minHeight:"48px",padding:"0 14px",border:"1px solid var(--line3)",borderRadius:"12px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px"}})):null,`
        `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingTop:"4px"}},"Which room?"),`
        `,e("div",{role:"group","aria-label":"Which room",style:{display:"flex",gap:"8px"}},`
          `,u(n.trucks,(t,a)=>e(i.Fragment,{key:a},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{flex:"1",minHeight:"44px",borderRadius:"22px",border:"1px solid "+d(t?.borderColor),background:""+d(t?.bg),color:""+d(t?.fg),fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,e("a",{href:n.snap,onClick:n.done,style:{minHeight:"48px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"12px",border:"1px solid var(--line3)",color:"var(--ink)",fontWeight:"600",fontSize:"15px",textDecoration:"none"}},"Add the Invoice Photo"),`
        `,e("a",{href:"CCHomeWebDark.dc.html",onClick:n.done,style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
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
  `))),H=b({name:"CCBigChargeWebDark",Component:g,view:v,styles:m,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{H as default};
