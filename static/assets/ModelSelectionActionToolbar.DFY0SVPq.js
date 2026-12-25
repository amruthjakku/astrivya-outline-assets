import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{a as n,l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{b as a,c as o,s,x as c}from"./Button.CzFKK27X.js";import{n as l}from"./ModelSelectionContext.De0CPMt6.js";import{t as u}from"./lib.D-LW0i8N.js";import{t as d}from"./useTranslation.BGtxQGIs.js";import{t as f}from"./depths.BSzLF5GV.js";import{s as p,t as m}from"./styles.cFejLbLY.js";import{t as h}from"./Flex.Bv3wkDiz.js";import{t as g}from"./NudeButton.BHRqp1aY.js";import{t as _}from"./Portal.lxDw_UK-.js";import{t as v}from"./Text.Dss-IlXm.js";import{t as y}from"./Tooltip.Cokrmf9l.js";import{T as b}from"./vendor-react.Dqadvo43.js";import{t as x}from"./useStores.DXwAR4yJ.js";var S=u(),C=e(r()),w=b();function T({selection:e,actions:t}){let{t:n}=d(),[r,i]=C.useState(!1),[a,o]=C.useState(!1),s=C.useRef({size:e.size,actions:[]});e.isActive&&(s.current={size:e.size,actions:t.filter(e=>e.visible)});let{size:c,actions:l}=s.current,u=async e=>{i(!0);let t=setTimeout(()=>o(!0),1e3);try{await e.perform()}finally{clearTimeout(t),o(!1),i(!1)}};return(0,w.jsx)(_,{children:(0,w.jsx)(E,{$active:e.isActive,"aria-hidden":!e.isActive,children:(0,w.jsxs)(D,{align:`center`,gap:4,children:[(0,w.jsx)(O,{type:`secondary`,size:`small`,children:a?n(`Working…`):n(`{{ count }} selected`,{count:c})}),l.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(k,{}),l.map(e=>(0,w.jsx)(y,{content:e.label,children:(0,w.jsx)(A,{"aria-label":e.label,disabled:r,onClick:()=>u(e),children:e.icon})},e.key))]}),(0,w.jsx)(k,{}),(0,w.jsx)(y,{content:n(`Clear selection`),children:(0,w.jsx)(A,{"aria-label":n(`Clear selection`),disabled:r,onClick:e.clear,children:(0,w.jsx)(S.CloseIcon,{})})})]})})})}var E=i.div`
  position: fixed;
  bottom: 24px;
  left: 50%;
  z-index: ${f.editorToolbar};
  transform: translate(-50%, 16px) scale(0.96);
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275),
    transform 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275);

  ${({$active:e})=>e&&n`
      transform: translate(-50%, 0) scale(1);
      opacity: 1;
      pointer-events: auto;
    `}

  @media print {
    display: none;
  }
`,D=i(h)`
  background-color: ${p(`menuBackground`)};
  box-shadow: ${p(`menuShadow`)};
  ${m(8)}
  height: 40px;
  padding: 0 8px;
`,O=i(v)`
  margin: 0 4px;
  white-space: nowrap;
  font-weight: 500;
`,k=i.div`
  width: 1px;
  height: 20px;
  background: ${p(`divider`)};
  flex-shrink: 0;
`,A=i(g)`
  width: 28px;
  height: 28px;
  color: ${p(`textSecondary`)};

  &:last-child {
    color: ${p(`textTertiary`)};
  }

  &:hover:enabled,
  &[aria-expanded="true"] {
    background: ${p(`sidebarControlHoverBackground`)};
    color: ${p(`text`)};
  }

  &:disabled {
    opacity: 0.5;
  }
`,j=t(T);function M({models:e,actions:t}){let n=l();return n?(0,w.jsx)(o,{value:{activeModels:e,isButton:!0},children:(0,w.jsx)(N,{selection:n,actions:t})}):null}var N=t(function({selection:e,actions:t}){let{dialogs:n}=x(),r=C.useContext(s);if(!r)return null;let i=t.map(t=>({key:t.id,label:c(t.name,r),icon:c(t.icon,r),dangerous:t.dangerous,visible:!t.visible||c(t.visible,r),perform:async()=>{let i=n.modalStack.size;await a(t,r),await new Promise(e=>{setTimeout(e,0)}),n.modalStack.size<=i&&e.clear()}}));return(0,w.jsx)(j,{selection:e,actions:i})});export{M as t};