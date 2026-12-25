const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ReadingTime.CWTVK487.js","assets/rolldown-runtime.9C0vUP4u.js","assets/lib.D-LW0i8N.js","assets/vendor-styled.BwgTP6aH.js","assets/useTranslation.BGtxQGIs.js","assets/useTextStats.DubI4oJe.js","assets/ProsemirrorHelper.BTcVvuHm.js","assets/mobxreact.esm.DU7OAG4b.js","assets/mobx.esm.CP23w0FS.js","assets/vendor-react.Dqadvo43.js","assets/vendor-prosemirror.PfSP_pWi.js","assets/breakpoint.B4tC4E7T.js","assets/copy-to-clipboard.BkbV7QVY.js","assets/lazyWithRetry.DfTCS9Kv.js","assets/vendor-shared.Ds-SOA0R.js","assets/date.CQ34MbSV.js","assets/vendor-date.DXB1Lh5I.js","assets/browser.swcEsiSU.js","assets/constants.DcFoqcYx.js","assets/EditorStyleHelper.C6dsF8TS.js","assets/vendor-es-toolkit.Cx1pY10s.js","assets/i18next.B69FErvG.js","assets/Storage.BXzG-FGp.js","assets/keyboard.jKaqvvxi.js","assets/TextHelper.CN3JTURO.js","assets/env.BgbQZWrp.js","assets/urls.DfrqE72K.js","assets/CustomEmoji.D1t5IEP4.js","assets/styles.cFejLbLY.js","assets/Flex.6xf0Rwri.js","assets/domains.C0YtQjDD.js","assets/color.DBnGW5WJ.js","assets/Trans.xJtaKMMA.js","assets/files.BLg58zcP.js","assets/dist.CfawVbht.js","assets/FrequencyTracker.Dwa-a-AZ.js","assets/error.DaUZLXtX.js","assets/embeds.Div7WNTn.js","assets/integrations.Doh4UDve.js","assets/dist.BFclE-OR.js","assets/Icon.CXPqG3Ps.js","assets/validations.Bh5AmdVV.js","assets/Text.CLlrr2w2.js","assets/unfurl.DDJqyIQ3.js","assets/Spinner.TJG6oSDw.js","assets/routeHelpers.Bd4TYKXs.js","assets/ProsemirrorDataHelper.VjKn5jkM.js","assets/csv.CfYtzlLV.js"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{At as t,Ct as n,Dt as r,Et as i,Mt as a,Nt as o,Ot as s,St as c,Tt as l,_t as u,bt as d,gt as f,ht as p,jt as m,kt as h,mt as g,pt as _,r as v,st as y,vt as b,wt as x,xt as S,yt as C}from"./useRecentDocumentActions.D3lUAaGc.js";import{l as w,o as T,r as E}from"./vendor-styled.BwgTP6aH.js";import{i as ee,s as te}from"./vendor-framer-motion.ELwZ54ba.js";import{r as D}from"./mobxreact.esm.DU7OAG4b.js";import{t as ne}from"./lib.D-LW0i8N.js";import{t as O}from"./useTranslation.BGtxQGIs.js";import{t as k}from"./breakpoint.B4tC4E7T.js";import{a as re,n as ie,o as A,s as j,t as ae}from"./styles.cFejLbLY.js";import{I as M}from"./vendor-date.DXB1Lh5I.js";import{T as oe,t as N}from"./vendor-react.Dqadvo43.js";import{r as P,t as F}from"./Icon.CXPqG3Ps.js";import{h as I,o as L}from"./CustomEmoji.D1t5IEP4.js";import{t as R}from"./Flex.Bv3wkDiz.js";import{t as z}from"./NudeButton.BHRqp1aY.js";import{t as B}from"./Time.DQZ3w2c3.js";import{t as V}from"./usePolicy.DQ9nYoUS.js";import{t as H}from"./useStores.DXwAR4yJ.js";import{t as se}from"./ContextMenu.3JJ-21gc.js";import{c as U}from"./Button.CzFKK27X.js";import{n as W}from"./DocumentMenu.BgVC8fgM.js";import{t as ce}from"./CollectionIcon.C1QlurGK.js";import{t as le}from"./Text.Dss-IlXm.js";import{r as ue,t as G}from"./Tooltip.Cokrmf9l.js";import{n as de}from"./lazyWithRetry.DfTCS9Kv.js";import{n as fe}from"./events.Br63k2Vy.js";import{t as pe}from"./vendor-shared.Ds-SOA0R.js";import{n as me}from"./Fade.CP0-Qlju.js";import{n as he}from"./usePersistedState.DcOFjR2P.js";import{t as ge}from"./ResizingHeightContainer.e3RlCUC1.js";function _e(e,t,n){let r={...e};return t.top+e.y<=n.top?r.y=n.top-t.top:t.bottom+e.y>=n.top+n.height&&(r.y=n.top+n.height-t.bottom),t.left+e.x<=n.left?r.x=n.left-t.left:t.right+e.x>=n.left+n.width&&(r.x=n.left+n.width-t.right),r}var ve=e=>{let{containerNodeRect:t,draggingNodeRect:n,transform:r}=e;return!n||!t?r:_e(r,n,t)},K=e(w());function q(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function ye(e,t){return e.reduce((e,n,r)=>{let i=t.get(n);return i&&(e[r]=i),e},Array(e.length))}function J(e){return e!==null&&e>=0}function be(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function xe(e){return typeof e==`boolean`?{draggable:e,droppable:e}:e}var Y=e=>{let{rects:t,activeIndex:n,overIndex:r,index:i}=e,a=q(t,r,n),o=t[i],s=a[i];return!s||!o?null:{x:s.left-o.left,y:s.top-o.top,scaleX:s.width/o.width,scaleY:s.height/o.height}},Se=`Sortable`,Ce=K.createContext({activeIndex:-1,containerId:Se,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Y,disabled:{draggable:!1,droppable:!1}});function we(e){let{children:t,id:n,items:r,strategy:i=Y,disabled:o=!1}=e,{active:s,dragOverlay:l,droppableRects:u,over:d,measureDroppableContainers:f}=c(),p=a(Se,n),h=l.rect!==null,g=(0,K.useMemo)(()=>r.map(e=>typeof e==`object`&&`id`in e?e.id:e),[r]),_=s!=null,v=s?g.indexOf(s.id):-1,y=d?g.indexOf(d.id):-1,b=(0,K.useRef)(g),x=!be(g,b.current),S=y!==-1&&v===-1||x,C=xe(o);m(()=>{x&&_&&f(g)},[x,g,_,f]),(0,K.useEffect)(()=>{b.current=g},[g]);let w=(0,K.useMemo)(()=>({activeIndex:v,containerId:p,disabled:C,disableTransforms:S,items:g,overIndex:y,useDragOverlay:h,sortedRects:ye(g,u),strategy:i}),[v,p,C.draggable,C.droppable,S,g,y,u,h,i]);return K.createElement(Ce.Provider,{value:w},t)}var Te=e=>{let{id:t,items:n,activeIndex:r,overIndex:i}=e;return q(n,r,i).indexOf(t)},Ee=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:i,items:a,newIndex:o,previousItems:s,previousContainerId:c,transition:l}=e;return!l||!r||s!==a&&i===o?!1:n?!0:o!==i&&t===c},De={duration:200,easing:`ease`},Oe=`transform`,ke=r.Transition.toString({property:Oe,duration:0,easing:`linear`}),Ae={roleDescription:`sortable`};function je(e){let{disabled:t,index:n,node:r,rect:i}=e,[a,o]=(0,K.useState)(null),s=(0,K.useRef)(n);return m(()=>{if(!t&&n!==s.current&&r.current){let e=i.current;if(e){let t=C(r.current,{ignoreTransform:!0}),n={x:e.left-t.left,y:e.top-t.top,scaleX:e.width/t.width,scaleY:e.height/t.height};(n.x||n.y)&&o(n)}}n!==s.current&&(s.current=n)},[t,n,r,i]),(0,K.useEffect)(()=>{a&&o(null)},[a]),a}function Me(e){let{animateLayoutChanges:i=Ee,attributes:a,disabled:o,data:c,getNewIndex:l=Te,id:u,strategy:d,resizeObserverConfig:f,transition:p=De}=e,{items:m,containerId:h,activeIndex:g,disabled:_,disableTransforms:v,sortedRects:y,overIndex:b,useDragOverlay:S,strategy:C}=(0,K.useContext)(Ce),w=Ne(o,_),T=m.indexOf(u),E=(0,K.useMemo)(()=>({sortable:{containerId:h,index:T,items:m},...c}),[h,c,T,m]),ee=(0,K.useMemo)(()=>m.slice(m.indexOf(u)),[m,u]),{rect:te,node:D,isOver:ne,setNodeRef:O}=x({id:u,data:E,disabled:w.droppable,resizeObserverConfig:{updateMeasurementsFor:ee,...f}}),{active:k,activatorEvent:re,activeNodeRect:ie,attributes:A,setNodeRef:j,listeners:ae,isDragging:M,over:oe,setActivatorNodeRef:N,transform:P}=n({id:u,data:E,attributes:{...Ae,...a},disabled:w.draggable}),F=t(O,j),I=!!k,L=I&&!v&&J(g)&&J(b),R=!S&&M,z=L?(R&&L?P:null)??(d??C)({rects:y,activeNodeRect:ie,activeIndex:g,overIndex:b,index:T}):null,B=J(g)&&J(b)?l({id:u,items:m,activeIndex:g,overIndex:b}):T,V=k?.id,H=(0,K.useRef)({activeId:V,items:m,newIndex:B,containerId:h}),se=m!==H.current.items,U=i({active:k,containerId:h,isDragging:M,isSorting:I,id:u,index:T,items:m,newIndex:H.current.newIndex,previousItems:H.current.items,previousContainerId:H.current.containerId,transition:p,wasDragging:H.current.activeId!=null}),W=je({disabled:!U,index:T,node:D,rect:te});return(0,K.useEffect)(()=>{I&&H.current.newIndex!==B&&(H.current.newIndex=B),h!==H.current.containerId&&(H.current.containerId=h),m!==H.current.items&&(H.current.items=m)},[I,B,h,m]),(0,K.useEffect)(()=>{if(V===H.current.activeId)return;if(V!=null&&H.current.activeId==null){H.current.activeId=V;return}let e=setTimeout(()=>{H.current.activeId=V},50);return()=>clearTimeout(e)},[V]),{active:k,activeIndex:g,attributes:A,data:E,rect:te,index:T,newIndex:B,items:m,isOver:ne,isSorting:I,isDragging:M,listeners:ae,node:D,overIndex:b,over:oe,setNodeRef:F,setActivatorNodeRef:N,setDroppableNodeRef:O,setDraggableNodeRef:j,transform:W??z,transition:ce()};function ce(){if(W||se&&H.current.newIndex===T)return ke;if(!(R&&!s(re)||!p)&&(I||U))return r.Transition.toString({...p,property:Oe})}}function Ne(e,t){return typeof e==`boolean`?{draggable:e,droppable:!1}:{draggable:e?.draggable??t.draggable,droppable:e?.droppable??t.droppable}}function X(e){if(!e)return!1;let t=e.data.current;return!!(t&&`sortable`in t&&typeof t.sortable==`object`&&`containerId`in t.sortable&&`items`in t.sortable&&`index`in t.sortable)}var Pe=[g.Down,g.Right,g.Up,g.Left],Fe=(e,t)=>{let{context:{active:n,collisionRect:r,droppableRects:i,droppableContainers:a,over:o,scrollableAncestors:s}}=t;if(Pe.includes(e.code)){if(e.preventDefault(),!n||!r)return;let t=[];a.getEnabled().forEach(n=>{if(!n||n!=null&&n.disabled)return;let a=i.get(n.id);if(a)switch(e.code){case g.Down:r.top<a.top&&t.push(n);break;case g.Up:r.top>a.top&&t.push(n);break;case g.Left:r.left>a.left&&t.push(n);break;case g.Right:r.left<a.left&&t.push(n)}});let c=b({active:n,collisionRect:r,droppableRects:i,droppableContainers:t,pointerCoordinates:null}),l=d(c,`id`);if(l===o?.id&&c.length>1&&(l=c[1].id),l!=null){let e=a.get(n.id),t=a.get(l),o=t?i.get(t.id):null,c=t?.node.current;if(c&&o&&e&&t){let n=S(c).some((e,t)=>s[t]!==e),i=Ie(e,t),a=Le(e,t),l=n||!i?{x:0,y:0}:{x:a?r.width-o.width:0,y:a?r.height-o.height:0},u={x:o.left,y:o.top};return l.x&&l.y?u:h(u,l)}}}};function Ie(e,t){return!X(e)||!X(t)?!1:e.data.current.sortable.containerId===t.data.current.sortable.containerId}function Le(e,t){return!X(e)||!X(t)||!Ie(e,t)?!1:e.data.current.sortable.index<t.data.current.sortable.index}var Z=ne(),Re=e(o()),Q=oe(),ze=D(function({document:e,children:t,onOpen:n,onClose:r}){let{t:i}=O(),a=v({documentId:e.id}),o=W(e);return(0,Q.jsx)(U,{value:{activeModels:o},children:(0,Q.jsx)(se,{action:a,ariaLabel:i(`Document options`),onOpen:n,onClose:r,children:t})})}),Be=de(()=>pe(()=>import(`./ReadingTime.CWTVK487.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47])));function Ve(e){let{t}=O(),{collections:n}=H(),i=T(),{document:a,pin:o,isDraggable:s}=e,c=V(o),l=V(a),u=(0,K.useRef)(!o?.collectionId).current,d=o?.collectionId?l.pin:c.update,f=o?.collectionId?l.unpin:c.delete,p=a.collectionId?n.get(a.collectionId):void 0,{attributes:m,listeners:h,setNodeRef:g,transform:_,transition:v,isDragging:b}=Me({id:e.document.id,disabled:!s||!d}),x=P(a.icon)===I.Emoji,S={transform:r.Transform.toString(_),transition:v},C=(0,K.useCallback)(async e=>{e.preventDefault(),e.stopPropagation(),await o?.delete()},[o]),w=new Date(a.updatedAt)>M(new Date,7),E=(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ue,{size:18}),(0,Q.jsx)(B,{dateTime:a.updatedAt,addSuffix:!0,shorten:!0})]});return(0,Q.jsx)(qe,{ref:g,style:S,$isDragging:b,...m,...h,tabIndex:-1,children:(0,Q.jsx)(We,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1,transition:{type:`spring`,bounce:.6}},exit:{opacity:0,scale:.95},children:(0,Q.jsx)(ze,{document:a,children:(0,Q.jsxs)(Xe,{dir:a.dir,$isDragging:b,to:{pathname:a.path,state:{title:a.displayTitle}},children:[(0,Q.jsxs)(Je,{justify:`space-between`,column:!0,children:[(0,Q.jsxs)(Ge,{width:`20`,height:`21`,viewBox:`0 0 20 21`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,Q.jsx)(`path`,{d:`M19.5 20.5H6C2.96243 20.5 0.5 18.0376 0.5 15V0.5H0.792893L19.5 19.2071V20.5Z`}),(0,Q.jsx)(`path`,{d:`M19.5 19.5H6C2.96243 19.5 0.5 17.0376 0.5 14V0.5H0.792893L19.5 19.2071V19.5Z`})]}),a.icon?(0,Q.jsx)(He,{icon:a.icon,color:a.color??void 0,initial:a.initial}):(0,Q.jsx)(L,{color:p?.color??(u?i.slateLight:i.slateDark),children:p?.icon&&p?.icon!==`letter`&&p?.icon!==`collection`&&u?(0,Q.jsx)(ce,{collection:p,color:`white`}):(0,Q.jsx)(y,{color:`white`,empty:a.isEmpty})}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(Ze,{dir:a.dir,children:x?a.displayTitle.replace(a.icon,``):a.displayTitle}),(0,Q.jsx)(Ye,{size:`xsmall`,children:w?E:(0,Q.jsx)(K.Suspense,{fallback:E,children:(0,Q.jsx)(Be,{document:a})})})]})]}),f&&!b&&o&&(0,Q.jsx)($,{dir:a.dir,gap:4,onPointerDown:fe,children:(0,Q.jsx)(G,{content:t(`Unpin`),children:(0,Q.jsx)(Ke,{onClick:C,"aria-label":t(`Unpin`),children:(0,Q.jsx)(Z.CloseIcon,{})})})})]})})})})}var He=({icon:e,initial:t,color:n})=>{let r=T(),i=P(e)===I.SVG?n:r.slateLight;return(0,Q.jsx)(L,{color:i,style:{"--background":i},children:(0,Q.jsx)(F,{value:e,color:r.white,initial:t,forceColor:!0})})},Ue=E(Z.ClockIcon)`
  flex-shrink: 0;
