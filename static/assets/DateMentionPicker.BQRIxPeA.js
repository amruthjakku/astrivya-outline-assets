import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{h as t}from"./dist.C8Gdxd6H.js";import{M as n}from"./vendor-date.DXB1Lh5I.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{n as o}from"./aria-hidden.A9bhFb8d.js";import{t as s}from"./depths.BSzLF5GV.js";import{t as c}from"./Calendar.BTBSeCHl.js";import{s as l,t as u}from"./styles.cFejLbLY.js";import{g as d,h as f,t as p}from"./date.CQ34MbSV.js";import{a as m,i as h,r as g,t as _}from"./dist.CkyejZ_i.js";import{T as v}from"./vendor-react.Dqadvo43.js";var y=e(r()),b=v();function x({selectedDate:e,includeTime:r,language:i,onChange:s,children:l}){let{t:u}=a(),[v,x]=y.useState(!1),C=y.useCallback(t=>{x(!1),s(r&&e?d(n(t,{hours:e.getHours(),minutes:e.getMinutes()})):f(t))},[s,r,e]);return(0,b.jsxs)(_,{open:v,onOpenChange:x,children:[(0,b.jsx)(m,{asChild:!0,onMouseDown:e=>e.stopPropagation(),children:l}),(0,b.jsx)(h,{children:(0,b.jsx)(g,{asChild:!0,sideOffset:4,align:`start`,"aria-label":u(`Choose a date`),onOpenAutoFocus:e=>e.preventDefault(),children:(0,b.jsx)(o,{as:t,allowPinchZoom:!0,children:(0,b.jsx)(S,{children:(0,b.jsx)(c,{required:!0,mode:`single`,selected:e,defaultMonth:e,onSelect:C,locale:p(i)})})})})})]})}var S=i.div`
  z-index: ${s.modal};
  padding: 12px;
  background: ${l(`menuBackground`)};
  box-shadow: ${l(`menuShadow`)};
  ${u(8)}
  outline: none;

  &[data-state="open"] {
    animation: fadeIn 150ms ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;export{x as default};