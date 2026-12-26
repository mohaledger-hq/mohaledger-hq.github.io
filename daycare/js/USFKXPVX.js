import{a as l,b as o,c as g,d as a,e as h,g as d,i as e,j as x,k as f,l as m}from"./3E4AVJ3J.js";import"./OP2SA27G.js";var L=f("CCTaxYearsWebDark"),u=class extends x{constructor(t){super(t),this.state={year:t.startYear||null,share:t.startShare==="yes"}}renderVals(){let t=this.props.live,r=t||{now:"2026",all:"$10,325.00",since:2024,years:[{id:"2026",label:"2026",heading:"Estimated Tax Savings \xB7 2026 So Far",line:"Tax saved $1,850 \xB7 refunds and penalties $290",total:"$2,140.00",saved:"$1,850.00",refunds:"$290.00",note:"Updated every month. The tax saved becomes final when your 2026 return is filed.",items:[{what:"Food program set up right",proof:"Meal counts for each day, from attendance",amt:"$1,120.00",kind:"tax saved \u2013 Estimated",to:"writeOffs"},{what:"Kitchen equipment timing",proof:"Bought Mar 2026 \xB7 papers saved",amt:"$730.00",kind:"tax saved \u2013 Estimated",to:"writeOffs"},{what:"Double Sysco charge refunded",proof:"Caught Jun 4 \xB7 refunded Jun 12",amt:"$171.40",kind:"refund",to:"money"},{what:"Brightwheel billed twice",proof:"Caught Sep 2 \xB7 refunded Sep 9",amt:"$72.40",kind:"refund",to:"money"},{what:"Late payroll penalty removed",proof:"Minnesota letter Oct 2 \xB7 removed Oct 21",amt:"$46.20",kind:"penalty removed",to:"letter"}]},{id:"2025",label:"2025",heading:"Estimated Tax Savings in 2025",line:"Tax saved $4,120 \xB7 refunds $790",total:"$4,910.00",saved:"$4,120.00",refunds:"$790.00",note:"",items:[{what:"Food program set up right",proof:"Meal counts for each day, from attendance",amt:"$2,640.00",kind:"tax saved",to:"writeOffs"},{what:"Playground set written off in its first year",proof:"Bought Feb 2025 \xB7 papers saved",amt:"$1,480.00",kind:"tax saved",to:"writeOffs"},{what:"Insurance billed twice",proof:"Caught Aug 2025 \xB7 refunded",amt:"$640.00",kind:"refund",to:"money"},{what:"Card late fee waived",proof:"Caught Nov 2025",amt:"$150.00",kind:"refund",to:"money"}]},{id:"2024",label:"2024",heading:"Estimated Tax Savings in 2024",line:"Tax saved $1,000 \xB7 refunds $2,275",total:"$3,275.00",saved:"$1,000.00",refunds:"$2,275.00",note:"Your bookkeeper reviewed your 2024 return when you joined, found what was missed, and amended it.",items:[{what:"Missed CCAP absent days",proof:"Found in the 2024 attendance",amt:"$1,900.00",kind:"refund",to:"money"},{what:"Van loan interest left off",proof:"From the 2024 loan statements",amt:"$1,000.00",kind:"tax saved",to:"writeOffs"},{what:"Unemployment tax refund",proof:"Paid twice in 2024",amt:"$375.00",kind:"refund",to:"money"}]}]},y={letter:"CCLetterWebDark.dc.html",road:"CCWriteOffsWebDark.dc.html",writeOffs:"CCWriteOffsWebDark.dc.html"},s=r.years.find(i=>i.id===this.state.year),v=r.years.find(i=>i.id===r.now)||{id:r.now,label:r.now,line:"Nothing found yet this year",total:"$0.00"},c=r.years.filter(i=>i.id!==r.now);return{live:t,all:r.all,since:r.since?"Since you joined in "+r.since+" \xB7 ":"",now:v,hasPast:c.length>0,isList:!s,isDetail:!!s,openNow:()=>this.setState({year:r.now}),past:c.map(i=>Object.assign({},i,{open:()=>this.setState({year:i.id})})),cur:s?Object.assign({},s,{hasNote:!!s.note,items:s.items.map(i=>{let p=i.id?"CCTransactionWebDark.dc.html?t="+i.id:y[i.to];return Object.assign({},i,{href:p,link:!!p,plain:!p})})}):{heading:"",total:"",saved:"",refunds:"",note:"",hasNote:!1,items:[]},back:()=>this.setState({year:null,share:!1}),shareOpen:!!this.state.share,openShare:()=>this.setState({share:!0}),closeShare:()=>this.setState({share:!1}),shareFile:s?"Estimated Tax Savings "+s.id+".pdf":"",shareApps:[{label:"Messages",glyph:"\u2709",bg:"#34C759"},{label:"Mail",glyph:"@",bg:"#1E88E5"},{label:"Notes",glyph:"\u270E",bg:"#F4B400"},{label:"More",glyph:"\u2026",bg:"var(--faint)"}],shareActions:["Copy","Save to Files","Print"]}}},k=l.dark+l.frame+l.clients+l.childcare+l.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}


