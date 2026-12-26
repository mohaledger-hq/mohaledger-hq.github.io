import{a as e,b as t,i as n,j as i,k as r,l as s}from"./VESAOT6J.js";import"./UUPYQBEP.js";var k=r("LoginWebDark"),a=class extends i{constructor(l){super(l),this.state={ok:!1}}renderVals(){return{isIdle:!this.state.ok,isOk:this.state.ok,signIn:()=>this.setState({ok:!0})}}},p=e.dark+e.frame+e.clients+e.trucking+e.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}


.w-chat .w-main{flex:1 1 auto!important;overflow-y:auto!important;padding:18px 24px!important;background:#0D0F12}
`,d=o=>n(t.Fragment,null,n("div",{className:"w-root",style:{position:"relative",background:"var(--panel)",fontFamily:"var(--font)",color:"var(--ink)"}},`
  `,n("div",{className:"w-login",style:{flex:"none",display:"flex",justifyContent:"flex-end",padding:"12px 16px"}},`
    `,n("span",{style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"14px",fontWeight:"600",color:"var(--ink2)"}},"English \xB7 Soomaali \xB7 Espa\xF1ol"),`
  `),`

  `,n("main",{className:"w-main w-narrow w-login",style:{flex:"1",display:"flex",flexDirection:"column",justifyContent:"center",gap:"18px",padding:"0 28px 40px"}},`
    `,n("span",{"aria-hidden":"true",style:{width:"64px",height:"64px",borderRadius:"16px",background:"var(--brand)",color:"var(--onBrand)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",fontWeight:"600"}},"YF"),`
    `,n("div",{style:{display:"grid",gap:"6px"}},`
      `,n("h1",{style:{margin:"0",fontSize:"28px",fontWeight:"600",letterSpacing:"-0.01em"}},"[Your Firm]"),`
      `,n("span",{style:{fontSize:"16px",color:"var(--ink2)"}},"Your business money, in one calm place."),`
    `),`

    `,o.isIdle?n(t.Fragment,null,`
      `,n("button",{type:"button",onClick:o.signIn,style:{minHeight:"56px",display:"flex",alignItems:"center",justifyContent:"center",gap:"10px",border:"0",borderRadius:"16px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"17px",fontWeight:"600",cursor:"pointer"}},`
        `,n("svg",{"aria-hidden":"true",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},n("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9.5v1M15 9.5v1M12 9v4h-1M9.5 15.5a3.5 3.5 0 0 0 5 0"})),`
        Sign in with a Passkey`),`
      `,n("span",{style:{fontSize:"14px",lineHeight:"1.45",color:"var(--muted)",textAlign:"center"}},"Or use your fingerprint or computer PIN. It's the same way you unlock your computer. No password to remember."),`
    `):null,`

    `,o.isOk?n(t.Fragment,null,`
      `,n("div",{style:{display:"grid",gap:"12px",padding:"16px",borderRadius:"16px",background:"var(--brandSoft)"}},`
        `,n("span",{style:{fontSize:"16px",fontWeight:"600",color:"var(--glowSub)"}},"You're signed in"),`
        `,n("a",{href:"OwnerWebDark.dc.html",style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontSize:"16px",fontWeight:"600",textDecoration:"none"}},"Go to Dashboard"),`
      `),`
    `):null,`
  `),`

  `,n("footer",{className:"w-login",style:{flex:"none",display:"grid",gap:"8px",padding:"18px 28px 28px",borderTop:"1px solid var(--line2)"}},`
    `,n("span",{style:{fontSize:"14px",fontWeight:"600"}},"New phone or locked out?"),`
    `,n("span",{style:{fontSize:"13px",lineHeight:"1.5",color:"var(--muted)"}},"Call your bookkeeper. They confirm it's really you, in person or on a video call with your ID, before you can sign in on a new phone."),`
  `))),w=s({name:"LoginWebDark",Component:a,view:d,styles:p,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{w as default};
