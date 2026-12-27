import{a as t,b as i,c as l,d as r,g as d,i as e,j as h,k as p,l as c}from"./UXQFB7QN.js";import"./NBAL4U7O.js";var w=p("ProfitMileDark"),s=class extends h{renderVals(){let n=this.props.live,a=n||{range:"Dec 1\u201323",per:"34\xA2 a mile",line:"You earned $1.88 a mile and spent $1.54, so 34\xA2 of every mile is profit.",trucks:[{name:"Truck 1 \xB7 Yusuf A.",profit:"68\xA2",miles:"11,100 miles",hasNote:!1,note:""},{name:"Truck 2 \xB7 Abdi M.",profit:"2\xA2",miles:"11,700 miles",hasNote:!0,note:"Lower this month because of one $4,850 repair"},{name:"Truck 3 \xB7 Hamza O.",profit:"33\xA2",miles:"10,400 miles",hasNote:!1,note:""}]};return{live:n,range:a.range,per:a.per,line:a.line,trucks:a.trucks}}},u=t.dark+t.frame+t.clients+t.trucking+t.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,g=o=>e(i.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`
  `,e("header",{style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 14px"}},`
    `,e("a",{href:"HomeDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},`
      `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Dashboard"),`
    `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"16px",border:"1px solid var(--brandLine)",borderRadius:"var(--r)",background:"var(--glow)"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--glowSub)"}},"Profit per Mile \xB7 ",r(o.range)),`
    `,e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},r(o.per)),`
    `,e("span",{style:{fontSize:"14px",color:"var(--glowSub)"}},r(o.line)))),`

  `,e("main",{style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
    `,e("h2",{style:{margin:"6px 4px 0",fontSize:"17px",fontWeight:"600"}},"Each Truck"),`
    `,e("section",{"aria-label":"Each truck",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"0 16px"}},`
      `,d(o.trucks,(n,a)=>e(i.Fragment,{key:a},`
        `,e("div",{style:{display:"grid",gap:"3px",padding:"14px 0",borderBottom:"1px solid var(--line2)"}},`
          `,e("span",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"10px"}},e("span",{style:{fontSize:"16px",fontWeight:"600"}},r(n?.name)),e("span",{style:{fontSize:"20px",fontWeight:"600",color:""+l(n?.color)}},r(n?.profit))),`
          `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},r(n?.miles)),`
          `,n?.hasNote?e(i.Fragment,null,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--amber)"}},r(n?.note))):null,`
        `),`
      `)),`
      
    `),`

    `,e("p",{style:{margin:"0",padding:"0 4px",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"Each truck counts its own loads and costs, plus its share of the bills every truck shares, like insurance and phones."),`
  `),`
  `,e("nav",{className:"tabs","aria-label":"Main"},`
    `,e("a",{href:"HomeDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),"Dashboard",e("nav-count",{"data-k":"t","data-c":"T"})),`
    `,e("a",{href:"MessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),"Messages",e("nav-count",{"data-k":"m","data-c":"T"})),`
    `,e("a",{href:"TrucksDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M2.5 6.5h11v10h-11z"}),e("path",{d:"M13.5 9.5h4l3 3.5v3.5h-7"}),e("circle",{cx:"6.5",cy:"17.5",r:"1.8"}),e("circle",{cx:"17",cy:"17.5",r:"1.8"})),"Trucks"),`
    `,e("a",{href:"PayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),"Payroll"),`
    `,e("a",{href:"MoreDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16M4 12h16M4 17h16"})),"More"),`
  `))),M=c({name:"ProfitMileDark",Component:s,view:g,styles:u,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{M as default};
