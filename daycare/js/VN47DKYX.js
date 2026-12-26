import{a as l,b as i,c as p,d as s,g,i as e,j as x,k as y,l as f}from"./3E4AVJ3J.js";import"./OP2SA27G.js";var H=y("CCBigChargeDark"),h=class extends x{constructor(t){super(t),this.state={}}renderVals(){let t=this.props.live,a=t||{amt:"$865.00",merchant:"Lakeside Plumbing",when:"Dec 15, 2:20 PM \xB7 Business card \u2022\u20224402",head:"Big Charge \xB7 Dec 15, 2:20 PM",alert:!0,alertText:"$865.00 at Lakeside Plumbing. Was this you?",why:"Your repair charges are usually under $500. This one is much bigger, so we\u2019re checking.",step:"ask",reasons:["Repair or upkeep","New equipment","A one-time cost","Something else (type it)"],reason:"",typed:"",trucks:[{id:"Infants",label:"Infants"},{id:"Toddlers",label:"Toddlers"},{id:"Preschool",label:"Preschool"},{id:"School-Age",label:"School-Age"}],truck:"Infants"},o={step:a.step,reason:a.reason,truck:a.truck,typed:a.typed,...this.state},d=o.step,u=a.reasons[a.reasons.length-1],c=r=>{this.setState({step:r===null?"ask":r?"yes":"no"}),t&&t.answer(r,"","",()=>this.setState({step:d}))};return{isAsk:d==="ask",isYes:d==="yes",isNo:d==="no",live:t,head:a.head,alert:a.alert,alertText:a.alertText,amt:a.amt,merchant:a.merchant,when:a.when,why:a.why,snap:"CCReceiptDark.dc.html?t="+(a.id||""),isOther:o.reason===u,typed:o.typed,typing:r=>this.setState({typed:r.target.value}),done:()=>{t&&t.answer(!0,o.reason===u?o.typed:o.reason,o.truck)},yes:()=>c(!0),no:()=>c(!1),back:()=>c(null),reasons:a.reasons.map(r=>({label:r,pressed:o.reason===r?"true":"false",border:o.reason===r?"2px solid var(--brand)":"1px solid var(--line3)",bg:o.reason===r?"var(--brandSoft)":"var(--panel)",pick:()=>this.setState({reason:r})})),trucks:a.trucks.map(({id:r,label:b})=>({label:b,pressed:o.truck===r?"true":"false",bg:o.truck===r?"var(--ink)":"var(--panel)",fg:o.truck===r?"var(--onBrand)":"var(--ink)",borderColor:o.truck===r?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:r})}))}}},k=l.dark+l.frame+l.clients+l.childcare+l.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,m=n=>e(i.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`
  `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
    `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--muted)"}},s(n.head)),`
    `,e("a",{href:"CCHomeDark.dc.html",style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},"Close"),`
  `),`

  `,e("main",{style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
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
        `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5",color:"var(--ink2)"}},"One tap. Big repairs can be written off differently, so this helps."),`
        `,e("div",{style:{display:"grid",gap:"8px"}},`
          `,g(n.reasons,(t,a)=>e(i.Fragment,{key:a},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{minHeight:"48px",textAlign:"left",padding:"0 14px",borderRadius:"12px",border:""+p(t?.border),background:""+p(t?.bg),color:"var(--ink)",fontFamily:"inherit",fontSize:"15px",fontWeight:"500",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,n.isOther?e(i.Fragment,null,e("input",{type:"text",value:n.typed??"",onInput:n.typing,maxLength:"200","aria-label":"What was it for?",placeholder:"A few words are enough",style:{minHeight:"48px",padding:"0 14px",border:"1px solid var(--line3)",borderRadius:"12px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px"}})):null,`
        `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingTop:"4px"}},"Which room?"),`
        `,e("div",{role:"group","aria-label":"Which room",style:{display:"flex",gap:"8px"}},`
          `,g(n.trucks,(t,a)=>e(i.Fragment,{key:a},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{flex:"1",minHeight:"44px",borderRadius:"22px",border:"1px solid "+p(t?.borderColor),background:""+p(t?.bg),color:""+p(t?.fg),fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,e("a",{href:n.snap,onClick:n.done,style:{minHeight:"48px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"12px",border:"1px solid var(--line3)",color:"var(--ink)",fontWeight:"600",fontSize:"15px",textDecoration:"none"}},"Add the Invoice Photo"),`
        `,e("a",{href:"CCHomeDark.dc.html",onClick:n.done,style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
        `,e("button",{type:"button",onClick:n.back,style:{minHeight:"44px",border:"0",background:"transparent",color:"var(--brand)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"Go Back"),`
      `),`
    `):null,`

    `,n.isNo?e(i.Fragment,null,`
      `,e("section",{style:{background:"#2E1A1A",borderRadius:"16px",padding:"20px 16px",display:"grid",gap:"12px",color:"#F6AEA9"}},`
        `,e("h1",{style:{margin:"0",fontSize:"22px",fontWeight:"600",color:"#F28B82"}},"Call Your Bank Now"),`
        `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5"}},"Use the phone number on the back of your card and tell them you don't recognize this charge. Banks act fastest when you call the same day."),`
        `,e("p",{style:{margin:"0",fontSize:"15px",lineHeight:"1.5"}},"We told your bookkeeper. They'll help you with the paperwork after you call."),`
        `,e("button",{type:"button",onClick:n.back,style:{minHeight:"48px",border:"1px solid #4D2B2B",borderRadius:"12px",background:"var(--panel)",color:"#F28B82",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"I tapped the wrong button"),`
      `),`
    `):null,`

    `,e("p",{style:{margin:"0",padding:"0 4px",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"You only get alerts like this for big or unusual charges and for bank connection problems. Change what counts as big in Settings."),`
  `))),R=f({name:"CCBigChargeDark",Component:h,view:m,styles:k,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{R as default};