`,We=E(ee.div)`
  width: 100%;
  height: 100%;
`,Ge=E.svg`
  fill: ${j(`background`)};
  stroke: ${j(`inputBorder`)};
  background: ${j(`background`)};

  position: absolute;
  top: -1px;
  right: -2px;
`,Ke=E(z)`
  color: ${j(`textTertiary`)};

  &:${A},
  &:active {
    color: ${j(`text`)};
  }
`,$=E(R)`
  position: absolute;
  top: 4px;
  right: ${e=>e.dir===`rtl`?`auto`:`4px`};
  left: ${e=>e.dir===`rtl`?`4px`:`auto`};
  opacity: 0;
  color: ${j(`textTertiary`)};

  // move actions above content
  z-index: 2;
`,qe=E.div`
  position: relative;
  user-select: none;
  touch-action: none;
  width: 170px;
  height: 180px;
  transition: box-shadow 200ms ease;

  // move above other cards when dragging
  z-index: ${e=>e.$isDragging?1:`inherit`};
  pointer-events: ${e=>e.$isDragging?`none`:`inherit`};

  &: ${A} ${$} {
    opacity: 1;
  }
`,Je=E(R)`
  min-width: 0;
  height: 100%;
`,Ye=E(le)`
  ${ie()}
  display: flex;
  align-items: center;
  gap: 2px;
  color: ${j(`textTertiary`)};
  margin: 0 0 0 -2px;
