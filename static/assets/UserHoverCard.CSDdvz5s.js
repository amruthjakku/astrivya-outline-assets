import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t}from"./vendor-react.Dqadvo43.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{r as i}from"./mobxreact.esm.DU7OAG4b.js";import{o as a,r as o}from"./breakpoint.B4tC4E7T.js";import{t as s}from"./useTranslation.BGtxQGIs.js";import{t as c}from"./depths.BSzLF5GV.js";import{s as l,t as u}from"./styles.cFejLbLY.js";import{t as d}from"./lib.D-LW0i8N.js";import{b as f,l as p,n as m,p as h,r as g,s as _,t as v,v as y,y as b}from"./dist.C8Gdxd6H.js";import{a as x,i as ee,n as te,t as ne}from"./dist.CRsapysD.js";import{r as S}from"./Tooltip.Cokrmf9l.js";import{t as C}from"./Text.Dss-IlXm.js";import{t as w}from"./Flex.Bv3wkDiz.js";import{r as T}from"./animations.DPKHaCx7.js";import{r as re}from"./Portal.lxDw_UK-.js";import{r as E,t as D}from"./Avatar.lCo3UjQm.js";import{t as O}from"./Time.DQZ3w2c3.js";var k=e(n(),1),A=t(),j=Object.defineProperty,M=(e,t)=>j(e,`name`,{value:t,configurable:!0}),N,P=`HoverCard`,[F,ie]=b(P,[x]),I=x(),[L,R]=F(P),z=M(e=>{let{__scopeHoverCard:t,children:n,open:r,defaultOpen:i,onOpenChange:a,openDelay:o=700,closeDelay:s=300}=e,c=I(t),l=k.useRef(0),u=k.useRef(0),d=k.useRef(!1),f=k.useRef(!1),[p,m]=v({prop:r,defaultProp:i??!1,onChange:a,caller:P}),h=k.useCallback(()=>{clearTimeout(u.current),l.current=window.setTimeout(()=>m(!0),o)},[o,m]),g=k.useCallback(()=>{clearTimeout(l.current),!d.current&&!f.current&&(u.current=window.setTimeout(()=>m(!1),s))},[s,m]),_=k.useCallback(()=>m(!1),[m]);return k.useEffect(()=>()=>{clearTimeout(l.current),clearTimeout(u.current)},[]),(0,A.jsx)(L,{scope:t,open:p,onOpenChange:m,onOpen:h,onClose:g,onDismiss:_,hasSelectionRef:d,isPointerDownOnContentRef:f,children:(0,A.jsx)(ne,{...c,children:n})})},`HoverCard`),B=`HoverCardTrigger`,V=k.forwardRef(M(function(e,t){let{__scopeHoverCard:n,...r}=e,i=R(B,n),a=I(n);return(0,A.jsx)(te,{asChild:!0,...a,children:(0,A.jsx)(h.a,{"data-state":i.open?`open`:`closed`,...r,ref:t,onPointerEnter:y(e.onPointerEnter,Y(i.onOpen)),onPointerLeave:y(e.onPointerLeave,Y(i.onClose)),onFocus:y(e.onFocus,i.onOpen),onBlur:y(e.onBlur,i.onClose),onTouchStart:y(e.onTouchStart,e=>e.preventDefault())})})},`HoverCardTrigger`)),H=`HoverCardPortal`,[U,W]=F(H,{forceMount:void 0}),G=M(e=>{let{__scopeHoverCard:t,forceMount:n,children:r,container:i}=e,a=R(H,t);return(0,A.jsx)(U,{scope:t,forceMount:n,children:(0,A.jsx)(m,{present:n||a.open,children:(0,A.jsx)(g,{asChild:!0,container:i,children:r})})})},`HoverCardPortal`),K=`HoverCardContent`,q=k.forwardRef(M(function(e,t){let n=W(K,e.__scopeHoverCard),{forceMount:r=n.forceMount,...i}=e,a=R(K,e.__scopeHoverCard);return(0,A.jsx)(m,{present:r||a.open,children:(0,A.jsx)(J,{"data-state":a.open?`open`:`closed`,...i,onPointerEnter:y(e.onPointerEnter,Y(a.onOpen)),onPointerLeave:y(e.onPointerLeave,Y(a.onClose)),ref:t})})},`HoverCardContent`)),J=k.forwardRef(M(function(e,t){let{__scopeHoverCard:n,onEscapeKeyDown:r,onPointerDownOutside:i,onFocusOutside:a,onInteractOutside:o,...s}=e,c=R(K,n),l=I(n),u=k.useRef(null),[d,m]=k.useState(null),h=f(t,u,m);_(d);let[g,v]=k.useState(!1);return k.useEffect(()=>{if(g){let e=document.body;return N=e.style.userSelect||e.style.webkitUserSelect,e.style.userSelect=`none`,e.style.webkitUserSelect=`none`,()=>{e.style.userSelect=N,e.style.webkitUserSelect=N}}},[g]),k.useEffect(()=>{if(u.current){let e=M(()=>{v(!1),c.isPointerDownOnContentRef.current=!1,setTimeout(()=>{document.getSelection()?.toString()!==``&&(c.hasSelectionRef.current=!0)})},`handlePointerUp`);return document.addEventListener(`pointerup`,e),()=>{document.removeEventListener(`pointerup`,e),c.hasSelectionRef.current=!1,c.isPointerDownOnContentRef.current=!1}}},[c.isPointerDownOnContentRef,c.hasSelectionRef]),k.useEffect(()=>{u.current&&X(u.current).forEach(e=>e.setAttribute(`tabindex`,`-1`))}),(0,A.jsx)(p,{asChild:!0,disableOutsidePointerEvents:!1,onInteractOutside:o,onEscapeKeyDown:r,onPointerDownOutside:i,onFocusOutside:y(a,e=>{e.preventDefault()}),onDismiss:c.onDismiss,children:(0,A.jsx)(ee,{...l,...s,onPointerDown:y(s.onPointerDown,e=>{e.currentTarget.contains(e.target)&&v(!0),c.hasSelectionRef.current=!1,c.isPointerDownOnContentRef.current=!0}),ref:h,style:{...s.style,userSelect:g?`text`:void 0,WebkitUserSelect:g?`text`:void 0,"--radix-hover-card-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-hover-card-content-available-width":`var(--radix-popper-available-width)`,"--radix-hover-card-content-available-height":`var(--radix-popper-available-height)`,"--radix-hover-card-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-hover-card-trigger-height":`var(--radix-popper-anchor-height)`}})})},`HoverCardContentImpl`));function Y(e){return t=>t.pointerType===`touch`?void 0:e()}M(Y,`excludeTouch`);function X(e){let t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:M(e=>e.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP,`acceptNode`)});for(;n.nextNode();)t.push(n.currentNode);return t}M(X,`getTabbableNodes`);var ae=d(),Z=r.span`
  padding: 1.5px 5.5px;
  margin: 0 2px;
  background: ${({yellow:e,primary:t,theme:n})=>e?a(.85,n.yellow):t?a(.85,n.accent):`transparent`};
  color: ${({primary:e,yellow:t,theme:n})=>e?n.accent:t?o(.1,n.yellow):n.textTertiary};
  border: 1px solid
    ${({yellow:e,primary:t,theme:n})=>e?a(.25,n.yellow):t?a(.25,n.accent):n.textTertiary};
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  user-select: none;
  white-space: nowrap;
