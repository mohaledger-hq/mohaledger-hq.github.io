import{a as l,b as i,c as p,d as s,g,i as e,j as x,k as y,l as f}from"./UXQFB7QN.js";import"./NBAL4U7O.js";var B=y("BigChargeDark"),u=class extends x{constructor(t){super(t),this.state={}}renderVals(){let t=this.props.live,r=t||{amt:"$4,850.00",merchant:"Twin Ports Truck Repair",when:"Dec 21, 3:48 PM \xB7 Business checking \u2022\u20224821",head:"Big Charge \xB7 Dec 21, 3:48 PM",alert:!0,alertText:"$4,850.00 at Twin Ports Truck Repair. Was this you?",why:"Your repair charges are usually under $800. This one is much bigger, so we\u2019re checking.",step:"ask",reasons:["Truck repair","Tires or parts","New equipment","Something else (type it)"],reason:"",typed:"",trucks:[{id:"Truck 1",label:"Truck 1"},{id:"Truck 2",label:"Truck 2"},{id:"Truck 3",label:"Truck 3"}],truck:"Truck 2"},o={step:r.step,reason:r.reason,truck:r.truck,typed:r.typed,...this.state},d=o.step,h=r.reasons[r.reasons.length-1],c=a=>{this.setState({step:a===null?"ask":a?"yes":"no"}),t&&t.answer(a,"","",()=>this.setState({step:d}))};return{isAsk:d==="ask",isYes:d==="yes",isNo:d==="no",live:t,head:r.head,alert:r.alert,alertText:r.alertText,amt:r.amt,merchant:r.merchant,when:r.when,why:r.why,snap:"ReceiptDark.dc.html?t="+(r.id||""),isOther:o.reason===h,typed:o.typed,typing:a=>this.setState({typed:a.target.value}),done:()=>{t&&t.answer(!0,o.reason===h?o.typed:o.reason,o.truck)},yes:()=>c(!0),no:()=>c(!1),back:()=>c(null),reasons:r.reasons.map(a=>({label:a,pressed:o.reason===a?"true":"false",border:o.reason===a?"2px solid var(--brand)":"1px solid var(--line3)",bg:o.reason===a?"var(--brandSoft)":"var(--panel)",pick:()=>this.setState({reason:a})})),trucks:r.trucks.map(({id:a,label:b})=>({label:b,pressed:o.truck===a?"true":"false",bg:o.truck===a?"var(--ink)":"var(--panel)",fg:o.truck===a?"var(--onBrand)":"var(--ink)",borderColor:o.truck===a?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:a})}))}}},k=l.dark+l.frame+l.clients+l.trucking+l.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,m=n=>e(i.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`
  `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
    `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--muted)"}},s(n.head)),`
    `,e("a",{href:"HomeDark.dc.html",style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},"Close"),`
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
          `,g(n.reasons,(t,r)=>e(i.Fragment,{key:r},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{minHeight:"48px",textAlign:"left",padding:"0 14px",borderRadius:"12px",border:""+p(t?.border),background:""+p(t?.bg),color:"var(--ink)",fontFamily:"inherit",fontSize:"15px",fontWeight:"500",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,n.isOther?e(i.Fragment,null,e("input",{type:"text",value:n.typed??"",onInput:n.typing,maxLength:"200","aria-label":"What was it for?",placeholder:"A few words are enough",style:{minHeight:"48px",padding:"0 14px",border:"1px solid var(--line3)",borderRadius:"12px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px"}})):null,`
        `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingTop:"4px"}},"Which truck?"),`
        `,e("div",{role:"group","aria-label":"Which truck",style:{display:"flex",gap:"8px"}},`
          `,g(n.trucks,(t,r)=>e(i.Fragment,{key:r},`
            `,e("button",{type:"button",onClick:t?.pick,"aria-pressed":t?.pressed,style:{flex:"1",minHeight:"44px",borderRadius:"22px",border:"1px solid "+p(t?.borderColor),background:""+p(t?.bg),color:""+p(t?.fg),fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},s(t?.label)),`
          `)),`
        `),`
        `,e("a",{href:n.snap,onClick:n.done,style:{minHeight:"48px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"12px",border:"1px solid var(--line3)",color:"var(--ink)",fontWeight:"600",fontSize:"15px",textDecoration:"none"}},"Add the Invoice Photo"),`
        `,e("a",{href:"HomeDark.dc.html",onClick:n.done,style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontWeight:"600",fontSize:"16px",textDecoration:"none"}},"Done"),`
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
  `))),H=f({name:"BigChargeDark",Component:u,view:m,styles:k,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{H as default};