`,Xe=E(N)`
  position: relative;
  display: block;
  padding: 12px;
  width: 100%;
  height: 100%;
  ${ae(8)}
  cursor: var(--pointer);
  background: ${j(`background`)};
  transition: transform 50ms ease-in-out;
  border: 1px solid ${j(`inputBorder`)};
  border-bottom-width: 2px;
  border-right-width: 2px;

  ${$} {
    opacity: 0;
  }

  // data-state is set by the context menu trigger, so the treatment stays
  // active while the menu is open
  &:${A},
  &:active,
  &:focus,
  &:focus-within,
  &[data-state="open"] {
    transform: ${e=>e.$isDragging?`scale(1.1)`:`scale(1.08)`}
      rotate(-2deg);
    box-shadow: ${e=>e.$isDragging?`0 0 20px rgba(0,0,0,0.2);`:`0 0 10px rgba(0,0,0,0.1)`};
    z-index: 1;

    ${Ge} {
      display: none;
    }

    ${$} {
      opacity: 1;
    }
  }
`,Ze=E.h3`
  margin-top: 0;
  margin-bottom: 0.35em;
  line-height: 22px;
  max-height: 66px; // 3*line-height
  overflow: hidden;

  color: ${j(`text`)};
  font-family: ${j(`fontFamily`)};
  font-weight: 500;
