import{a as c,b as a,c as w,d as o,g as u,i as e,j as v,k as S,l as C}from"./XZX745YU.js";import"./BPJEZJG5.js";var I=S("CCTransactionDark"),y=class extends v{constructor(i){super(i),this.state={receipt:!1}}renderVals(){let i=this.props.live,n=i||{amt:"$865.00",merchant:"Lakeside Plumbing",when:"Dec 15, 2:20 PM \xB7 Business card \u2022\u20224402",pending:!1,bank:"LAKESIDE PLUMBING AUTOPAY",at:"Dec 15, 2:20 PM",category:"Repairs & upkeep \xB7 Infants",hasReceipt:!0,noReceipt:!1,receiptSub:"Matches the bank: $865.00",receiptBy:"Added by Ayaan W. (owner) \xB7 original photo kept 7 years",note:"",history:[{what:"Showed up from your bank right away",when:"Dec 15, 2:22 PM",next:!1},{what:"Ayaan W. added the receipt photo",when:"Dec 15, 2:29 PM",next:!1},{what:"Sorted as Repairs & tires",when:"Dec 16, 6:14 AM",next:!1}],report:{id:"",what:""},catNames:["Rent","Food & kitchen","Classroom & curriculum","Utilities","Repairs & upkeep","Licensing, training & software","Office & phones"],truckNames:["Infants","Toddlers","Preschool","School-Age","Whole center"]},W="var(--brand)",z="var(--amber)";return{wr:((r,p)=>{let d=i&&i.ask("purchase",n.id),f=this.state[r]||{},l=d&&d.what&&!f.hide?{sent:d.what}:f,R=s=>this.setState({[r]:{...l,...s}}),x=s=>d?d.send(s,()=>this.setState({[r]:{}})):this.setState({[r]:{sent:s}}),b={split:["How much of it was for the business?","Like $400 business, the rest personal"],other:["What looks wrong?","A few words are enough"],cash:["What was it for, and about how much?","Like the Ali family, $1,250 cash"],missing:["Which family or payment is missing?","Family name, payment or date"],claim:["Which fee, and for which family?","Like a late pickup fee, the Ali family, Dec 12"],amount:["What is the new amount?","Like $199.50 a month"]},k=b[l.step]||["",""];return{toggle:()=>this.setState({[r]:l.open||l.sent?{hide:!0}:{hide:!0,open:!0}}),exp:l.open?"true":"false",label:l.open||l.sent?"Hide":"Show",menu:!!l.open&&!l.step&&!l.sent,sent:!!l.sent,what:l.sent||"",undo:()=>d?d.undo():this.setState({[r]:{}}),pickCat:l.step==="cat",pickTruck:l.step==="truck",pickNote:!!b[l.step],noteAsk:k[0],notePh:k[1],noteSend:s=>{let g=i&&s&&s.currentTarget?s.currentTarget.parentNode.querySelector("input"):null,h=g?g.value.trim():"";x((p.find(m=>m[1]===l.step)||[""])[0]+(h?": "+h:""))},opts:p.map(([s,g,h])=>({label:s,href:h||"",isLink:!!h,isBtn:!h,go:()=>g==="confirm"?x(s):R({step:g}),store:()=>{try{sessionStorage.setItem("msgDraft",s+": ")}catch{}}})),cats:n.catNames.map(s=>({label:s,go:()=>x("Wrong category, should be "+s)})),trucks:n.truckNames.map(s=>({label:s,go:()=>x("Wrong room, should be "+s)}))}})("wr",[["Wrong category","cat"],["Personal expense","confirm"],["Wrong room","truck"],["Part business, part personal","split"],["Charged twice","confirm"],["I don\u2019t recognize this","","CCBigChargeDark.dc.html?t="+(n.id||"")],["Something else","other"]]),showReceipt:this.state.receipt,receiptExpanded:this.state.receipt?"true":"false",receiptLabel:this.state.receipt?"Hide":"View",toggleReceipt:()=>{let r=!this.state.receipt;r&&i&&n.photo?i.openPhoto(n.photo,p=>this.setState({photo:p,receipt:!0})):this.setState({receipt:r})},live:i,amt:n.amt,merchant:n.merchant,when:n.when,pending:n.pending,bank:n.bank,at:n.at,category:n.category,hasReceipt:n.hasReceipt,noReceipt:n.noReceipt,receiptSub:n.receiptSub,receiptBy:n.receiptBy,snap:"CCReceiptDark.dc.html?t="+(n.id||""),photo:this.state.photo||"",hasPhoto:!!this.state.photo,drawn:!this.state.photo,photoAlt:"Receipt from "+n.merchant,note:this.state.note!==void 0?this.state.note:n.note,typing:r=>this.setState({note:r.target.value,saved:!1}),keepNote:()=>{let r=this.state.note;if(r===void 0||r.trim()===n.note)return;let p=()=>this.setState({saved:!0});i?i.saveNote(n.id,r,p):p()},noteLine:this.state.saved?"Saved with this purchase.":"Your words are saved with this purchase as proof of what it was for.",history:n.history.map(r=>({...r,dot:r.next?z:W}))}}},L=c.dark+c.frame+c.clients+c.childcare+c.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,A=t=>e(a.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`
  `,e("header",{style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 8px"}},`
    `,e("a",{href:"CCBreakdownDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},`
      `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Expenses"),`
    `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"16px",border:"1px solid var(--brandLine)",borderRadius:"var(--r)",background:"var(--glow)"}},e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},o(t.amt)),`
    `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},o(t.merchant)),`
    `,e("span",{style:{fontSize:"13px",color:"var(--glowSub)"}},o(t.when),t.pending?e(a.Fragment,null," \xB7 ",e("span",{style:{color:"var(--amber)",fontWeight:"600"}},"Pending")):null))),`

  `,e("main",{style:{flex:"1",overflowY:"auto",padding:"8px 16px 24px",display:"grid",gap:"12px",alignContent:"start"}},`
    `,e("section",{"aria-label":"From your bank",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"10px"}},`
      `,e("span",{style:{display:"flex",alignItems:"center",gap:"6px",fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},`
        `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),e("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})),`
        From your bank \xB7 can't be changed`),`
      `,e("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"8px",fontSize:"14px"}},`
        `,e("span",{style:{color:"var(--muted)"}},"Bank shows"),e("span",{style:{textAlign:"right"}},o(t.bank)),`
        `,e("span",{style:{color:"var(--muted)"}},"Date"),e("span",{style:{textAlign:"right"}},o(t.at)),`
        `,e("span",{style:{color:"var(--muted)"}},"Amount"),e("span",{style:{textAlign:"right"}},o(t.amt)),`
      `),`
    `),`

    `,e("section",{"aria-label":"Category",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"4px"}},`
      `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"Category"),`
      `,e("span",{style:{fontSize:"16px",fontWeight:"600"}},o(t.category)),`
      `,t.wr?.sent?e(a.Fragment,null,e("span",{style:{justifySelf:"start",fontSize:"12px",fontWeight:"600",padding:"2px 8px",borderRadius:"6px",background:"var(--brandSoft)",color:"var(--glowSub)"}},"Waiting on your bookkeeper")):null,`
    `),`

    `,e("section",{"aria-label":"Receipt",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"0 16px",display:"grid"}},`
      `,t.hasReceipt?e(a.Fragment,null,`
      `,e("button",{type:"button",onClick:t.toggleReceipt,"aria-expanded":t.receiptExpanded,style:{display:"flex",alignItems:"center",gap:"12px",minHeight:"60px",padding:"0",border:"0",background:"none",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},`
        `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},"Receipt Attached"),e("span",{style:{fontSize:"13px",color:"var(--ink2)"}},o(t.receiptSub))),`
        `,e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--brand)"}},o(t.receiptLabel)),`
      `),`
      `,t.showReceipt?e(a.Fragment,null,`
        `,e("div",{style:{display:"flex",gap:"14px",alignItems:"center",padding:"0 0 14px"}},`
      `,t.drawn?e(a.Fragment,null,e("div",{"aria-hidden":"true",style:{flex:"none",width:"64px",height:"84px",borderRadius:"8px",background:"var(--amberSoft)",border:"1px solid #E4DFD5",display:"grid",gap:"5px",alignContent:"center",padding:"0 10px"}},`
        `,e("span",{style:{display:"block",height:"4px",borderRadius:"2px",background:"#CFC8BB"}}),`
        `,e("span",{style:{display:"block",height:"4px",width:"70%",borderRadius:"2px",background:"#CFC8BB"}}),`
        `,e("span",{style:{display:"block",height:"4px",borderRadius:"2px",background:"#CFC8BB"}}),`
        `,e("span",{style:{display:"block",height:"4px",width:"50%",borderRadius:"2px",background:"#9E9686"}}),`
      `)):null,t.hasPhoto?e(a.Fragment,null,e("img",{src:t.photo,alt:t.photoAlt,style:{maxWidth:"100%",maxHeight:"60vh",objectFit:"contain",borderRadius:"10px"}})):null,`
          `,e("span",{style:{fontSize:"12px",color:"var(--muted)"}},o(t.receiptBy)),`
        `),`
      `):null,`
      `):null,`
      `,t.noReceipt?e(a.Fragment,null,e("a",{href:t.snap,style:{display:"flex",alignItems:"center",gap:"12px",minHeight:"60px",padding:"0",border:"0",background:"none",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer",textDecoration:"none"}},e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},"No Receipt Yet"),e("span",{style:{fontSize:"13px",color:"var(--ink2)"}},o(t.receiptSub))),e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--brand)"}},"Add"))):null,`
    `),`

    `,e("section",{"aria-label":"Add note",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"8px"}},`
      `,e("label",{htmlFor:"note",style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},"Add Note"),`
      `,e("textarea",{id:"note",rows:"2",value:t.note??"",onInput:t.typing,onBlur:t.keepNote,maxLength:"500",placeholder:"Like: Preschool, field trip",style:{background:"var(--panel)",fontFamily:"inherit",fontSize:"15px",padding:"10px 12px",border:"1px solid var(--line3)",borderRadius:"10px",resize:"none",color:"var(--ink)"}}),`
      `,e("span",{style:{fontSize:"12px",color:"var(--muted)"}},o(t.noteLine)),`
    `),`

    `,e("section",{"aria-label":"History",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"12px"}},`
      `,e("h2",{style:{margin:"0",fontSize:"15px",fontWeight:"600"}},"History"),`
      `,u(t.history,(i,n)=>e(a.Fragment,{key:n},`
        `,e("div",{style:{display:"flex",gap:"12px"}},`
          `,e("span",{"aria-hidden":"true",style:{flex:"none",width:"10px",height:"10px",marginTop:"5px",borderRadius:"5px",background:""+w(i?.dot)}}),`
          `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{style:{fontSize:"14px"}},o(i?.what)),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},o(i?.when))),`
        `),`
      `)),`
    `),`

    `,e("section",{"aria-label":"Something\u2019s wrong?",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"0 16px",display:"grid"}},`
      `,e("button",{type:"button",onClick:t.wr?.toggle,"aria-expanded":t.wr?.exp,style:{display:"flex",alignItems:"center",gap:"12px",minHeight:"60px",padding:"8px 0",border:"0",background:"none",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},`
        `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},"Something\u2019s wrong?"),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"Tell your bookkeeper. Nothing changes until they check it.")),`
        `,e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--brand)"}},o(t.wr?.label)),`
      `),`
      `,t.wr?.menu?e(a.Fragment,null,`
        `,u(t.wr?.opts,(i,n)=>e(a.Fragment,{key:n},`
          `,i?.isBtn?e(a.Fragment,null,e("button",{type:"button",onClick:i?.go,style:{display:"flex",alignItems:"center",gap:"12px",minHeight:"52px",padding:"0",border:"0",borderTop:"1px solid var(--line2)",background:"none",fontFamily:"inherit",fontSize:"15px",color:"var(--ink)",textAlign:"left",cursor:"pointer",textDecoration:"none"}},e("span",{style:{flex:"1"}},o(i?.label)),e("svg",{"aria-hidden":"true",style:{flex:"none"},width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"var(--faint)",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})))):null,`
          `,i?.isLink?e(a.Fragment,null,e("a",{href:i?.href,onClick:i?.store,style:{display:"flex",alignItems:"center",gap:"12px",minHeight:"52px",padding:"0",border:"0",borderTop:"1px solid var(--line2)",background:"none",fontFamily:"inherit",fontSize:"15px",color:"var(--ink)",textAlign:"left",cursor:"pointer",textDecoration:"none"}},e("span",{style:{flex:"1"}},o(i?.label)),e("svg",{"aria-hidden":"true",style:{flex:"none"},width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"var(--faint)",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})))):null,`
        `)),`
      `):null,`
      `,t.wr?.pickCat?e(a.Fragment,null,`
        `,e("div",{style:{display:"grid",gap:"10px",padding:"12px 0 16px",borderTop:"1px solid var(--line2)"}},e("span",{style:{fontSize:"14px",fontWeight:"600"}},"Which category does it belong in?"),e("span",{style:{display:"flex",flexWrap:"wrap",gap:"8px"}},u(t.wr?.cats,(i,n)=>e(a.Fragment,{key:n},e("button",{type:"button",onClick:i?.go,style:{minHeight:"40px",padding:"0 14px",borderRadius:"20px",border:"1px solid var(--line3)",background:"var(--panel)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",color:"var(--ink)",cursor:"pointer"}},o(i?.label)))))),`
      `):null,`
      `,t.wr?.pickTruck?e(a.Fragment,null,`
        `,e("div",{style:{display:"grid",gap:"10px",padding:"12px 0 16px",borderTop:"1px solid var(--line2)"}},e("span",{style:{fontSize:"14px",fontWeight:"600"}},"Which room was it?"),e("span",{style:{display:"flex",flexWrap:"wrap",gap:"8px"}},u(t.wr?.trucks,(i,n)=>e(a.Fragment,{key:n},e("button",{type:"button",onClick:i?.go,style:{minHeight:"40px",padding:"0 14px",borderRadius:"20px",border:"1px solid var(--line3)",background:"var(--panel)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",color:"var(--ink)",cursor:"pointer"}},o(i?.label)))))),`
      `):null,`
      `,t.wr?.pickNote?e(a.Fragment,null,`
        `,e("div",{style:{display:"grid",gap:"10px",padding:"12px 0 16px",borderTop:"1px solid var(--line2)"}},e("label",{htmlFor:"wr-note",style:{fontSize:"14px",fontWeight:"600"}},o(t.wr?.noteAsk)),e("input",{id:"wr-note",type:"text",placeholder:t.wr?.notePh,style:{minHeight:"44px",padding:"0 12px",border:"1px solid var(--line3)",borderRadius:"10px",background:"var(--panel)",fontFamily:"inherit",fontSize:"15px",color:"var(--ink)"}}),e("button",{type:"button",onClick:t.wr?.noteSend,style:{justifySelf:"start",minHeight:"42px",padding:"0 18px",border:"0",borderRadius:"10px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"Send to My Bookkeeper")),`
      `):null,`
      `,t.wr?.sent?e(a.Fragment,null,`
        `,e("div",{style:{display:"grid",gap:"4px",margin:"0 0 16px",padding:"12px 14px",borderRadius:"12px",background:"var(--brandSoft)",border:"1px solid var(--brandLine)"}},`
          `,e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--glowSub)"}},"Sent to your bookkeeper: ",o(t.wr?.what)),`
          `,e("span",{style:{fontSize:"13px",lineHeight:"1.45",color:"var(--ink2)"}},"Waiting on your bookkeeper. Nothing changes until they check it."),`
          `,e("button",{type:"button",onClick:t.wr?.undo,style:{justifySelf:"start",minHeight:"36px",padding:"0",border:"0",background:"none",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",color:"var(--brand)",cursor:"pointer"}},"Undo"),`
        `),`
      `):null,`
    `),`
  `),`

  `,e("nav",{className:"tabs","aria-label":"Main"},`
    `,e("a",{href:"CCHomeDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),"Dashboard",e("nav-count",{"data-k":"t","data-c":"C"})),`
    `,e("a",{href:"CCMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),"Messages",e("nav-count",{"data-k":"m","data-c":"C"})),`
    `,e("a",{href:"CCPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),"Payroll"),`
    `,e("a",{href:"CCAttendanceDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"9",cy:"8",r:"3.400"}),e("path",{d:"M2.800 20c.3-3.700 2.700-5.800 6.200-5.800 1.700 0 3.100.5 4.200 1.400M14.500 17.500l2.300 2.300 4.400-4.800"})),"Attendance"),`
    `,e("a",{href:"CCMoreDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16M4 12h16M4 17h16"})),"More"),`
  `))),j=C({name:"CCTransactionDark",Component:y,view:A,styles:L,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{j as default};
