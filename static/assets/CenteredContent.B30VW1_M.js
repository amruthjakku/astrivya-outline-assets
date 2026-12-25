import"./rolldown-runtime.9C0vUP4u.js";import{l as e,r as t}from"./vendor-styled.BwgTP6aH.js";import{t as n}from"./breakpoint.B4tC4E7T.js";import{t as r}from"./EditorStyleHelper.C6dsF8TS.js";import{T as i}from"./vendor-react.Dqadvo43.js";e();var a=i(),o=t.div`
  position: relative;
  width: 100%;
  max-width: 100vw;
  padding: ${e=>e.withStickyHeader?`4px 16px`:`60px 16px`};

  ${n(`tablet`)`
    padding: ${e=>e.withStickyHeader?`4px 44px 60px`:`60px 44px`};
  `};
`,s=t.div`
  max-width: ${e=>e.$maxWidth??r.documentWidth};
  margin: 0 auto;
`,c=({children:e,maxWidth:t,...n})=>(0,a.jsx)(o,{...n,children:(0,a.jsx)(s,{$maxWidth:t,children:e})});export{c as t};