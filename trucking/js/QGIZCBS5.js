import{a as c,b as o,c as u,d as l,g,i as e,j as b,k,l as f}from"./UXQFB7QN.js";import"./NBAL4U7O.js";var L=k("RateCon"),y=class extends b{constructor(n){super(n);let r=n.live;this.state={step:r?r.start:n.startStep||"camera",type:r?r.type:n.startType||"ratecon",truck:r?r.truck:"Truck 2"}}renderVals(){let n=this.props.live,r=n||{trucks:[{label:"Truck 1"},{label:"Truck 2"},{label:"Truck 3"}],truck:"",rcRows:[{k:"Broker",v:"Lakeshore Logistics",edit:"broker"},{k:"Load number",v:"48262",edit:"number"},{k:"Pickup",v:"Fargo, ND \xB7 Dec 28, 8:00 AM",edit:""},{k:"Delivery",v:"Chicago, IL \xB7 Dec 29, 2:00 PM",edit:""},{k:"Rate",v:"$3,150.00",edit:"rate"},{k:"They pay",v:"30 days after the invoice",edit:""}],bolRows:[{k:"Load number",v:"77131",edit:"number"},{k:"Broker",v:"Prairie Freight Brokers",edit:""},{k:"Delivered",v:"Dec 22 \xB7 Des Moines, IA",edit:""},{k:"Signed by the receiver",v:"Check the photo",edit:""},{k:"Matches",v:"Rate confirmation from Dec 19 \xB7 $2,940.00",edit:""}],rcDone:{title:"Load #48262 is booked",text:"Once it\u2019s delivered, $3,150.00 shows under Still owed to you. When Lakeshore Logistics pays, your bookkeeper matches the payment to this load.",next:"At delivery, snap the signed BOL here."},bolDone:{title:"Proof of delivery saved",text:"Load #77131 can be invoiced now. Prairie Freight Brokers\u2019 payment will be due Jan 22.",next:"When the money arrives, it\u2019s matched and marked paid. If it\u2019s late, you\u2019ll see it."}},a=this.state,p=a.type==="ratecon",s=i=>this.setState(i),h=a.typed||{},d=!!n&&n.saved,m=n?n.rows(a):p?r.rcRows:r.bolRows,x=n?a.done||{}:p?r.rcDone:r.bolDone;return{isCamera:a.step==="camera",isReview:a.step==="review",isSaved:a.step==="saved",askTruck:p&&!d&&r.trucks.length>0,canSave:!d,canOpen:d&&!!n.openSaved,openSaved:()=>n.openSaved(),back:n?n.back:"Staff.dc.html",drawn:!n,isLive:!!n,hasPhoto:!!a.photo,photo:a.photo,paperName:a.paperName||"",retakeLabel:d?"Back":"Retake",reviewTitle:d?p?"Rate confirmation":"Signed BOL":a.reading?"Reading\u2026":"Check the Details",snap:()=>n?n.snap(a,s):s({step:"review"}),pick:()=>n?n.pick(a,s):s({step:"review"}),retake:()=>{if(d)return history.back();n&&n.again(),s({step:"camera",photo:null,paperName:"",typed:{}})},save:()=>n?n.save(a,s):s({step:"saved"}),types:[{id:"ratecon",label:"Rate confirmation"},{id:"bol",label:"Signed BOL"}].map(i=>({...i,pressed:a.type===i.id?"true":"false",bg:a.type===i.id?"var(--panel)":"transparent",fg:a.type===i.id?"var(--ink)":"#C9CDD6",pick:()=>this.setState({type:i.id})})),hint:p?"Snap it when the load is booked. The PDF from the broker\u2019s email works too.":"Snap it at delivery, after the receiver signs. The broker won\u2019t pay without it.",readTitle:p?"From the rate confirmation":"From the signed BOL",fields:m.map(i=>({k:i.k,v:i.edit&&h[i.edit]!==void 0?h[i.edit]:i.v,edit:!!i.edit,plain:!i.edit,type:v=>s({typed:Object.assign({},h,{[i.edit]:v.target.value})})})),trucks:r.trucks.map(({label:i})=>({label:i,pressed:a.truck===i?"true":"false",bg:a.truck===i?"var(--ink)":"var(--panel)",fg:a.truck===i?"var(--onBrand)":"var(--ink)",border:a.truck===i?"var(--ink)":"var(--line3)",pick:()=>this.setState({truck:i})})),doneTitle:x.title,doneText:x.text,doneNext:x.next}}},w=c.light+c.frame+c.clients+c.trucking+c.one+`

body{margin:0}
a{color:var(--brand)}a:hover{color:var(--brand2)}
`,S=t=>e(o.Fragment,null,e("div",{style:{width:"100%",height:"100dvh",position:"relative",display:"flex",flexDirection:"column",background:"var(--bg)",fontFamily:"var(--font)",color:"var(--ink)",overflow:"hidden",fontVariantNumeric:"tabular-nums"}},`

  `,t.isCamera?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column",background:"#111318",color:"var(--onBrand)"}},`
      `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
        `,e("a",{href:t.back,style:{minHeight:"44px",display:"flex",alignItems:"center",fontSize:"15px",fontWeight:"600",color:"var(--onBrand)",textDecoration:"none"}},"Close"),`
        `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},"Snap a Load Paper"),`
        `,e("span",{style:{width:"44px"}}),`
      `),`
      `,e("div",{role:"group","aria-label":"What are you snapping?",style:{flex:"none",margin:"4px 16px 0",display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"4px",padding:"4px",borderRadius:"12px",background:"#2A2D35"}},`
        `,g(t.types,(n,r)=>e(o.Fragment,{key:r},`
          `,e("button",{type:"button",onClick:n?.pick,"aria-pressed":n?.pressed,style:{minHeight:"44px",border:"0",borderRadius:"9px",background:""+u(n?.bg),color:""+u(n?.fg),fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},l(n?.label)),`
        `)),`
      `),`
      `,e("div",{style:{flex:"1",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"}},`
        `,t.drawn?e(o.Fragment,null,e("div",{"aria-hidden":"true",style:{width:"230px",height:"330px",borderRadius:"6px",background:"#F7F7F4",border:"3px solid #7FB0EA",display:"grid",gap:"10px",alignContent:"start",padding:"22px 18px",boxSizing:"border-box"}},`
          `,e("span",{style:{display:"block",height:"10px",width:"60%",borderRadius:"3px",background:"#9E9686"}}),`
          `,e("span",{style:{display:"block",height:"6px",width:"85%",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"6px",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"6px",width:"70%",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"28px",marginTop:"8px",borderRadius:"3px",border:"2px solid #CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"6px",width:"50%",borderRadius:"3px",background:"#CFC8BB"}}),`
          `,e("span",{style:{display:"block",height:"10px",width:"40%",marginTop:"14px",borderRadius:"3px",background:"#9E9686"}}),`
        `),`
        `):null,`
        `,t.isLive?e(o.Fragment,null,e("div",{style:{position:"relative",width:"min(100%, 320px)",height:"100%",maxHeight:"440px",borderRadius:"6px",border:"3px solid #7FB0EA",overflow:"hidden",boxSizing:"border-box",background:"#1B1E25"}},e("app-camera",{manual:"yes",style:{position:"absolute",inset:"0"}}))):null,`
      `),`
      `,e("p",{style:{margin:"0",padding:"0 28px",textAlign:"center",fontSize:"14px",lineHeight:"1.45",color:"#C9CDD6"}},l(t.hint)),`
      `,e("div",{style:{flex:"none",display:"grid",justifyItems:"center",gap:"12px",padding:"20px 0 28px"}},`
        `,e("button",{type:"button",onClick:t.snap,"aria-label":"Take photo",style:{width:"76px",height:"76px",borderRadius:"38px",border:"5px solid var(--panel)",background:"#7FB0EA",cursor:"pointer"}}),`
        `,e("button",{type:"button",onClick:t.pick,style:{minHeight:"44px",padding:"0 16px",border:"0",background:"transparent",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"14px",fontWeight:"600",textDecoration:"underline",cursor:"pointer"}},"Upload the PDF Instead"),`
      `),`
    `),`
  `):null,`

  `,t.isReview?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column"}},`
      `,e("div",{style:{flex:"none",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 16px"}},`
        `,e("button",{type:"button",onClick:t.retake,style:{minHeight:"44px",padding:"0",border:"0",background:"transparent",color:"var(--brand)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},l(t.retakeLabel)),`
        `,e("span",{style:{fontSize:"15px",fontWeight:"600"}},l(t.reviewTitle)),`
        `,e("span",{style:{width:"56px"}}),`
      `),`
      `,e("main",{style:{flex:"1",overflowY:"auto",padding:"4px 16px 24px",display:"grid",gap:"12px",alignContent:"start"}},`
        `,t.hasPhoto?e(o.Fragment,null,e("img",{src:t.photo,alt:"The paper you added",style:{width:"100%",maxHeight:"260px",objectFit:"contain",borderRadius:"12px"}})):null,`
        `,t.paperName?e(o.Fragment,null,e("span",{style:{padding:"0 4px",fontSize:"14px",fontWeight:"600",overflowWrap:"anywhere"}},l(t.paperName))):null,`
        `,t.canOpen?e(o.Fragment,null,e("button",{type:"button",onClick:t.openSaved,style:{minHeight:"48px",border:"1px solid var(--line3)",borderRadius:"14px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"15px",fontWeight:"600",cursor:"pointer"}},"Open the Paper")):null,`
        `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px 4px",display:"grid"}},`
          `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)",paddingBottom:"4px"}},l(t.readTitle)),`
          `,g(t.fields,(n,r)=>e(o.Fragment,{key:r},`
            `,e("div",{style:{display:"flex",justifyContent:"space-between",gap:"16px",padding:"11px 0",borderTop:"1px solid var(--line2)",fontSize:"14px"}},e("span",{style:{color:"var(--muted)"}},l(n?.k)),n?.plain?e(o.Fragment,null,e("span",{style:{textAlign:"right",fontWeight:"600"}},l(n?.v))):null,n?.edit?e(o.Fragment,null,e("input",{"aria-label":n?.k,value:n?.v??"",onChange:n?.type,placeholder:"Type it in",style:{flex:"1",minWidth:"0",padding:"0",border:"0",background:"transparent",color:"var(--ink)",font:"inherit",fontWeight:"600",textAlign:"right"}})):null),`
          `)),`
        `),`
        `,t.askTruck?e(o.Fragment,null,`
          `,e("section",{style:{background:"var(--panel)",border:"1px solid var(--line)",borderRadius:"16px",padding:"14px 16px",display:"grid",gap:"10px"}},`
            `,e("span",{style:{fontSize:"13px",fontWeight:"600",color:"var(--ink2)"}},"Which truck is hauling it?"),`
            `,e("div",{role:"group","aria-label":"Which truck",style:{display:"flex",gap:"8px"}},`
              `,g(t.trucks,(n,r)=>e(o.Fragment,{key:r},`
                `,e("button",{type:"button",onClick:n?.pick,"aria-pressed":n?.pressed,style:{flex:"1",minHeight:"44px",borderRadius:"22px",border:"1px solid "+u(n?.border),background:""+u(n?.bg),color:""+u(n?.fg),fontFamily:"inherit",fontSize:"14px",fontWeight:"600",cursor:"pointer"}},l(n?.label)),`
              `)),`
            `),`
            `,e("span",{style:{fontSize:"12px",color:"var(--muted)"}},"This is how each truck's Revenue and profit per mile stay exact."),`
          `),`
        `):null,`
        `,t.canSave?e(o.Fragment,null,e("button",{type:"button",onClick:t.save,style:{minHeight:"52px",border:"0",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Save")):null,`
      `),`
    `),`
  `):null,`

  `,t.isSaved?e(o.Fragment,null,`
    `,e("div",{style:{flex:"1",display:"flex",flexDirection:"column",justifyContent:"center",gap:"16px",padding:"24px"}},`
      `,e("span",{"aria-hidden":"true",style:{width:"64px",height:"64px",borderRadius:"32px",background:"var(--brandSoft)",color:"var(--brand)",display:"flex",alignItems:"center",justifyContent:"center"}},`
        `,e("svg",{width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"},e("path",{d:"M5 12.5l4.5 4.5L19 7.5"})),`
      `),`
      `,e("h1",{style:{margin:"0",fontSize:"24px",fontWeight:"600"}},l(t.doneTitle)),`
      `,e("p",{style:{margin:"0",fontSize:"16px",lineHeight:"1.5",color:"var(--ink2)"}},l(t.doneText)),`
      `,e("p",{style:{margin:"0",fontSize:"14px",lineHeight:"1.5",color:"var(--muted)"}},l(t.doneNext)),`
      `,e("div",{style:{display:"grid",gap:"10px",paddingTop:"12px"}},`
        `,e("a",{href:t.back,style:{minHeight:"52px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"14px",background:"var(--brand)",color:"var(--onBrand)",fontSize:"16px",fontWeight:"600",textDecoration:"none"}},"Done"),`
        `,e("button",{type:"button",onClick:t.retake,style:{minHeight:"52px",border:"1px solid var(--line3)",borderRadius:"14px",background:"var(--panel)",color:"var(--ink)",fontFamily:"inherit",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},"Snap Another"),`
      `),`
    `),`
  `):null)),z=f({name:"RateCon",Component:y,view:S,styles:w,defaults:{},fonts:["https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"]});export{z as default};