`,Qe=D(Ve),$e=D(function({document:e,pin:t}){let{t:n}=O(),{icon:r,color:i}=e,a=V(t),o=V(e),s=e.displayTitle,c=P(r)===I.Emoji,l=t?.collectionId?o.unpin:a.delete,u=(0,K.useCallback)(async e=>{e.preventDefault(),e.stopPropagation(),await t?.delete()},[t]);return(0,Q.jsx)(ze,{document:e,children:(0,Q.jsxs)(nt,{dir:e.dir,to:{pathname:e.path,state:{title:s}},children:[r?(0,Q.jsx)(F,{value:r,color:i??void 0,initial:e.initial}):(0,Q.jsx)(y,{empty:e.isEmpty}),(0,Q.jsx)(et,{children:c?s.replace(r,``):s}),t&&l&&(0,Q.jsx)(G,{content:n(`Unpin`),children:(0,Q.jsx)(tt,{onClick:u,"aria-label":n(`Unpin`),children:(0,Q.jsx)(Z.CloseIcon,{size:18})})})]})})}),et=E.span`
  ${ie()}
  font-size: 14px;
  font-weight: 500;
  color: ${j(`text`)};
`,tt=E(z)`
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  color: ${j(`textTertiary`)};
  opacity: 0;
  transition: opacity 100ms ease-in-out;

  &:${A},
  &:active {
    color: ${j(`text`)};
  }
