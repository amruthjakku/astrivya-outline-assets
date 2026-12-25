import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{i as t,o as n}from"./vendor-framer-motion.ELwZ54ba.js";import{a as r,g as i}from"./vendor-es-toolkit.Cx1pY10s.js";import{t as a}from"./query-string.Cb4Q1Mj4.js";import{a as o,l as s,o as c,r as l}from"./vendor-styled.BwgTP6aH.js";import{o as u,t as d}from"./breakpoint.B4tC4E7T.js";import"./constants.DcFoqcYx.js";import{o as f,s as p}from"./styles.cFejLbLY.js";import{t as m}from"./NavLink.CBCBQ5iB.js";import{T as h}from"./vendor-react.Dqadvo43.js";import{t as g}from"./useStuckAttribute.BRlu_QX8.js";import{t as _}from"./useWindowSize.DeRAU7V9.js";var v=e(s()),y=h(),b=o`
  position: relative;
  display: inline-flex;
  align-items: center;
  font-weight: 500;
  font-size: 14px;
  cursor: var(--pointer);
  user-select: none;
  padding: 12px 0;
  min-height: ${44}px;

  ${d(`tablet`)`
    padding: 6px 0;
    min-height: 0;
  `};
`,x=l(m)`
  ${b}
  color: ${p(`textTertiary`)};

  &: ${f} {
    color: ${p(`textSecondary`)};
  }
`,S=l.button`
  ${b}
  color: ${({$active:e})=>p(e?`textSecondary`:`textTertiary`)};
  background: none;
  border: none;

  &: ${f} {
    color: ${p(`textSecondary`)};
  }
`,C=l(t.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  width: 100%;
  border-radius: 3px;
  background: ${p(`textSecondary`)};
`,w={type:`spring`,stiffness:500,damping:30},T=(e,t)=>t.replace(/translate3d\(([^,]+),\s*[^,]+,\s*([^)]+)\)/,`translate3d($1, 0px, $2)`);function E(e){let{children:t,exact:n,exactQueryString:r}=e,o={color:c().textSecondary};if(`active`in e&&!(`to`in e)){let{ref:n,active:r,exact:i,exactQueryString:a,...o}=e;return(0,y.jsxs)(S,{...o,ref:n,type:`button`,$active:r,children:[t,r&&(0,y.jsx)(C,{layoutId:`underline`,initial:!1,transition:w,transformTemplate:T})]})}let{to:s,ref:l,...u}=e;return(0,y.jsx)(x,{...u,to:s,exact:n||r,activeStyle:o,children:(e,n)=>(0,y.jsxs)(y.Fragment,{children:[t,e&&(!r||i(a.parse(n.search??``),a.parse(s.search)))&&(0,y.jsx)(C,{layoutId:`underline`,initial:!1,transition:w,transformTemplate:T})]})})}var D=l.nav`
  border-bottom: 1px solid ${p(`divider`)};
  margin: 12px 0;
  overflow-y: auto;
  white-space: nowrap;

  -ms-overflow-style: none;
  scrollbar-width: none;

  & > * + * {
    margin-inline-start: 24px;
  }

  &::-webkit-scrollbar {
    display: none;
  }

  &:after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 50px;
    height: 100%;
    pointer-events: none;
    background: ${e=>e.$shadowVisible?`linear-gradient(
      90deg,
      ${u(1,e.theme.background)} 0%,
      ${e.theme.background} 100%
    )`:`transparent`};
  }
`,O=54,k=l.div`
  position: sticky;
  top: ${O}px;
  margin: 0 -8px;
  padding: 0 8px;
  background: ${p(`background`)};
  z-index: 1;
`;l.span`
  border-left: 1px solid ${p(`divider`)};
  position: relative;
  top: 2px;
  margin-top: 6px;
`;var A=({children:e})=>{let t=v.useMemo(()=>r(`tabs-`),[]);return(0,y.jsx)(n,{id:t,children:e})},j=({children:e})=>{let t=v.useRef(null),n=v.useRef(null),[r,i]=v.useState(!1),{width:a}=_(),o=v.useCallback(()=>{let e=t.current;if(!e)return;let n=e.scrollLeft,a=e.scrollWidth-e.clientWidth-n!==0;a!==r&&i(a)},[r]);return v.useEffect(()=>{o()},[a,o]),g(n,O),(0,y.jsx)(A,{children:(0,y.jsx)(k,{ref:n,children:(0,y.jsx)(D,{ref:t,onScroll:o,$shadowVisible:r,children:e})})})};export{A as n,E as r,j as t};