`,oe=({user:e,info:t,side:n,children:r})=>{let i=re();return S()?(0,A.jsx)(A.Fragment,{children:r}):(0,A.jsxs)(z,{openDelay:500,closeDelay:150,children:[(0,A.jsx)(V,{asChild:!0,children:r}),(0,A.jsx)(G,{container:i,children:(0,A.jsx)(fe,{side:n,sideOffset:8,collisionPadding:8,children:(0,A.jsx)(se,{user:e,info:t})})})]})},se=i(function({user:e,info:t}){let{t:n}=s(),r=e.localTime;return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(w,{gap:12,align:`center`,children:[(0,A.jsx)(E,{model:e,size:D.XLarge}),(0,A.jsxs)(w,{column:!0,justify:`center`,children:[(0,A.jsxs)(ce,{children:[(0,A.jsx)(le,{children:e.name}),e.isAdmin?(0,A.jsx)(Q,{primary:!0,children:n(`Admin`)}):e.isGuest?(0,A.jsx)(Q,{children:n(`Guest`)}):null,e.isSuspended&&(0,A.jsx)(Q,{children:n(`Suspended`)})]}),(0,A.jsx)(ue,{children:e.isInvited?n(`Invited`):e.isRecentlyActive?n(`Online`):(0,A.jsxs)(A.Fragment,{children:[n(`Last seen`),` `,(0,A.jsx)(O,{dateTime:e.lastActiveAt,addSuffix:!0})]})})]})]}),(r||t)&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(de,{}),(0,A.jsxs)(w,{column:!0,gap:8,children:[r&&(0,A.jsxs)($,{children:[(0,A.jsx)(ae.ClockIcon,{size:18}),n(`{{ time }} local time`,{time:r})]}),t&&(0,A.jsx)($,{children:t})]})]})]})}),ce=r(w).attrs({align:`center`,gap:4})`
  min-width: 0;
`,le=r(C).attrs({as:`h3`,weight:`bold`,ellipsis:!0})`
  margin: 0;
  min-width: 0;
  font-size: 15px;
`,Q=r(Z)`
  flex-shrink: 0;
  margin: 0;
  padding: 1px 4.5px;
  border-radius: 6px;
  font-size: 10px;
`,ue=r(C).attrs({as:`p`,type:`tertiary`,size:`xsmall`})`
  margin: 0;
  white-space: nowrap;
`,de=r.div`
  height: 1px;
  margin: 12px 0;
  background: ${l(`divider`)};
`,$=r(w).attrs({align:`center`,gap:8})`
  color: ${l(`textSecondary`)};
  font-size: 13px;
  white-space: nowrap;

  svg {
    color: ${l(`textTertiary`)};
    flex-shrink: 0;
  }
`,fe=r(q)`
  z-index: ${c.tooltip};
  transform-origin: var(--radix-hover-card-content-transform-origin);
  background: ${l(`menuBackground`)};
  box-shadow: ${l(`menuShadow`)};
  ${u(8)}
  padding: 12px;
  min-width: 180px;
  max-width: 320px;
  outline: none;
  user-select: none;

  &[data-state="open"] {
    animation: ${T} 150ms cubic-bezier(0.08, 0.82, 0.17, 1);
  }

  @media print {
    display: none;
  }
`;export{Z as n,oe as t};