.w-chat .w-main{flex:1 1 auto!important;overflow-y:auto!important;padding:18px 24px!important;background:#0D0F12}

`,b=n=>e(o.Fragment,null,e("div",{className:"w-root",style:{position:"relative",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",fontVariantNumeric:"tabular-nums"}},e("aside",{className:"side","aria-label":"Menu"},`
    `,e("div",{className:"acctrow"},e("a",{className:"acctme",href:"CCProfileWebDark.dc.html","aria-label":"Your account and settings"},e("span",{className:"mark"},h(n,"initial","SC")),e("b",null,h(n,"business","Sunrise Child Care"))),e("view-switch",null)),`
    `,e("nav",{className:"sidenav","aria-label":"Main"},e("div",null,`
      `,e("a",{className:"nav",href:"CCHomeWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),e("span",null,"Dashboard"),e("nav-count",{"data-k":"t","data-c":"C"})),`
      `,e("a",{className:"nav",href:"CCMessagesWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),e("span",null,"Messages"),e("nav-count",{"data-k":"m","data-c":"C"})),`
      `,e("a",{className:"nav",href:"CCPayrollWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),e("span",null,"Payroll")),`
      `,e("a",{className:"nav",href:"CCAttendanceWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"9",cy:"8",r:"3.400"}),e("path",{d:"M2.800 20c.3-3.700 2.700-5.800 6.200-5.800 1.700 0 3.100.5 4.200 1.400M14.500 17.500l2.300 2.300 4.400-4.800"})),e("span",null,"Attendance")),`
      `,e("a",{className:"nav",href:"CCRoomsWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"})),e("span",null,"Rooms")),`
      `,e("a",{className:"nav",href:"CCStateWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 3l7.5 2.8v5.700c0 4.600-3.100 7.900-7.500 9.500-4.400-1.600-7.500-4.900-7.500-9.500V5.800zM8.800 12l2.300 2.300 4.200-4.500"})),e("span",null,"State and Safety")),`
      `,e("a",{className:"nav",href:"CCHistoryWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5h16v16H4zM8 3v4M16 3v4M4 10h16"})),e("span",null,"Financials")),`
      `,e("a",{className:"nav",href:"CCDocumentsWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h8l4 4v14H6zM14 3v4h4"})),e("span",null,"Documents")),`
      `,e("a",{className:"nav",href:"CCTaxWebDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"})),e("span",null,"Tax Center")),`
      `,e("a",{className:"nav",href:"CCLibraryWebDark.dc.html"},e("svg",{"aria-hidden":"true",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"})),e("span",null,"Library")),`
    `)),`
  `),`

  `,n.isList?e(o.Fragment,null,`
    `,e("header",{className:"w-head",style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 14px"}},`
      `,e("a",{href:"CCTaxWebDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--green)",textDecoration:"none"}},`
        `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Tax Center"),`
      `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"22px 24px",border:"1px solid var(--line)",borderRadius:"var(--r)",background:"var(--panel)"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--green)"}},"Estimated Tax Savings"),`
      `,e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},a(n.all)),`
      `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(n.since),"your tax preparer makes the final call"))),`
    `,e("main",{className:"w-main w-two",style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
      `,e("h2",{style:{margin:"4px 0 0",display:"flex",justifyContent:"space-between",alignItems:"baseline",fontSize:"15px",fontWeight:"600"}},"So Far This Year",e("span",{style:{fontSize:"13px",fontWeight:"500",color:"var(--muted)"}},"Updated monthly")),`
      `,e("button",{type:"button",onClick:n.openNow,style:{width:"100%",display:"flex",alignItems:"center",gap:"12px",padding:"16px",borderRadius:"var(--r)",border:"0",background:"#16191E",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},`
        `,e("span",{style:{flex:"1",display:"grid",gap:"3px"}},`
          `,e("span",{style:{fontSize:"18px",fontWeight:"600"}},a(n.now?.label)),`
          `,e("span",{style:{fontSize:"13px",color:"var(--green)"}},a(n.now?.line)),`
        `),`
        `,e("span",{style:{flex:"none",fontSize:"18px",fontWeight:"600"}},a(n.now?.total)),`
        `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"var(--green)",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})),`
      `),`

      `,n.hasPast?e(o.Fragment,null,e("h2",{style:{margin:"4px 0 0",fontSize:"15px",fontWeight:"600"}},"Past Years"),`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"0 16px"}},`
        `,d(n.past,(t,r)=>e(o.Fragment,{key:r},`
          `,e("button",{type:"button",onClick:t?.open,style:{width:"100%",display:"flex",alignItems:"center",gap:"12px",minHeight:"72px",padding:"12px 0",border:"0",borderBottom:"1px solid var(--line2)",background:"transparent",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"17px",fontWeight:"600"}},a(t?.label)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(t?.line))),`
            `,e("span",{style:{flex:"none",fontSize:"16px",fontWeight:"600"}},a(t?.total)),`
            `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"var(--muted)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})),`
          `),`
        `)),`
      `)):null,`
      `,e("p",{style:{margin:"0",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"This is extra money your bookkeeper found for you, beyond your regular write-offs. Tax saved is how much less tax you paid because of each find. Refunds and penalties removed are money you got back or never had to pay."),`
    `),`
  `):null,`

  `,n.isDetail?e(o.Fragment,null,`
    `,e("header",{className:"w-head",style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 14px"}},`
      `,e("span",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},`
        `,e("button",{type:"button",onClick:n.back,style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",padding:"0",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",color:"var(--green)",cursor:"pointer"}},`
          `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Money Found"),`
        `,e("button",{type:"button",onClick:n.openShare,"aria-label":"Share or save",style:{display:"inline-flex",alignItems:"center",gap:"6px",minHeight:"40px",padding:"0 12px",border:"0",borderRadius:"999px",background:"var(--line2)",color:"var(--green)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},`
          `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 15V3M7 8l5-5 5 5"}),e("path",{d:"M5 12v8h14v-8"})),"Share"),`
      `),`
      `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"22px 24px",border:"1px solid var(--line)",borderRadius:"var(--r)",background:"var(--panel)"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--green)"}},a(n.cur?.heading)),`
      `,e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},a(n.cur?.total)))),`
    `,e("main",{className:"w-main w-two",style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"14px 16px",display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"12px"}},`
        `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"Tax saved"),e("span",{style:{fontSize:"20px",fontWeight:"600"}},a(n.cur?.saved))),`
        `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"Refunds & penalties"),e("span",{style:{fontSize:"20px",fontWeight:"600"}},a(n.cur?.refunds))),`
      `),`
      `,n.cur?.hasNote?e(o.Fragment,null,`
        `,e("p",{style:{margin:"0",padding:"12px 14px",borderRadius:"12px",background:"var(--line2)",fontSize:"14px",lineHeight:"1.45",color:"var(--muted)"}},a(n.cur?.note)),`
      `):null,`
      `,e("h2",{style:{margin:"4px 4px 0",fontSize:"15px",fontWeight:"600"}},"Where It Came From"),`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"0 16px"}},`
        `,d(n.cur?.items,(t,r)=>e(o.Fragment,{key:r},`
          `,t?.link?e(o.Fragment,null,e("a",{href:t?.href,style:{display:"flex",alignItems:"center",gap:"10px",padding:"12px 0",borderBottom:"1px solid var(--line2)",color:"var(--ink)",textDecoration:"none"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(t?.what)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(t?.proof))),`
            `,e("span",{style:{flex:"none",display:"grid",gap:"2px",textAlign:"right"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(t?.amt)),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},a(t?.kind))),`
            `,e("svg",{"aria-hidden":"true",style:{flex:"none"},width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"var(--faint)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})),`
          `)):null,t?.plain?e(o.Fragment,null,e("div",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"12px 0",borderBottom:"1px solid var(--line2)",color:"var(--ink)"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(t?.what)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(t?.proof))),`
            `,e("span",{style:{flex:"none",display:"grid",gap:"2px",textAlign:"right"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(t?.amt)),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},a(t?.kind))),`
            `)):null,`
        `)),`
      `),`
      `,e("p",{style:{margin:"0",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"Click any one to see the proof behind it. Your tax returns are in Documents."),`
    `),`

    `,n.shareOpen?e(o.Fragment,null,`
      `,e("div",{style:{position:"absolute",inset:"0",background:"rgba(21,23,28,0.45)",display:"flex",alignItems:"flex-end"}},`
        `,e("div",{style:{width:"100%",background:"#0D0F12",borderRadius:"14px 14px 0 0",padding:"14px 0 24px",boxSizing:"border-box",display:"grid",gap:"14px",fontFamily:"-apple-system, Inter, system-ui, sans-serif"}},`
          `,e("div",{style:{display:"flex",alignItems:"center",gap:"12px",padding:"0 16px"}},`
            `,e("span",{"aria-hidden":"true",style:{flex:"none",width:"40px",height:"48px",borderRadius:"6px",background:"var(--panel)",border:"1px solid var(--line3)",display:"grid",placeItems:"end center",paddingBottom:"6px",boxSizing:"border-box",fontSize:"9px",fontWeight:"800",color:"#E8766B"}},"PDF"),`
            `,e("span",{style:{flex:"1",display:"grid",gap:"1px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(n.shareFile)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"PDF document \xB7 84 KB")),`
            `,e("button",{type:"button",onClick:n.closeShare,"aria-label":"Close",style:{flex:"none",width:"30px",height:"30px",border:"0",borderRadius:"15px",background:"var(--line)",color:"var(--muted)",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"\xD7"),`
          `),`
          `,e("div",{style:{display:"flex",justifyContent:"space-around",padding:"4px 8px",borderTop:"1px solid var(--line3)",borderBottom:"1px solid var(--line3)",paddingTop:"14px",paddingBottom:"12px"}},`
            `,d(n.shareApps,(t,r)=>e(o.Fragment,{key:r},`
              `,e("button",{type:"button",onClick:n.closeShare,style:{display:"grid",justifyItems:"center",gap:"6px",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"12px",color:"var(--ink)",cursor:"pointer"}},`
                `,e("span",{"aria-hidden":"true",style:{width:"56px",height:"56px",borderRadius:"14px",background:""+g(t?.bg),display:"grid",placeItems:"center",color:"#FFFFFF",fontSize:"22px",fontWeight:"600"}},a(t?.glyph)),a(t?.label)),`
            `)),`
          `),`
          `,e("div",{style:{margin:"0 16px",borderRadius:"12px",background:"var(--panel)",overflow:"hidden"}},`
            `,d(n.shareActions,(t,r)=>e(o.Fragment,{key:r},`
              `,e("button",{type:"button",onClick:n.closeShare,style:{width:"100%",minHeight:"48px",display:"flex",alignItems:"center",padding:"0 16px",border:"0",borderBottom:"1px solid var(--line2)",background:"var(--panel)",fontFamily:"inherit",fontSize:"16px",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},a(t)),`
            `)),`
          `),`
          `,e("span",{style:{padding:"0 20px",fontSize:"12px",color:"var(--muted)",textAlign:"center"}},"This is your phone's own share menu, so they can send or save it anywhere."),`
        `),`
      `),`
    `):null,`
  `):null)),F=m({name:"CCTaxYearsWebDark",Component:u,view:b,styles:k,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{F as default};
