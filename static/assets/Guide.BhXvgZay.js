import"./rolldown-runtime.9C0vUP4u.js";import{l as e,r as t}from"./vendor-styled.BwgTP6aH.js";import{s as n}from"./styles.cFejLbLY.js";import{t as r}from"./depths.BSzLF5GV.js";import{t as i}from"./Scrollable.UC9DGBVB.js";import{c as a,l as o,o as s,s as c}from"./animations.DPKHaCx7.js";import{a as l,o as u,r as d,s as f,t as p}from"./dist.Bw84GEsE.js";import{T as m}from"./vendor-react.Dqadvo43.js";e();var h=m(),g=({children:e,isOpen:t,title:n=`Untitled`,onRequestClose:r,...i})=>(0,h.jsx)(p,{open:t,onOpenChange:e=>!e&&r(),children:(0,h.jsx)(u,{children:(0,h.jsx)(v,{children:(0,h.jsx)(y,{onEscapeKeyDown:r,onPointerDownOutside:r,"aria-describedby":void 0,...i,children:(0,h.jsxs)(b,{children:[n&&(0,h.jsx)(_,{children:n}),e]})})})})}),_=t(f)`
  font-size: 18px;
  margin-top: 0;
  margin-bottom: 1em;
`,v=t(l)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${n(`backdrop`)} !important;
  z-index: ${r.overlay};

  &[data-state="open"] {
    animation: ${s} 200ms ease;
  }

  &[data-state="closed"] {
    animation: ${a} 200ms ease;
  }
`,y=t(d)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  margin: 12px;
  display: flex;
  z-index: ${r.modal};
  justify-content: center;
  align-items: flex-start;
  width: 350px;
  background: ${n(`background`)};
  border-radius: 8px;
  outline: none;

  &[data-state="open"] {
    animation: ${c} 200ms ease;
  }

  &[data-state="closed"] {
    animation: ${o} 200ms ease;
  }
`,b=t(i)`
  width: 100%;
  padding: 16px;
`;export{g as default};