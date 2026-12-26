import{a as r,b as i,c as d,d as n,i as e,j as g,k as x,l as u}from"./UNEJORHI.js";import"./HQDO7ODH.js";var W=x("Invoice"),c=class extends g{constructor(a){super(a);let o=a.startStep;this.state={step:o==="ready"||o==="sent"?o:"waiting"}}renderVals(){let a=this.props.live,o=a||{load:"77131",broker:"Prairie Freight Brokers",short:"Prairie Freight",amt:"$2,940.00",step:"waiting",waitText:"Waiting for the signed BOL. Amina is getting it. The invoice can go out the moment it\u2019s in.",number:"RL-1061",date:"Dec 23, 2026",from:"Riverline Trucking LLC",billTo:"Accounts payable",picked:"Picked up Dec 21 \xB7 Fargo, ND",dropped:"Delivered Dec 22 \xB7 Des Moines, IA",due:"Jan 22, 2027",terms:"30 days",rc:{note:"2 pages \xB7 from Amina, Dec 19",state:"Attached"},by:"Amina",bol:null,factor:"Bison Factoring",sentTitle:"Invoice Sent",sentText:"",status:"Waiting for payment",after:""},s=a?a.step:this.state.step,l=a?a.bol:{text:"Amina added the signed BOL today at 4:12 PM.",note:"1 page \xB7 from Amina, today 4:12 PM"},f=this.state.to||o.broker,p=a?!!l:s!=="waiting";return{load:o.load,broker:o.broker,short:o.short,amt:o.amt,waitText:o.waitText,bolText:l?l.text:"",number:o.number,date:o.date,from:o.from,billTo:o.billTo,picked:o.picked,dropped:o.dropped,due:o.due,terms:o.terms,rcNote:o.rc.note,rcState:o.rc.state,rcColor:o.rc.state==="Attached"?"var(--brand)":"var(--amberInk)",by:o.by,sample:!a,isLive:!!a,bolHref:a?a.bolHref:"",factor:o.factor,sendFactor:()=>a?a.send(!0):this.setState({step:"sent",to:o.factor}),sentTitle:o.sentTitle,sentText:a?a.sentText:f+" has the invoice, the rate confirmation and the signed BOL. Sent today at 4:15 PM.",status:o.status,after:o.after||"It stays under Still owed until the money lands in your bank. Then your bookkeeper marks it paid. If they pay late, you\u2019ll get a reminder you can send with one tap.",tap:Object.fromEntries(["Invoice sent to Prairie Freight Brokers."].map((y,h)=>["b"+h,()=>this.setState({toast:y})])),hasToast:!!this.state.toast,toastMsg:this.state.toast||"",closeToast:()=>this.setState({toast:null}),isWaiting:s==="waiting",isReady:s==="ready",isSent:s==="sent",isOpen:s!=="sent",bolState:p?"Attached":"Missing",bolColor:p?"var(--brand)":"var(--amberInk)",bolNote:p?l.note:"Not in yet",bolArrives:()=>this.setState({step:"ready"}),send:()=>a?a.send(!1):this.setState({step:"sent",to:""})}}},b=r.light+r.frame+r.clients+r.trucking+r.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,m=t=>e(i.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`
  `,e("header",{style:{flex:"none",display:"grid",gap:"2px",padding:"10px 16px 12px"}},`
    `,e("a",{href:"Income.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},`
      `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Revenue"),`
    `,e("h1",{style:{margin:"0",fontSize:"22px",fontWeight:"600"}},"Invoice for Load #",n(t.load)),`
    `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},n(t.broker)," \xB7 ",n(t.amt)),`
  `),`

  `,e("main",{style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"12px",alignContent:"start"}},`
    `,t.isWaiting?e(i.Fragment,null,`
      `,e("div",{style:{display:"flex",alignItems:"flex-start",gap:"8px",padding:"12px 14px",borderRadius:"14px",background:"var(--amberSoft)",color:"var(--amberInk)",fontSize:"14px",lineHeight:"1.45"}},`
        `,e("svg",{"aria-hidden":"true",style:{flex:"none",marginTop:"1px"},width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"12",cy:"12",r:"8.5"}),e("path",{d:"M12 7.5V12l3 2"})),`
        `,e("span",null,n(t.waitText)),`
      `),`
    `):null,`
    `,t.isReady?e(i.Fragment,null,`
      `,e("div",{style:{display:"flex",alignItems:"flex-start",gap:"8px",padding:"12px 14px",borderRadius:"14px",background:"var(--brandSoft)",color:"var(--brandInk)",fontSize:"14px",lineHeight:"1.45"}},`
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
          `,e("span",{style:{flex:"none",fontSize:"13px",fontWeight:"600",color:""+d(t.rcColor)}},n(t.rcState)),`
        `),`
        `,e("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",minHeight:"52px",fontSize:"15px"}},`
          `,e("span",{style:{display:"grid",gap:"2px"}},e("span",null,"Signed BOL"),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},n(t.bolNote))),`
          `,e("span",{style:{flex:"none",fontSize:"13px",fontWeight:"600",color:""+d(t.bolColor)}},n(t.bolState)),`
        `),`
      `),`

      `,e("p",{style:{margin:"0",padding:"0 4px",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"The ",n(t.amt)," comes from the rate confirmation ",n(t.by)," checked when the load was booked."),`
    `):null,`

    `,t.isWaiting?e(i.Fragment,null,`
      `,e("button",{onClick:t.tap?.b0,type:"button",disabled:!0,style:{minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--line3)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"not-allowed"}},"Send Invoice"),`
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
      `,e("a",{href:"Income.dc.html",style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Back to Revenue"),`
    `):null,`
  `),`
  `,t.hasToast?e(i.Fragment,null,`
    `,e("div",{role:"status",style:{position:"fixed",left:"50%",bottom:"96px",transform:"translateX(-50%)",zIndex:"40",width:"min(420px, calc(100% - 32px))",boxSizing:"border-box",display:"flex",alignItems:"center",gap:"12px",padding:"12px 14px 12px 16px",borderRadius:"14px",background:"var(--ink)",color:"var(--onBrand)",fontSize:"14px",lineHeight:"1.4",boxShadow:"0 8px 24px rgba(21, 23, 28, 0.25)"}},`
      `,e("span",{style:{flex:"1"}},n(t.toastMsg)),`
      `,e("button",{type:"button",onClick:t.closeToast,style:{flex:"none",minHeight:"36px",padding:"0 12px",border:"0",borderRadius:"10px",background:"rgba(255, 255, 255, 0.14)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},"OK"),`
    `),`
  `):null)),L=u({name:"Invoice",Component:c,view:m,styles:b,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{L as default};
