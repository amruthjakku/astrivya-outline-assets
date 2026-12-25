import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,o as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import"./constants.DcFoqcYx.js";import{n as s,s as c}from"./styles.cFejLbLY.js";import{r as l,t as u}from"./Button.CzFKK27X.js";import{t as d}from"./Flex.Bv3wkDiz.js";import{n as f}from"./Header.eOyoHrkm.js";import{t as p}from"./depths.BSzLF5GV.js";import{n as m}from"./Portal.lxDw_UK-.js";import{n as h}from"./RightSidebarContext.BTFCQ1Ca.js";import{t as g}from"./Scrollable.UC9DGBVB.js";import{i as _,n as v,t as y}from"./vendor-framer-motion.ELwZ54ba.js";import{t as b}from"./breakpoint.B4tC4E7T.js";import{t as x}from"./ErrorBoundary.CDBn7aXJ.js";import{n as S,t as C}from"./ResizeBorder.Dl__Hipn.js";import{t as w}from"./useStores.DXwAR4yJ.js";import"./animations.DPKHaCx7.js";import{n as T}from"./dist.BTRJ-EaT.js";import{T as E}from"./vendor-react.Dqadvo43.js";import{r as D,t as O}from"./Tooltip.Cokrmf9l.js";import{i as k,n as A,t as j}from"./Drawer.DQnWUtXK.js";var M=n(),N=e(r()),P=E(),F={type:`spring`,bounce:0,duration:.6};function I({children:e,border:t,className:n,skipInitialAnimation:r}){let a=i(),{ui:o}=w(),s=N.useRef(null),c=N.useRef(null),l=v(r?o.sidebarRightWidth:0),u=v(0),d=a.sidebarMaxWidth,p=a.sidebarResizeMinWidth,m=f(),h=T(),g=N.useCallback(e=>{let t=c.current?.getBoundingClientRect();if(t)return(h===`rtl`?e.clientX-t.left:t.right-e.clientX)+(m??0)},[h,m]),_=N.useCallback(e=>o.set({sidebarRightWidth:e}),[o]),b=N.useCallback(()=>{document.activeElement instanceof HTMLElement&&document.activeElement.blur();let e=Math.max(Math.min(o.sidebarRightWidth,d),p);e!==o.sidebarRightWidth&&o.set({sidebarRightWidth:e})},[o,p,d]),{isResizing:E,startResize:D}=S({measure:g,onResize:_,onResizeEnd:b,min:p,max:d}),O=N.useCallback(()=>{o.set({sidebarRightWidth:a.sidebarRightWidth})},[o,a.sidebarRightWidth]),k=E?{duration:0}:{type:`spring`,bounce:.2,duration:.6};N.useLayoutEffect(()=>{let e=s.current;if(r||!e)return;let t=e.parentElement?.querySelector(`[role="main"] .ProseMirror`);e.style.width=`0px`;let n=t?.getBoundingClientRect().width;if(e.style.width=`${o.sidebarRightWidth}px`,t&&t.getBoundingClientRect().width===n){e.style.width=`${l.get()}px`;return}l.jump(o.sidebarRightWidth),u.jump(h===`rtl`?-o.sidebarRightWidth:o.sidebarRightWidth);let i=y(u,0,F);return()=>i.stop()},[]);let A={initial:!r&&{opacity:.9},animate:{transition:k,width:o.sidebarRightWidth,opacity:1},exit:{width:0,opacity:0}},j={initial:!1,animate:{transition:k,width:o.sidebarRightWidth-(m??0)}};return(0,P.jsx)(R,{ref:s,style:{width:l},...A,$border:t,className:n,role:`complementary`,"aria-label":`Aside`,children:(0,P.jsxs)(L,{ref:c,style:{x:u},...j,children:[(0,P.jsx)(x,{children:e}),(0,P.jsx)(C,{onMouseDown:D,onDoubleClick:O,dir:`right`})]})})}var L=a(_.div)`
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  bottom: 0;
  max-width: 80%;
  border-inline-start: 1px solid ${c(`divider`)};
  transition: border-inline-start 100ms ease-in-out;
`,R=a(_.div)`
  display: block;
  flex-shrink: 0;
  background: ${c(`background`)};
  max-width: 80%;
  z-index: ${p.sidebar};

  ${b(`mobile`,`tablet`)`
    display: flex;
    position: absolute;
    top: 0;
    inset-inline-end: 0;
    bottom: 0;
    z-index: ${p.mobileSidebar};
  `}

  ${b(`tablet`)`
    position: relative;
  `}

  @media print {
    display: none;
  }
`,z=t(I);function B({title:e,onClose:t,children:n,scrollable:r=!0}){let{t:i}=o(),a=D(),s=N.useContext(h),[c,l]=N.useState(null),d=r?(0,P.jsx)(g,{hiddenScrollbars:!0,topShadow:!0,children:n}):n;if(a)return(0,P.jsx)(j,{onClose:t,defaultOpen:!0,children:(0,P.jsxs)(A,{ref:l,children:[(0,P.jsx)(k,{children:e}),(0,P.jsx)(m.Provider,{value:c,children:d})]})});let f=(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(U,{children:[(0,P.jsx)(H,{children:e}),(0,P.jsx)(O,{content:i(`Close`),shortcut:`Esc`,children:(0,P.jsx)(u,{icon:(0,P.jsx)(V,{}),onClick:t,borderOnHover:!0,neutral:!0})})]}),d]});return s?f:(0,P.jsx)(z,{children:f})}var V=a(M.BackIcon)`
  transform: rotate(180deg);
  flex-shrink: 0;

  [dir="rtl"] & {
    transform: rotate(0deg);
  }
`,H=a(d)`
  ${s()}
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  align-items: center;
  justify-content: flex-start;
  user-select: none;
  width: 0;
  flex-grow: 1;
`,U=a(d)`
  ${l()}
  align-items: center;
  position: relative;
  padding-block: 12px;
  padding-inline: 16px 12px;
  min-height: ${56}px;
  color: ${c(`text`)};
  flex-shrink: 0;
`,W=t(B);export{z as n,W as t};