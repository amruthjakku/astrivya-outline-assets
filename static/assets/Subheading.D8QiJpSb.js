import"./rolldown-runtime.9C0vUP4u.js";import{l as e,r as t}from"./vendor-styled.BwgTP6aH.js";import{s as n}from"./styles.cFejLbLY.js";import{T as r}from"./vendor-react.Dqadvo43.js";e();var i=r(),a=t.h3`
  border-bottom: 1px solid ${n(`divider`)};
  margin: 12px 0;
  line-height: 1;
`,o=t.div`
  display: inline-block;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.5;
  color: ${n(`textSecondary`)};
  padding-top: 6px;
  padding-bottom: 6px;
`,s=t.div`
  position: ${e=>e.sticky?`sticky`:`relative`};
  ${e=>e.sticky?`top: 54px;`:``}
  margin: 0 -8px;
  padding: 0 8px;
  background: ${n(`background`)};
  z-index: 1;
`,c=({children:e,sticky:t,...n})=>(0,i.jsx)(s,{sticky:t,children:(0,i.jsx)(a,{...n,children:(0,i.jsx)(o,{children:e})})});export{c as t};