`,nt=E(N)`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  height: 24px;
  padding: 0px 4px 0px 2px;
  border-radius: 8px;
  border: 1px solid ${j(`inputBorder`)};
  color: ${j(`textSecondary`)};
  cursor: var(--pointer);
  user-select: none;

  &:${A},
  &:active,
  &:focus-visible {
    background: ${j(`listItemHoverBackground`)};
  }

  &:${A} ${tt},
  &:focus-within ${tt} {
    opacity: 1;
  }
`;function rt({limit:e,pins:t,placeholderCount:n,collapseKey:r,...a}){let{t:o}=O(),{documents:s}=H(),c=ue(),[d,m]=(0,K.useState)(t.map(e=>e.documentId)),h=(0,K.useRef)(!0),[g,v]=he(r?`pins-collapsed-${r}`:`pins-collapsed`,!1),y=!c&&!!r&&(!!d.length||!!n),b=y&&g,x=n&&!d.length&&h.current,S=(0,K.useCallback)(()=>{v(e=>!e)},[v]);(0,K.useEffect)(()=>{m(t.map(e=>e.documentId))},[t]);let C=i(l(f,{activationConstraint:{distance:8}}),l(p,{coordinateGetter:Fe})),w=(0,K.useCallback)(e=>{let{active:n,over:r}=e;r&&n.id!==r.id&&m(e=>{let i=e.indexOf(n.id),a=e.indexOf(r.id),o=t[a]?.index||null,s=t[a+1]?.index||null,c=t[a-1]?.index||null;return t[i].save({index:a===0?(0,Re.default)(null,o):i>a?(0,Re.default)(c,o):(0,Re.default)(o,s)}).catch(()=>m(e)),q(e,i,a)})},[t]);return(0,Q.jsx)(_,{sensors:C,modifiers:[ve],collisionDetection:u,onDragEnd:w,children:(0,Q.jsxs)(ot,{$collapsible:y,$collapsed:b,children:[y&&(0,Q.jsx)(G,{content:o(b?`Expand`:`Collapse`),children:(0,Q.jsx)(at,{$visible:b,onClick:S,"aria-expanded":!b,"aria-label":o(b?`Expand`:`Collapse`),children:(0,Q.jsx)(it,{})})}),b&&(0,Q.jsx)(st,{children:d.map(e=>{let n=s.get(e),r=t.find(t=>t.documentId===e);return n?(0,Q.jsx)($e,{document:n,pin:r},e):null})}),(0,Q.jsx)(ge,{config:{transition:{duration:.2,ease:`easeInOut`}},children:b?null:(0,Q.jsx)(we,{items:d,strategy:Y,children:(0,Q.jsx)(ct,{$flush:y,children:x?Array(n).fill(void 0).map((e,t)=>(0,Q.jsx)(`div`,{style:{width:170,height:180}},t)):(0,Q.jsx)(te,{initial:!1,children:d.map(e=>{let n=s.get(e),r=t.find(t=>t.documentId===e);return h.current=!1,n?(0,Q.jsx)(Qe,{document:n,isDraggable:d.length>1,pin:r,...a},e):null})})})})})]})})}var it=E(Z.CollapseIcon)`
  background: ${j(`background`)};
