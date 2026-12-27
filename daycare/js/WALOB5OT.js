import{a as r,b as s,c,d as t,g as p,i as e,j as f,k as g,l as u}from"./34BB24ZZ.js";import"./DR46YQGW.js";var l=g("CCProfitMileDark"),d=class extends f{renderVals(){try{if(!this.__ownerLook&&typeof window<"u"&&window.top===window&&/CCProfitMileDark\.dc\.html$/.test(l.pathname)){this.__ownerLook=1;let n=localStorage.getItem("ownerLook"),h=n==="dark"?!0:n==="light"?!1:n==="device"&&typeof matchMedia<"u"?matchMedia("(prefers-color-scheme: dark)").matches:null;h!==null&&h!==!0&&l.replace("CCProfitMile.dc.html"+l.search)}}catch{}let o=this.props.live,a=o||{range:"Dec 1\u201323",child:{per:"$108 a child",line:"Each child brought in $1,150 and cost $1,042 to care for, so $108 of each child\u2019s month is profit.",rooms:[{name:"Infants \xB7 8 children",profit:"$165",low:!1,line:"Brought in $1,561 \xB7 costs $1,396 a child",note:"",hasNote:!1},{name:"Toddlers \xB7 14 children",profit:"$113",low:!1,line:"Brought in $1,157 \xB7 costs $1,044 a child",note:"",hasNote:!1},{name:"Preschool \xB7 20 children",profit:"$231",low:!1,line:"Brought in $1,148 \xB7 costs $918 a child",note:"",hasNote:!1},{name:"School-Age \xB7 8 children",profit:"\u2212$263",low:!0,line:"Brought in $733 \xB7 costs $995 a child",note:"7 open spots to fill",hasNote:!0}]}};return{live:o,range:a.range,per:a.child.per,line:a.child.line,rooms:a.child.rooms.map(n=>Object.assign({},n,{color:n.low?"var(--amber)":"var(--ink)",kids:n.line}))}}},m=r.dark+r.frame+r.clients+r.childcare+r.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,v=i=>e(s.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`
  `,e("header",{style:{flex:"none",display:"grid",gap:"4px",padding:"10px 16px 14px"}},`
    `,e("a",{href:"CCHomeDark.dc.html",style:{display:"inline-flex",alignItems:"center",gap:"4px",minHeight:"44px",width:"max-content",fontSize:"15px",fontWeight:"600",color:"var(--brand)",textDecoration:"none"}},`
      `,e("svg",{"aria-hidden":"true",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M15 6l-6 6 6 6"})),"Dashboard"),`
    `,e("div",{style:{minWidth:"0",display:"grid",gap:"4px",marginTop:"4px",padding:"16px",border:"1px solid var(--brandLine)",borderRadius:"var(--r)",background:"var(--glow)"}},e("span",{style:{fontSize:"14px",fontWeight:"600",color:"var(--glowSub)"}},"Profit per Enrolled Child \xB7 ",t(i.range)),`
    `,e("span",{style:{fontSize:"32px",fontWeight:"600",letterSpacing:"-0.02em"}},t(i.per)),`
    `,e("span",{style:{fontSize:"14px",color:"var(--glowSub)"}},t(i.line)))),`

  `,e("main",{style:{flex:"1",overflowY:"auto",padding:"0 16px 24px",display:"grid",gap:"14px",alignContent:"start"}},`
    `,e("h2",{style:{margin:"6px 4px 0",fontSize:"17px",fontWeight:"600"}},"Each Room"),`
    `,e("section",{"aria-label":"Each room",style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"var(--r)",padding:"0 16px"}},`
      `,p(i.rooms,(o,a)=>e(s.Fragment,{key:a},`
        `,e("div",{style:{display:"grid",gap:"3px",padding:"14px 0",borderBottom:"1px solid var(--line2)"}},`
          `,e("span",{style:{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:"10px"}},e("span",{style:{fontSize:"16px",fontWeight:"600"}},t(o?.name)),e("span",{style:{fontSize:"20px",fontWeight:"600",color:""+c(o?.color)}},t(o?.profit))),`
          `,e("span",{style:{fontSize:"13px",color:"var(--muted)"}},t(o?.kids)),`
          `,o?.hasNote?e(s.Fragment,null,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--amber)"}},t(o?.note))):null,`
        `),`
      `)),`
      
    `),`

    `,e("p",{style:{margin:"0",padding:"0 4px",fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"Each room counts its own tuition, CCAP and teachers. Costs every room shares, like rent, food and insurance, are spread by child."),`
  `),`
  `,e("nav",{className:"tabs","aria-label":"Main"},`
    `,e("a",{href:"CCHomeDark.dc.html","aria-current":"page"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"})),"Dashboard",e("nav-count",{"data-k":"t","data-c":"C"})),`
    `,e("a",{href:"CCMessagesDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 5.5h16v10.5H9l-5 4z"})),"Messages",e("nav-count",{"data-k":"m","data-c":"C"})),`
    `,e("a",{href:"CCPayrollDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("rect",{x:"3",y:"6",width:"18",height:"12",rx:"2.5"}),e("circle",{cx:"12",cy:"12",r:"2.6"}),e("path",{d:"M6.5 9.5v.01M17.5 14.5v.01"})),"Payroll"),`
    `,e("a",{href:"CCAttendanceDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("circle",{cx:"9",cy:"8",r:"3.400"}),e("path",{d:"M2.800 20c.3-3.700 2.700-5.800 6.200-5.800 1.700 0 3.100.5 4.200 1.400M14.500 17.500l2.300 2.300 4.400-4.800"})),"Attendance"),`
    `,e("a",{href:"CCMoreDark.dc.html"},e("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M4 7h16M4 12h16M4 17h16"})),"More"),`
  `))),M=u({name:"CCProfitMileDark",Component:d,view:v,styles:m,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{M as default};
