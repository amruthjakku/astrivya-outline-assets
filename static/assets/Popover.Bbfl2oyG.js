import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{t as r}from"./dist.CfawVbht.js";import{t as i}from"./depths.BSzLF5GV.js";import{s as a,t as o}from"./styles.cFejLbLY.js";import{r as s}from"./animations.DPKHaCx7.js";import{r as c}from"./Portal.lxDw_UK-.js";import{a as l,i as u,n as d,r as f,t as p}from"./dist.CkyejZ_i.js";import{T as m}from"./vendor-react.Dqadvo43.js";var h=e(t()),g=m(),_=p,v=d;function y(e){let{ref:t,children:n,...r}=e;return(0,g.jsx)(l,{ref:t,...r,asChild:!0,children:n})}y.displayName=l.displayName;function b(e){let t=h.useRef(null),n=h.useRef(void 0),i=c(),{ref:a,width:o,minWidth:s,minHeight:l,scrollable:d=!0,shrink:f=!1,sideOffset:p=4,children:m,..._}=e,v=o??(s?void 0:380),y=h.useCallback(()=>{n.current&&clearTimeout(n.current),t.current&&(t.current.style.pointerEvents=`auto`)},[]),b=h.useCallback(()=>{t.current&&(t.current.style.pointerEvents=`none`),n.current=setTimeout(()=>{y()},500)},[y]),S=h.useCallback(e=>{e.target===e.currentTarget&&b()},[b]),C=h.useCallback(e=>{e.target===e.currentTarget&&y()},[y]);return(0,g.jsx)(u,{container:i,children:(0,g.jsx)(x,{ref:r([t,a]),sideOffset:p,$width:v,$minWidth:s,$minHeight:l,$scrollable:d,$shrink:f,onAnimationStart:S,onAnimationEnd:C,..._,children:m})})}b.displayName=f.displayName;var x=n(f)`
  z-index: ${i.modal};
  max-height: min(85vh, var(--radix-popover-content-available-height));
  transform-origin: var(--radix-popover-content-transform-origin);

  background: ${a(`menuBackground`)};
  box-shadow: ${a(`menuShadow`)};
  ${o(8)}
  outline: none;

  padding: ${({$shrink:e})=>e?`6px 0`:`12px 24px`};

  ${({$width:e})=>e&&`width: ${e}px`};
  ${({$minWidth:e})=>e&&`min-width: ${e}px`};
  ${({$minHeight:e})=>e&&`min-height: ${e}px`};

  ${({$scrollable:e})=>e?`
      		overflow-x: hidden;
      		overflow-y: auto;
    		`:`
      		overflow: hidden;
    		`}

  &[data-state="open"] {
    animation: ${s} 150ms cubic-bezier(0.08, 0.82, 0.17, 1);
  }
`;export{y as i,v as n,b as r,_ as t};