`,at=E(z)`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
  color: ${j(`textTertiary`)};
  opacity: ${e=>+!!e.$visible};
  transition: opacity 100ms ease-in-out;

  &:${A},
  &:active,
  &:focus-visible {
    color: ${j(`text`)};
    opacity: 1;
  }
`,ot=E.div`
  position: relative;

  // replaces the top margin of the list so the toggle takes no additional space
  padding-top: ${e=>e.$collapsible&&!e.$collapsed?16:0}px;

  ${`&:${A}`} ${at} {
    opacity: 1;
  }
`,st=E(me)`
  ${re()}
  display: flex;
  gap: 8px;
  height: 24px;
  overflow-x: auto;
  margin-bottom: 16px;

  // leave room for the collapse toggle, chips scrolling beneath it fade out
  padding-right: 28px;
  mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
`,ct=E.div`
  display: grid;
  column-gap: 8px;
  row-gap: 12px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: 0;
  list-style: none;
  margin: ${e=>e.$flush?`0`:`16px`} 0 0;

  &:empty {
    display: none;
  }

  ${k(`mobileLarge`)`
    grid-template-columns: repeat(3, minmax(0, 1fr));
  `};

  ${k(`tablet`)`
    grid-template-columns: repeat(4, minmax(0, 1fr));
  `};
`,lt=D(rt);export{lt as t};