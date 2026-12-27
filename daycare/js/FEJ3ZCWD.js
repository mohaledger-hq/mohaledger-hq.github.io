import{a as l,b as r,c as x,d as a,g as d,i as e,j as f,k as u,l as y}from"./34BB24ZZ.js";import"./DR46YQGW.js";var T=u("CCTaxYearsDark"),g=class extends f{constructor(n){super(n),this.state={year:n.startYear||null,share:n.startShare==="yes"}}renderVals(){let n=this.props.live,i=n||{now:"2026",all:"$10,325.00",since:2024,years:[{id:"2026",label:"2026",heading:"Estimated Tax Savings \xB7 2026 So Far",line:"Tax saved $1,850 \xB7 refunds and penalties $290",total:"$2,140.00",saved:"$1,850.00",refunds:"$290.00",note:"Updated every month. The tax saved becomes final when your 2026 return is filed.",items:[{what:"Food program set up right",proof:"Meal counts for each day, from attendance",amt:"$1,120.00",kind:"tax saved \u2013 Estimated",to:"writeOffs"},{what:"Kitchen equipment timing",proof:"Bought Mar 2026 \xB7 papers saved",amt:"$730.00",kind:"tax saved \u2013 Estimated",to:"writeOffs"},{what:"Double Sysco charge refunded",proof:"Caught Jun 4 \xB7 refunded Jun 12",amt:"$171.40",kind:"refund",to:"money"},{what:"Brightwheel billed twice",proof:"Caught Sep 2 \xB7 refunded Sep 9",amt:"$72.40",kind:"refund",to:"money"},{what:"Late payroll penalty removed",proof:"Minnesota letter Oct 2 \xB7 removed Oct 21",amt:"$46.20",kind:"penalty removed",to:"letter"}]},{id:"2025",label:"2025",heading:"Estimated Tax Savings in 2025",line:"Tax saved $4,120 \xB7 refunds $790",total:"$4,910.00",saved:"$4,120.00",refunds:"$790.00",note:"",items:[{what:"Food program set up right",proof:"Meal counts for each day, from attendance",amt:"$2,640.00",kind:"tax saved",to:"writeOffs"},{what:"Playground set written off in its first year",proof:"Bought Feb 2025 \xB7 papers saved",amt:"$1,480.00",kind:"tax saved",to:"writeOffs"},{what:"Insurance billed twice",proof:"Caught Aug 2025 \xB7 refunded",amt:"$640.00",kind:"refund",to:"money"},{what:"Card late fee waived",proof:"Caught Nov 2025",amt:"$150.00",kind:"refund",to:"money"}]},{id:"2024",label:"2024",heading:"Estimated Tax Savings in 2024",line:"Tax saved $1,000 \xB7 refunds $2,275",total:"$3,275.00",saved:"$1,000.00",refunds:"$2,275.00",note:"Your bookkeeper reviewed your 2024 return when you joined, found what was missed, and amended it.",items:[{what:"Missed CCAP absent days",proof:"Found in the 2024 attendance",amt:"$1,900.00",kind:"refund",to:"money"},{what:"Van loan interest left off",proof:"From the 2024 loan statements",amt:"$1,000.00",kind:"tax saved",to:"writeOffs"},{what:"Unemployment tax refund",proof:"Paid twice in 2024",amt:"$375.00",kind:"refund",to:"money"}]}]},c={letter:"CCLetterDark.dc.html",road:"CCWriteOffsDark.dc.html",writeOffs:"CCWriteOffsDark.dc.html"},s=i.years.find(o=>o.id===this.state.year),m=i.years.find(o=>o.id===i.now)||{id:i.now,label:i.now,line:"Nothing found yet this year",total:"$0.00"},h=i.years.filter(o=>o.id!==i.now);return{live:n,all:i.all,since:i.since?"Since you joined in "+i.since+" \xB7 ":"",now:m,hasPast:h.length>0,isList:!s,isDetail:!!s,openNow:()=>this.setState({year:i.now}),past:h.map(o=>Object.assign({},o,{open:()=>this.setState({year:o.id})})),cur:s?Object.assign({},s,{hasNote:!!s.note,items:s.items.map(o=>{let p=o.id?"CCTransactionDark.dc.html?t="+o.id:c[o.to];return Object.assign({},o,{href:p,link:!!p,plain:!p})})}):{heading:"",total:"",saved:"",refunds:"",note:"",hasNote:!1,items:[]},back:()=>this.setState({year:null,share:!1}),shareOpen:!!this.state.share,openShare:()=>this.setState({share:!0}),closeShare:()=>this.setState({share:!1}),shareFile:s?"Estimated Tax Savings "+s.id+".pdf":"",shareApps:[{label:"Messages",glyph:"\u2709",bg:"#34C759"},{label:"Mail",glyph:"@",bg:"#1E88E5"},{label:"Notes",glyph:"\u270E",bg:"#F4B400"},{label:"More",glyph:"\u2026",bg:"var(--faint)"}],shareActions:["Copy","Save to Files","Print"]}}},b=l.dark+l.frame+l.clients+l.childcare+l.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,v=t=>e(r.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`

  `,t.isList?e(r.Fragment,null,`
    `,e("header",{style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 14px"}},`
      `,e("a",{href:"CCTaxDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--green)",textDecoration:"none"}},`
        `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Tax Center"),`
      `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"16px",border:"1px solid var(--line)",borderRadius:"var(--r)",background:"var(--panel)"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--green)"}},"Estimated Tax Savings"),`
      `,e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},a(t.all)),`
      `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(t.since),"your tax preparer makes the final call"))),`
    `,e("main",{style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
      `,e("h2",{style:{margin:"4px 0 0",display:"flex",justifyContent:"space-between",alignItems:"baseline",fontSize:"15px",fontWeight:"600"}},"So Far This Year",e("span",{style:{fontSize:"13px",fontWeight:"500",color:"var(--muted)"}},"Updated monthly")),`
      `,e("button",{type:"button",onClick:t.openNow,style:{width:"100%",display:"flex",alignItems:"center",gap:"12px",padding:"16px",borderRadius:"var(--r)",border:"0",background:"#16191E",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},`
        `,e("span",{style:{flex:"1",display:"grid",gap:"3px"}},`
          `,e("span",{style:{fontSize:"18px",fontWeight:"600"}},a(t.now?.label)),`
          `,e("span",{style:{fontSize:"13px",color:"var(--green)"}},a(t.now?.line)),`
        `),`
        `,e("span",{style:{flex:"none",fontSize:"18px",fontWeight:"600"}},a(t.now?.total)),`
        `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"var(--green)",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})),`
      `),`

      `,t.hasPast?e(r.Fragment,null,e("h2",{style:{margin:"4px 0 0",fontSize:"15px",fontWeight:"600"}},"Past Years"),`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"0 16px"}},`
        `,d(t.past,(n,i)=>e(r.Fragment,{key:i},`
          `,e("button",{type:"button",onClick:n?.open,style:{width:"100%",display:"flex",alignItems:"center",gap:"12px",minHeight:"72px",padding:"12px 0",border:"0",borderBottom:"1px solid var(--line2)",background:"transparent",fontFamily:"inherit",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"17px",fontWeight:"600"}},a(n?.label)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(n?.line))),`
            `,e("span",{style:{flex:"none",fontSize:"16px",fontWeight:"600"}},a(n?.total)),`
            `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"var(--muted)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})),`
          `),`
        `)),`
      `)):null,`
      `,e("p",{style:{margin:"0",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"This is extra money your bookkeeper found for you, beyond your regular write-offs. Tax saved is how much less tax you paid because of each find. Refunds and penalties removed are money you got back or never had to pay."),`
    `),`
  `):null,`

  `,t.isDetail?e(r.Fragment,null,`
    `,e("header",{style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 14px"}},`
      `,e("span",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},`
        `,e("button",{type:"button",onClick:t.back,style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",padding:"0",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",color:"var(--green)",cursor:"pointer"}},`
          `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Money Found"),`
        `,e("button",{type:"button",onClick:t.openShare,"aria-label":"Share or save",style:{display:"inline-flex",alignItems:"center",gap:"6px",minHeight:"40px",padding:"0 12px",border:"0",borderRadius:"999px",background:"var(--line2)",color:"var(--green)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},`
          `,e("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M12 15V3M7 8l5-5 5 5"}),e("path",{d:"M5 12v8h14v-8"})),"Share"),`
      `),`
      `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"16px",border:"1px solid var(--line)",borderRadius:"var(--r)",background:"var(--panel)"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--green)"}},a(t.cur?.heading)),`
      `,e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},a(t.cur?.total)))),`
    `,e("main",{style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"14px 16px",display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"12px"}},`
        `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"Tax saved"),e("span",{style:{fontSize:"20px",fontWeight:"600"}},a(t.cur?.saved))),`
        `,e("span",{style:{display:"grid",gap:"2px"}},e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"Refunds & penalties"),e("span",{style:{fontSize:"20px",fontWeight:"600"}},a(t.cur?.refunds))),`
      `),`
      `,t.cur?.hasNote?e(r.Fragment,null,`
        `,e("p",{style:{margin:"0",padding:"12px 14px",borderRadius:"12px",background:"var(--line2)",fontSize:"14px",lineHeight:"1.45",color:"var(--muted)"}},a(t.cur?.note)),`
      `):null,`
      `,e("h2",{style:{margin:"4px 4px 0",fontSize:"15px",fontWeight:"600"}},"Where It Came From"),`
      `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"0 16px"}},`
        `,d(t.cur?.items,(n,i)=>e(r.Fragment,{key:i},`
          `,n?.link?e(r.Fragment,null,e("a",{href:n?.href,style:{display:"flex",alignItems:"center",gap:"10px",padding:"12px 0",borderBottom:"1px solid var(--line2)",color:"var(--ink)",textDecoration:"none"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(n?.what)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(n?.proof))),`
            `,e("span",{style:{flex:"none",display:"grid",gap:"2px",textAlign:"right"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(n?.amt)),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},a(n?.kind))),`
            `,e("svg",{"aria-hidden":"true",style:{flex:"none"},width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"var(--faint)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M9 6l6 6-6 6"})),`
          `)):null,n?.plain?e(r.Fragment,null,e("div",{style:{display:"flex",alignItems:"center",gap:"10px",padding:"12px 0",borderBottom:"1px solid var(--line2)",color:"var(--ink)"}},`
            `,e("span",{style:{flex:"1",display:"grid",gap:"2px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(n?.what)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},a(n?.proof))),`
            `,e("span",{style:{flex:"none",display:"grid",gap:"2px",textAlign:"right"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(n?.amt)),e("span",{style:{fontSize:"12px",color:"var(--muted)"}},a(n?.kind))),`
            `)):null,`
        `)),`
      `),`
      `,e("p",{style:{margin:"0",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"Tap any one to see the proof behind it. Your tax returns are in Documents."),`
    `),`

    `,t.shareOpen?e(r.Fragment,null,`
      `,e("div",{style:{position:"absolute",inset:"0",background:"rgba(21,23,28,0.45)",display:"flex",alignItems:"flex-end"}},`
        `,e("div",{style:{width:"100%",background:"#0D0F12",borderRadius:"14px 14px 0 0",padding:"14px 0 24px",boxSizing:"border-box",display:"grid",gap:"14px",fontFamily:"-apple-system, Inter, system-ui, sans-serif"}},`
          `,e("div",{style:{display:"flex",alignItems:"center",gap:"12px",padding:"0 16px"}},`
            `,e("span",{"aria-hidden":"true",style:{flex:"none",width:"40px",height:"48px",borderRadius:"6px",background:"var(--panel)",border:"1px solid var(--line3)",display:"grid",placeItems:"end center",paddingBottom:"6px",boxSizing:"border-box",fontSize:"9px",fontWeight:"800",color:"#E8766B"}},"PDF"),`
            `,e("span",{style:{flex:"1",display:"grid",gap:"1px"}},e("span",{style:{fontSize:"15px",fontWeight:"600"}},a(t.shareFile)),e("span",{style:{fontSize:"13px",color:"var(--muted)"}},"PDF document \xB7 84 KB")),`
            `,e("button",{type:"button",onClick:t.closeShare,"aria-label":"Close",style:{flex:"none",width:"30px",height:"30px",border:"0",borderRadius:"15px",background:"var(--line)",color:"var(--muted)",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"\xD7"),`
          `),`
          `,e("div",{style:{display:"flex",justifyContent:"space-around",padding:"4px 8px",borderTop:"1px solid var(--line3)",borderBottom:"1px solid var(--line3)",paddingTop:"14px",paddingBottom:"12px"}},`
            `,d(t.shareApps,(n,i)=>e(r.Fragment,{key:i},`
              `,e("button",{type:"button",onClick:t.closeShare,style:{display:"grid",justifyItems:"center",gap:"6px",border:"0",background:"transparent",fontFamily:"inherit",fontSize:"12px",color:"var(--ink)",cursor:"pointer"}},`
                `,e("span",{"aria-hidden":"true",style:{width:"56px",height:"56px",borderRadius:"14px",background:""+x(n?.bg),display:"grid",placeItems:"center",color:"#FFFFFF",fontSize:"22px",fontWeight:"600"}},a(n?.glyph)),a(n?.label)),`
            `)),`
          `),`
          `,e("div",{style:{margin:"0 16px",borderRadius:"12px",background:"var(--panel)",overflow:"hidden"}},`
            `,d(t.shareActions,(n,i)=>e(r.Fragment,{key:i},`
              `,e("button",{type:"button",onClick:t.closeShare,style:{width:"100%",minHeight:"48px",display:"flex",alignItems:"center",padding:"0 16px",border:"0",borderBottom:"1px solid var(--line2)",background:"var(--panel)",fontFamily:"inherit",fontSize:"16px",color:"var(--ink)",textAlign:"left",cursor:"pointer"}},a(n)),`
            `)),`
          `),`
          `,e("span",{style:{padding:"0 20px",fontSize:"12px",color:"var(--muted)",textAlign:"center"}},"This is your phone's own share menu, so they can send or save it anywhere."),`
        `),`
      `),`
    `):null,`
  `):null)),B=y({name:"CCTaxYearsDark",Component:g,view:v,styles:b,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{B as default};
