import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t}from"./vendor-react.Dqadvo43.js";import{l as n,n as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{r as a}from"./browser.swcEsiSU.js";import{n as o,o as s}from"./breakpoint.B4tC4E7T.js";import{o as c}from"./keyboard.jKaqvvxi.js";import{t as l}from"./depths.BSzLF5GV.js";import{s as u}from"./styles.cFejLbLY.js";import{_ as d,b as f,f as p,i as m,l as h,n as g,p as _,r as v,s as y,t as b,v as x,y as S}from"./dist.C8Gdxd6H.js";import{a as C,i as w,n as T,t as ee}from"./dist.CRsapysD.js";var E=e(n(),1),D=t(),O=Object.defineProperty,k=(e,t)=>O(e,`name`,{value:t,configurable:!0}),te=Object.freeze({position:`absolute`,border:0,width:1,height:1,padding:0,margin:-1,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,wordWrap:`normal`}),A=E.forwardRef(k(function(e,t){return(0,D.jsx)(_.span,{...e,ref:t,style:{...te,...e.style}})},`VisuallyHidden`)),ne=Object.defineProperty,j=(e,t)=>ne(e,`name`,{value:t,configurable:!0}),[M,re]=S(`Tooltip`,[C]),N=C(),ie=`TooltipProvider`,ae=700,P=`tooltip.open`,[oe,F]=M(ie),I=j(e=>{let{__scopeTooltip:t,delayDuration:n=ae,skipDelayDuration:r=300,disableHoverableContent:i=!1,children:a}=e,o=E.useRef(!0),s=E.useRef(!1),c=E.useRef(0);return E.useEffect(()=>{let e=c.current;return()=>window.clearTimeout(e)},[]),(0,D.jsx)(oe,{scope:t,isOpenDelayedRef:o,delayDuration:n,onOpen:E.useCallback(()=>{r<=0||(window.clearTimeout(c.current),o.current=!1)},[r]),onClose:E.useCallback(()=>{r<=0||(window.clearTimeout(c.current),c.current=window.setTimeout(()=>o.current=!0,r))},[r]),isPointerInTransitRef:s,onPointerInTransitChange:E.useCallback(e=>{s.current=e},[]),disableHoverableContent:i,children:a})},`TooltipProvider`),L=`Tooltip`,[se,R]=M(L),ce=j(e=>{let{__scopeTooltip:t,children:n,open:r,defaultOpen:i,onOpenChange:a,disableHoverableContent:o,delayDuration:s}=e,c=F(L,e.__scopeTooltip),l=N(t),[u,d]=E.useState(null),[f,p]=E.useState(void 0),h=m(),g=E.useRef(0),_=o??c.disableHoverableContent,v=s??c.delayDuration,y=E.useRef(!1),[x,S]=b({prop:r,defaultProp:i??!1,onChange:j(e=>{e?(c.onOpen(),document.dispatchEvent(new CustomEvent(P))):c.onClose(),a?.(e)},`onChange`),caller:L}),C=E.useMemo(()=>x?y.current?`delayed-open`:`instant-open`:`closed`,[x]),w=E.useCallback(()=>{window.clearTimeout(g.current),g.current=0,y.current=!1,S(!0)},[S]),T=E.useCallback(()=>{window.clearTimeout(g.current),g.current=0,S(!1)},[S]),O=E.useCallback(()=>{window.clearTimeout(g.current),g.current=window.setTimeout(()=>{y.current=!0,S(!0),g.current=0},v)},[v,S]);E.useEffect(()=>()=>{g.current&&=(window.clearTimeout(g.current),0)},[]);let k=f??h;return(0,D.jsx)(ee,{...l,children:(0,D.jsx)(se,{scope:t,contentId:k,setContentId:p,open:x,stateAttribute:C,trigger:u,onTriggerChange:d,onTriggerEnter:E.useCallback(()=>{c.isOpenDelayedRef.current?O():w()},[c.isOpenDelayedRef,O,w]),onTriggerLeave:E.useCallback(()=>{_?T():(window.clearTimeout(g.current),g.current=0)},[T,_]),onOpen:w,onClose:T,disableHoverableContent:_,children:n})})},`Tooltip`),z=`TooltipTrigger`,le=E.forwardRef(j(function(e,t){let{__scopeTooltip:n,"aria-describedby":r,...i}=e,a=R(z,n),o=F(z,n),s=N(n),c=E.useRef(null),l=f(t,c,a.onTriggerChange),u=E.useRef(!1),d=E.useRef(!1),p=E.useCallback(()=>u.current=!1,[]);return E.useEffect(()=>()=>document.removeEventListener(`pointerup`,p),[p]),(0,D.jsx)(T,{asChild:!0,...s,children:(0,D.jsx)(_.button,{"aria-describedby":a.open?Y(r,a.contentId):r,"data-state":a.stateAttribute,...i,ref:l,onPointerMove:x(e.onPointerMove,e=>{e.pointerType!==`touch`&&!d.current&&!o.isPointerInTransitRef.current&&(a.onTriggerEnter(),d.current=!0)}),onPointerLeave:x(e.onPointerLeave,()=>{a.onTriggerLeave(),d.current=!1}),onPointerDown:x(e.onPointerDown,()=>{a.open&&a.onClose(),u.current=!0,document.addEventListener(`pointerup`,p,{once:!0})}),onFocus:x(e.onFocus,()=>{u.current||a.onOpen()}),onBlur:x(e.onBlur,a.onClose),onClick:x(e.onClick,a.onClose)})})},`TooltipTrigger`)),B=`TooltipPortal`,[ue,de]=M(B,{forceMount:void 0}),fe=j(e=>{let{__scopeTooltip:t,forceMount:n,children:r,container:i}=e,a=R(B,t);return(0,D.jsx)(ue,{scope:t,forceMount:n,children:(0,D.jsx)(g,{present:n||a.open,children:(0,D.jsx)(v,{asChild:!0,container:i,children:r})})})},`TooltipPortal`),V=`TooltipContent`,pe=E.forwardRef(j(function(e,t){let n=de(V,e.__scopeTooltip),{forceMount:r=n.forceMount,side:i=`top`,...a}=e,o=R(V,e.__scopeTooltip);return(0,D.jsx)(g,{present:r||o.open,children:o.disableHoverableContent?(0,D.jsx)(H,{side:i,...a,ref:t}):(0,D.jsx)(me,{side:i,...a,ref:t})})},`TooltipContent`)),me=E.forwardRef(j(function(e,t){let n=R(V,e.__scopeTooltip),r=F(V,e.__scopeTooltip),i=E.useRef(null),a=f(t,i),[o,s]=E.useState(null),{trigger:c,onClose:l}=n,u=i.current,{onPointerInTransitChange:d}=r,p=E.useCallback(()=>{s(null),d(!1)},[d]),m=E.useCallback((e,t)=>{let n=e.currentTarget,r={x:e.clientX,y:e.clientY},i=W(r,U(r,n.getBoundingClientRect())),a=G(t.getBoundingClientRect()),o=q([...i,...a]);s(o),d(!0)},[d]);return E.useEffect(()=>()=>p(),[p]),E.useEffect(()=>{if(c&&u){let e=j(e=>m(e,u),`handleTriggerLeave`),t=j(e=>m(e,c),`handleContentLeave`);return c.addEventListener(`pointerleave`,e),u.addEventListener(`pointerleave`,t),()=>{c.removeEventListener(`pointerleave`,e),u.removeEventListener(`pointerleave`,t)}}},[c,u,m,p]),E.useEffect(()=>{if(o){let e=j(e=>{let t=e.target,n={x:e.clientX,y:e.clientY},r=c?.contains(t)||u?.contains(t),i=!K(n,o);r?p():i&&(p(),l())},`handleTrackPointerGrace`);return document.addEventListener(`pointermove`,e),()=>document.removeEventListener(`pointermove`,e)}},[c,u,o,l,p]),(0,D.jsx)(H,{...e,ref:a})},`TooltipContentHoverable`)),he=d(`TooltipContent`),H=E.forwardRef(j(function(e,t){let{__scopeTooltip:n,children:r,"aria-label":i,id:a,onEscapeKeyDown:o,onPointerDownOutside:s,...c}=e,l=R(V,n),u=N(n),{onClose:d}=l,[m,g]=E.useState(null),_=f(t,g);y(m),E.useEffect(()=>(document.addEventListener(P,d),()=>document.removeEventListener(P,d)),[d]),E.useEffect(()=>{if(l.trigger){let e=j(e=>{e.target instanceof Node&&e.target.contains(l.trigger)&&d()},`handleScroll`);return window.addEventListener(`scroll`,e,{capture:!0}),()=>window.removeEventListener(`scroll`,e,{capture:!0})}},[l.trigger,d]);let{setContentId:v}=l;return p(()=>(v(a),()=>{v(void 0)}),[a,v]),(0,D.jsx)(h,{asChild:!0,disableOutsidePointerEvents:!1,onEscapeKeyDown:o,onPointerDownOutside:s,onFocusOutside:e=>e.preventDefault(),onDismiss:d,children:(0,D.jsxs)(w,{"data-state":l.stateAttribute,role:i?void 0:`tooltip`,id:i?void 0:l.contentId,...u,...c,ref:_,style:{...c.style,"--radix-tooltip-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-tooltip-content-available-width":`var(--radix-popper-available-width)`,"--radix-tooltip-content-available-height":`var(--radix-popper-available-height)`,"--radix-tooltip-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-tooltip-trigger-height":`var(--radix-popper-anchor-height)`},children:[(0,D.jsx)(he,{children:r}),i?(0,D.jsx)(A,{id:l.contentId,role:`tooltip`,children:i}):null]})})},`TooltipContentImpl`));function U(e,t){let n=Math.abs(t.top-e.y),r=Math.abs(t.bottom-e.y),i=Math.abs(t.right-e.x),a=Math.abs(t.left-e.x);switch(Math.min(n,r,i,a)){case a:return`left`;case i:return`right`;case n:return`top`;case r:return`bottom`;default:throw Error(`unreachable`)}}j(U,`getExitSideFromRect`);function W(e,t,n=5){let r=[];switch(t){case`top`:r.push({x:e.x-n,y:e.y+n},{x:e.x+n,y:e.y+n});break;case`bottom`:r.push({x:e.x-n,y:e.y-n},{x:e.x+n,y:e.y-n});break;case`left`:r.push({x:e.x+n,y:e.y-n},{x:e.x+n,y:e.y+n});break;case`right`:r.push({x:e.x-n,y:e.y-n},{x:e.x-n,y:e.y+n})}return r}j(W,`getPaddedExitPoints`);function G(e){let{top:t,right:n,bottom:r,left:i}=e;return[{x:i,y:t},{x:n,y:t},{x:n,y:r},{x:i,y:r}]}j(G,`getPointsFromRect`);function K(e,t){let{x:n,y:r}=e,i=!1;for(let e=0,a=t.length-1;e<t.length;a=e++){let o=t[e],s=t[a],c=o.x,l=o.y,u=s.x,d=s.y;l>r!=d>r&&n<(u-c)*(r-l)/(d-l)+c&&(i=!i)}return i}j(K,`isPointInPolygon`);function q(e){let t=e.slice();return t.sort((e,t)=>e.x<t.x?-1:e.x>t.x?1:e.y<t.y?-1:+(e.y>t.y)),J(t)}j(q,`getHull`);function J(e){if(e.length<=1)return e.slice();let t=[];for(let n=0;n<e.length;n++){let r=e[n];for(;t.length>=2;){let e=t[t.length-1],n=t[t.length-2];if((e.x-n.x)*(r.y-n.y)>=(e.y-n.y)*(r.x-n.x))t.pop();else break}t.push(r)}t.pop();let n=[];for(let t=e.length-1;t>=0;t--){let r=e[t];for(;n.length>=2;){let e=n[n.length-1],t=n[n.length-2];if((e.x-t.x)*(r.y-t.y)>=(e.y-t.y)*(r.x-t.x))n.pop();else break}n.push(r)}return n.pop(),t.length===1&&n.length===1&&t[0].x===n[0].x&&t[0].y===n[0].y?t:t.concat(n)}j(J,`getHullPresorted`);function Y(...e){let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of String(n).trim().split(/\s+/))e&&t.add(e);return t.size>0?Array.from(t).join(` `):void 0}j(Y,`concatAriaDescribedby`);var X=()=>a&&typeof window.matchMedia==`function`,ge=()=>!1;function Z(e){let t=(0,E.useCallback)(t=>{if(!X())return()=>{};let n=window.matchMedia(e);return n.addEventListener(`change`,t),()=>n.removeEventListener(`change`,t)},[e]),n=(0,E.useCallback)(()=>X()?window.matchMedia(e).matches:!1,[e]);return(0,E.useSyncExternalStore)(t,n,ge)}function Q(){return Z(`(max-width: ${o.tablet-1}px)`)}var _e=E.createContext(!1);function ve(){return E.useContext(_e)}function ye({children:e,delayDuration:t=500,skipDelayDuration:n=300,disableHoverableContent:r=!1}){return(0,D.jsx)(I,{delayDuration:t,skipDelayDuration:n,disableHoverableContent:r,children:(0,D.jsx)(_e.Provider,{value:!0,children:e})})}function be({shortcut:e,shortcutOnNewline:t,content:n,side:r=`top`,sideOffset:i=8,align:a=`center`,alignOffset:o=0,avoidCollisions:s=!0,collisionBoundary:l,collisionPadding:u=8,defaultOpen:d,open:f,onOpenChange:p,delayDuration:m=500,skipDelayDuration:h=300,disableHoverableContent:g=!1,children:_,disabled:v=!1,...y}){let b=Q(),x=ve(),S=(0,D.jsx)(D.Fragment,{children:n});if(!n||b||v)return _??null;e&&(S=(0,D.jsxs)(D.Fragment,{children:[n,t?(0,D.jsx)(`br`,{}):` `,typeof e==`string`?e.split(`+`).flatMap((e,t,n)=>{let r=(0,D.jsx)($,{children:e.length===1?e.toUpperCase():e},`${e}${t}`);return t<n.length-1&&c?[r,c]:[r]}):(0,D.jsx)($,{children:e})]}));let C=(0,D.jsxs)(ce,{defaultOpen:d,open:f,onOpenChange:p,delayDuration:x?void 0:m,disableHoverableContent:g,children:[(0,D.jsx)(le,{asChild:!0,children:_}),(0,D.jsx)(fe,{children:(0,D.jsx)(Te,{side:r,sideOffset:i,align:a,alignOffset:o,avoidCollisions:s,collisionBoundary:l,collisionPadding:u,...y,children:S})})]});return x?C:(0,D.jsx)(I,{delayDuration:m,skipDelayDuration:h,children:C})}var xe=r`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Se=r`
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ce=r`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,we=r`
  from {
    opacity: 0;
    transform: translateX(8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,$=i.kbd`
  position: relative;
  top: -1px;

  margin-left: 2px;
  display: inline-block;
  padding: 2px 4px;
  font-size: 12px;
  font-family: ${u(`fontFamilyMono`)};
  font-feature-settings: "cv08", "zero";
  line-height: 10px;
  color: ${u(`tooltipText`)};
  border: 1px solid ${e=>s(.75,e.theme.tooltipText)};
  vertical-align: middle;
  border-radius: 3px;
`,Te=i(pe)`
  position: relative;
  background-color: ${u(`tooltipBackground`)};
  color: ${u(`tooltipText`)};
  border-radius: 4px;
  font-size: 13px;
  line-height: 1.4;
  white-space: normal;
  outline: 0;
  padding: 5px 9px;
  z-index: ${l.tooltip};
  max-width: calc(100vw - 10px);

  /* Animation */
  &[data-state="delayed-open"][data-side="top"] {
    animation: ${xe} 200ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  &[data-state="delayed-open"][data-side="right"] {
    animation: ${we} 200ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  &[data-state="delayed-open"][data-side="bottom"] {
    animation: ${Ce} 200ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  &[data-state="delayed-open"][data-side="left"] {
    animation: ${Se} 200ms cubic-bezier(0.16, 1, 0.3, 1);
  }
`;export{te as a,Z as i,ye as n,A as o,Q as r,be as t};