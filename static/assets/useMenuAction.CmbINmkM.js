import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t,t as n}from"./vendor-react.Dqadvo43.js";import{a as r,l as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{r as o}from"./mobxreact.esm.DU7OAG4b.js";import{g as s}from"./vendor-es-toolkit.Cx1pY10s.js";import{s as c,t as l}from"./breakpoint.B4tC4E7T.js";import{a as u,o as d}from"./keyboard.jKaqvvxi.js";import{f,l as p,v as m,y as ee}from"./Button.CzFKK27X.js";import{t as h}from"./useTranslation.BGtxQGIs.js";import{t as g}from"./useStores.DXwAR4yJ.js";import{t as _}from"./depths.BSzLF5GV.js";import{s as v,t as te}from"./styles.cFejLbLY.js";import{t as ne}from"./lib.D-LW0i8N.js";import{a as re,b as y,c as ie,d as b,g as x,i as S,l as ae,m as oe,n as C,o as se,p as w,r as ce,s as le,t as T,v as E,y as D}from"./dist.C8Gdxd6H.js";import{a as O,i as ue,n as de,r as fe,t as pe}from"./dist.CRsapysD.js";import{a as k,r as me,t as he}from"./Tooltip.Cokrmf9l.js";import{t as ge}from"./usePrevious.BHWL83Tr.js";import{n as _e}from"./dist.BTRJ-EaT.js";import{r as A}from"./animations.DPKHaCx7.js";import{t as ve}from"./useComputed.D_SwVepw.js";import{n as ye,r as be,t as xe}from"./aria-hidden.A9bhFb8d.js";import{t as Se}from"./Scrollable.UC9DGBVB.js";import{t as Ce}from"./dist.Br3fSz28.js";import{n as we,r as Te,t as Ee}from"./dist.B_LlQLcr.js";import{a as De,i as Oe,n as ke,t as Ae}from"./Drawer.DQnWUtXK.js";import{t as je}from"./events.Br63k2Vy.js";import{t as Me}from"./isTextInput.Dxwdp46i.js";import{t as Ne}from"./useEventListener.DWpPMKe4.js";var j=e(i(),1),M=t(),Pe=Object.defineProperty,N=(e,t)=>Pe(e,`name`,{value:t,configurable:!0}),Fe={LTR:`ltr`,RTL:`rtl`},Ie=[`Enter`,` `],Le=[`ArrowDown`,`PageUp`,`Home`],Re=[`ArrowUp`,`PageDown`,`End`],ze=[...Le,...Re],Be={ltr:[...Ie,`ArrowRight`],rtl:[...Ie,`ArrowLeft`]},Ve={ltr:[`ArrowLeft`],rtl:[`ArrowRight`]},He=`Menu`,[P,Ue,We]=Ce(He),[F,Ge]=D(He,[We,O,Te]),I=O(),Ke=Te(),[qe,L]=F(He),[Je,R]=F(He),Ye=N(e=>{let{__scopeMenu:t,open:n=!1,children:r,dir:i,onOpenChange:a,modal:o=!0}=e,s=I(t),[c,l]=j.useState(null),u=j.useRef(!1),d=b(a),f=_e(i);return j.useEffect(()=>{let e=N(()=>{u.current=!0,document.addEventListener(`pointerdown`,t,{capture:!0,once:!0}),document.addEventListener(`pointermove`,t,{capture:!0,once:!0})},`handleKeyDown`),t=N(()=>u.current=!1,`handlePointer`);return document.addEventListener(`keydown`,e,{capture:!0}),()=>{document.removeEventListener(`keydown`,e,{capture:!0}),document.removeEventListener(`pointerdown`,t,{capture:!0}),document.removeEventListener(`pointermove`,t,{capture:!0})}},[]),j.useEffect(()=>{if(!n)return;let e=N(()=>d(!1),`handleBlur`);return window.addEventListener(`blur`,e),()=>window.removeEventListener(`blur`,e)},[n,d]),(0,M.jsx)(pe,{...s,children:(0,M.jsx)(qe,{scope:t,open:n,onOpenChange:d,content:c,onContentChange:l,children:(0,M.jsx)(Je,{scope:t,onClose:j.useCallback(()=>d(!1),[d]),isUsingKeyboardRef:u,dir:f,modal:o,children:r})})})},`Menu`),Xe=j.forwardRef(N(function(e,t){let{__scopeMenu:n,...r}=e,i=I(n);return(0,M.jsx)(de,{...i,...r,ref:t})},`MenuAnchor`)),Ze=`MenuPortal`,[Qe,$e]=F(Ze,{forceMount:void 0}),et=N(e=>{let{__scopeMenu:t,forceMount:n,children:r,container:i}=e,a=L(Ze,t);return(0,M.jsx)(Qe,{scope:t,forceMount:n,children:(0,M.jsx)(C,{present:n||a.open,children:(0,M.jsx)(ce,{asChild:!0,container:i,children:r})})})},`MenuPortal`),z=`MenuContent`,[tt,nt]=F(z),rt=j.forwardRef(N(function(e,t){let n=$e(z,e.__scopeMenu),{forceMount:r=n.forceMount,...i}=e,a=L(z,e.__scopeMenu),o=R(z,e.__scopeMenu);return(0,M.jsx)(P.Provider,{scope:e.__scopeMenu,children:(0,M.jsx)(C,{present:r||a.open,children:(0,M.jsx)(P.Slot,{scope:e.__scopeMenu,children:o.modal?(0,M.jsx)(it,{...i,ref:t}):(0,M.jsx)(at,{...i,ref:t})})})})},`MenuContent`)),it=j.forwardRef(N(function(e,t){let n=L(z,e.__scopeMenu),r=j.useRef(null),i=y(t,r);return j.useEffect(()=>{let e=r.current;if(e){let t=e.ownerDocument;return xe(new Set([e]),t.body)}},[]),(0,M.jsx)(st,{...e,ref:i,trapFocus:n.open,disableOutsidePointerEvents:n.open,disableOutsideScroll:!0,onFocusOutside:E(e.onFocusOutside,e=>e.preventDefault(),{checkForDefaultPrevented:!1}),onDismiss:()=>n.onOpenChange(!1)})},`MenuRootContentModal`)),at=j.forwardRef(N(function(e,t){let n=L(z,e.__scopeMenu);return(0,M.jsx)(st,{...e,ref:t,trapFocus:!1,disableOutsidePointerEvents:!1,disableOutsideScroll:!1,onDismiss:()=>n.onOpenChange(!1)})},`MenuRootContentNonModal`)),ot=x(`MenuContent.ScrollLock`),st=j.forwardRef(N(function(e,t){let{__scopeMenu:n,loop:r=!1,trapFocus:i,onOpenAutoFocus:a,onCloseAutoFocus:o,disableOutsidePointerEvents:s,onEntryFocus:c,onEscapeKeyDown:l,onPointerDownOutside:u,onFocusOutside:d,onInteractOutside:f,onDismiss:p,disableOutsideScroll:m,...ee}=e,h=L(z,n),g=R(z,n),_=I(n),v=Ke(n),te=Ue(n),[ne,b]=j.useState(null),x=j.useRef(null),[S,oe]=j.useState(null);le(S);let{nodes:C,registry:w}=ie(),ce=!!(i||m),T=y(t,x,h.onContentChange,oe),D=j.useRef(0),O=j.useRef(``),de=j.useRef(0),fe=j.useRef(null),pe=j.useRef(`right`),k=j.useRef(0),me=j.useMemo(()=>m?[x,...C.map(e=>({current:e}))]:[],[x,C,m]),he=m?ye:j.Fragment,ge=m?{as:ot,allowPinchZoom:!0,shards:me}:void 0,_e=N(e=>{let t=O.current+e,n=te().filter(e=>!e.disabled),r=document.activeElement,i=n.find(e=>e.ref.current===r)?.textValue,a=Lt(n.map(e=>e.textValue),t,i),o=n.find(e=>e.textValue===a)?.ref.current;function s(e){O.current=e,window.clearTimeout(D.current),e!==``&&(D.current=window.setTimeout(()=>s(``),1e3))}N(s,`updateSearch`),s(t),o&&setTimeout(()=>o.focus())},`handleTypeaheadSearch`);j.useEffect(()=>()=>window.clearTimeout(D.current),[]),be();let A=j.useCallback(e=>{let t=pe.current;return e.type===`pointerleave`&&e.clientX!==k.current&&(t=e.clientX>k.current?`right`:`left`),t===fe.current?.side&&zt(e,fe.current?.area)},[]);return(0,M.jsx)(tt,{scope:n,searchRef:O,onItemEnter:j.useCallback(e=>{(!h.open||A(e))&&e.preventDefault()},[h.open,A]),onItemLeave:j.useCallback(e=>{h.open&&!A(e)&&(x.current?.focus(),b(null))},[h.open,A]),onTriggerLeave:j.useCallback(e=>{A(e)&&e.preventDefault()},[A]),pointerGraceTimerRef:de,onPointerGraceIntentChange:j.useCallback(e=>{fe.current=e},[]),children:(0,M.jsx)(se,{registry:ce?w:null,children:(0,M.jsx)(he,{...ge,children:(0,M.jsx)(re,{asChild:!0,trapped:i,branches:C,onMountAutoFocus:E(a,e=>{e.preventDefault(),x.current?.focus({preventScroll:!0})}),onUnmountAutoFocus:o,children:(0,M.jsx)(ae,{asChild:!0,disableOutsidePointerEvents:s,onEscapeKeyDown:l,onPointerDownOutside:u,onFocusOutside:d,onInteractOutside:f,onDismiss:p,children:(0,M.jsx)(Ee,{asChild:!0,...v,dir:g.dir,orientation:`vertical`,loop:r,currentTabStopId:ne,onCurrentTabStopIdChange:b,onEntryFocus:E(c,e=>{g.isUsingKeyboardRef.current||e.preventDefault()}),preventScrollOnEntryFocus:!0,children:(0,M.jsx)(ue,{role:`menu`,"aria-orientation":`vertical`,"data-state":Nt(h.open),"data-radix-menu-content":``,dir:g.dir,..._,...ee,ref:T,style:{outline:`none`,...ee.style},onKeyDown:E(ee.onKeyDown,e=>{let t=e.target.closest(`[data-radix-menu-content]`)===e.currentTarget,n=e.ctrlKey||e.altKey||e.metaKey,r=e.key.length===1;t&&(e.key===`Tab`&&e.preventDefault(),!n&&r&&_e(e.key));let i=x.current;if(e.target!==i||!ze.includes(e.key))return;e.preventDefault();let a=te().filter(e=>!e.disabled).map(e=>e.ref.current);Re.includes(e.key)&&a.reverse(),Ft(a)}),onBlur:E(e.onBlur,e=>{e.currentTarget.contains(e.target)||(window.clearTimeout(D.current),O.current=``)}),onPointerMove:E(e.onPointerMove,H(e=>{let t=e.target,n=k.current!==e.clientX;if(e.currentTarget.contains(t)&&n){let t=e.clientX>k.current?`right`:`left`;pe.current=t,k.current=e.clientX}}))})})})})})})})},`MenuContentImpl`)),ct=j.forwardRef(N(function(e,t){let{__scopeMenu:n,...r}=e;return(0,M.jsx)(w.div,{role:`group`,...r,ref:t})},`MenuGroup`)),lt=j.forwardRef(N(function(e,t){let{__scopeMenu:n,...r}=e;return(0,M.jsx)(w.div,{...r,ref:t})},`MenuLabel`)),ut=`MenuItem`,dt=`menu.itemSelect`,ft=j.forwardRef(N(function(e,t){let{disabled:n=!1,onSelect:r,...i}=e,a=j.useRef(null),o=R(ut,e.__scopeMenu),s=nt(ut,e.__scopeMenu),c=y(t,a),l=j.useRef(!1),u=N(()=>{let e=a.current;if(!n&&e){let t=new CustomEvent(dt,{bubbles:!0,cancelable:!0});e.addEventListener(dt,e=>r?.(e),{once:!0}),oe(e,t),t.defaultPrevented?l.current=!1:o.onClose()}},`handleSelect`);return(0,M.jsx)(pt,{...i,ref:c,disabled:n,onClick:E(e.onClick,u),onPointerDown:t=>{e.onPointerDown?.(t),l.current=!0},onPointerUp:E(e.onPointerUp,e=>{l.current||e.currentTarget?.click()}),onKeyDown:E(e.onKeyDown,e=>{n||e.target!==e.currentTarget||(s.searchRef.current===``||e.key!==` `)&&Ie.includes(e.key)&&(e.currentTarget.click(),e.preventDefault())})})},`MenuItem`)),pt=j.forwardRef(N(function(e,t){let{__scopeMenu:n,disabled:r=!1,textValue:i,...a}=e,o=nt(ut,n),s=Ke(n),c=j.useRef(null),l=y(t,c),[u,d]=j.useState(!1),[f,p]=j.useState(``);return j.useEffect(()=>{let e=c.current;e&&p((e.textContent??``).trim())},[a.children]),(0,M.jsx)(P.ItemSlot,{scope:n,disabled:r,textValue:i??f,children:(0,M.jsx)(we,{asChild:!0,...s,focusable:!r,children:(0,M.jsx)(w.div,{role:`menuitem`,"data-highlighted":u?``:void 0,"aria-disabled":r||void 0,"data-disabled":r?``:void 0,...a,ref:l,onPointerMove:E(e.onPointerMove,H(e=>{r?o.onItemLeave(e):(o.onItemEnter(e),e.defaultPrevented||e.currentTarget.focus({preventScroll:!0}))})),onPointerLeave:E(e.onPointerLeave,H(e=>o.onItemLeave(e))),onFocus:E(e.onFocus,()=>d(!0)),onBlur:E(e.onBlur,()=>d(!1))})})})},`MenuItemImpl`)),mt=j.forwardRef(N(function(e,t){let{checked:n=!1,onCheckedChange:r,...i}=e;return(0,M.jsx)(xt,{scope:e.__scopeMenu,checked:n,children:(0,M.jsx)(ft,{role:`menuitemcheckbox`,"aria-checked":V(n)?`mixed`:n,...i,ref:t,"data-state":Pt(n),onSelect:E(i.onSelect,()=>r?.(V(n)?!0:!n),{checkForDefaultPrevented:!1})})})},`MenuCheckboxItem`)),[ht,gt]=F(`MenuRadioGroup`,{value:void 0,onValueChange:N(()=>{},`onValueChange`)}),_t=j.forwardRef(N(function(e,t){let{value:n,onValueChange:r,...i}=e,a=b(r);return(0,M.jsx)(ht,{scope:e.__scopeMenu,value:n,onValueChange:a,children:(0,M.jsx)(ct,{...i,ref:t})})},`MenuRadioGroup`)),vt=`MenuRadioItem`,yt=j.forwardRef(N(function(e,t){let{value:n,...r}=e,i=gt(vt,e.__scopeMenu),a=n===i.value;return(0,M.jsx)(xt,{scope:e.__scopeMenu,checked:a,children:(0,M.jsx)(ft,{role:`menuitemradio`,"aria-checked":a,...r,ref:t,"data-state":Pt(a),onSelect:E(r.onSelect,()=>i.onValueChange?.(n),{checkForDefaultPrevented:!1})})})},`MenuRadioItem`)),bt=`MenuItemIndicator`,[xt,St]=F(bt,{checked:!1}),Ct=j.forwardRef(N(function(e,t){let{__scopeMenu:n,forceMount:r,...i}=e,a=St(bt,n);return(0,M.jsx)(C,{present:r||V(a.checked)||a.checked===!0,children:(0,M.jsx)(w.span,{...i,ref:t,"data-state":Pt(a.checked)})})},`MenuItemIndicator`)),wt=j.forwardRef(N(function(e,t){let{__scopeMenu:n,...r}=e;return(0,M.jsx)(w.div,{role:`separator`,"aria-orientation":`horizontal`,...r,ref:t})},`MenuSeparator`)),Tt=j.forwardRef(N(function(e,t){let{__scopeMenu:n,...r}=e,i=I(n);return(0,M.jsx)(fe,{...i,...r,ref:t})},`MenuArrow`)),Et=`MenuSub`,[Dt,Ot]=F(Et),kt=N(e=>{let{__scopeMenu:t,children:n,open:r=!1,onOpenChange:i}=e,a=L(Et,t),o=I(t),[s,c]=j.useState(null),[l,u]=j.useState(null),d=b(i);return j.useEffect(()=>(a.open===!1&&d(!1),()=>d(!1)),[a.open,d]),(0,M.jsx)(pe,{...o,children:(0,M.jsx)(qe,{scope:t,open:r,onOpenChange:d,content:l,onContentChange:u,children:(0,M.jsx)(Dt,{scope:t,contentId:S(),triggerId:S(),trigger:s,onTriggerChange:c,children:n})})})},`MenuSub`),B=`MenuSubTrigger`,At=j.forwardRef(N(function(e,t){let n=L(B,e.__scopeMenu),r=R(B,e.__scopeMenu),i=Ot(B,e.__scopeMenu),a=nt(B,e.__scopeMenu),o=j.useRef(null),{pointerGraceTimerRef:s,onPointerGraceIntentChange:c}=a,l={__scopeMenu:e.__scopeMenu},u=j.useCallback(()=>{o.current&&window.clearTimeout(o.current),o.current=null},[]);j.useEffect(()=>u,[u]),j.useEffect(()=>{let e=s.current;return()=>{window.clearTimeout(e),c(null)}},[s,c]);let d=y(t,i.onTriggerChange);return(0,M.jsx)(Xe,{asChild:!0,...l,children:(0,M.jsx)(pt,{id:i.triggerId,"aria-haspopup":`menu`,"aria-expanded":n.open,"aria-controls":n.open?i.contentId:void 0,"data-state":Nt(n.open),...e,ref:d,onClick:t=>{e.onClick?.(t),e.disabled||t.defaultPrevented||(t.currentTarget.focus(),n.open||n.onOpenChange(!0))},onPointerMove:E(e.onPointerMove,H(t=>{a.onItemEnter(t),t.defaultPrevented||e.disabled||n.open||o.current||(a.onPointerGraceIntentChange(null),o.current=window.setTimeout(()=>{n.onOpenChange(!0),u()},100))})),onPointerLeave:E(e.onPointerLeave,H(e=>{u();let t=n.content?.getBoundingClientRect();if(t){let r=n.content?.dataset.side,i=r===`right`,o=i?-5:5,c=t[i?`left`:`right`],l=t[i?`right`:`left`];a.onPointerGraceIntentChange({area:[{x:e.clientX+o,y:e.clientY},{x:c,y:t.top},{x:l,y:t.top},{x:l,y:t.bottom},{x:c,y:t.bottom}],side:r}),window.clearTimeout(s.current),s.current=window.setTimeout(()=>a.onPointerGraceIntentChange(null),300)}else{if(a.onTriggerLeave(e),e.defaultPrevented)return;a.onPointerGraceIntentChange(null)}})),onKeyDown:E(e.onKeyDown,t=>{e.disabled||t.target!==t.currentTarget||(a.searchRef.current===``||t.key!==` `)&&Be[r.dir].includes(t.key)&&(n.onOpenChange(!0),n.content?.focus(),t.preventDefault())})})})},`MenuSubTrigger`)),jt=`MenuSubContent`,Mt=j.forwardRef(N(function(e,t){let n=$e(z,e.__scopeMenu),{forceMount:r=n.forceMount,align:i=`start`,...a}=e,o=L(z,e.__scopeMenu),s=R(z,e.__scopeMenu),c=Ot(jt,e.__scopeMenu),l=j.useRef(null),u=y(t,l);return(0,M.jsx)(P.Provider,{scope:e.__scopeMenu,children:(0,M.jsx)(C,{present:r||o.open,children:(0,M.jsx)(P.Slot,{scope:e.__scopeMenu,children:(0,M.jsx)(st,{id:c.contentId,"aria-labelledby":c.triggerId,...a,ref:u,align:i,side:s.dir===Fe.RTL?`left`:`right`,disableOutsidePointerEvents:!1,disableOutsideScroll:!1,trapFocus:!1,onOpenAutoFocus:e=>{s.isUsingKeyboardRef.current&&l.current?.focus(),e.preventDefault()},onCloseAutoFocus:e=>e.preventDefault(),onFocusOutside:E(e.onFocusOutside,e=>{e.target!==c.trigger&&o.onOpenChange(!1)}),onEscapeKeyDown:E(e.onEscapeKeyDown,e=>{s.onClose(),e.preventDefault()}),onKeyDown:E(e.onKeyDown,e=>{let t=e.currentTarget.contains(e.target),n=Ve[s.dir].includes(e.key);t&&n&&(o.onOpenChange(!1),c.trigger?.focus(),e.preventDefault())})})})})})},`MenuSubContent`));function Nt(e){return e?`open`:`closed`}N(Nt,`getOpenState`);function V(e){return e===`indeterminate`}N(V,`isIndeterminate`);function Pt(e){return V(e)?`indeterminate`:e?`checked`:`unchecked`}N(Pt,`getCheckedState`);function Ft(e){let t=document.activeElement;for(let n of e)if(n===t||(n.focus(),document.activeElement!==t))return}N(Ft,`focusFirst`);function It(e,t){return e.map((n,r)=>e[(t+r)%e.length])}N(It,`wrapArray`);function Lt(e,t,n){let r=t.length>1&&Array.from(t).every(e=>e===t[0])?t[0]:t,i=n?e.indexOf(n):-1,a=It(e,Math.max(i,0));r.length===1&&(a=a.filter(e=>e!==n));let o=a.find(e=>e.toLowerCase().startsWith(r.toLowerCase()));return o===n?void 0:o}N(Lt,`getNextMatch`);function Rt(e,t){let{x:n,y:r}=e,i=!1;for(let e=0,a=t.length-1;e<t.length;a=e++){let o=t[e],s=t[a],c=o.x,l=o.y,u=s.x,d=s.y;l>r!=d>r&&n<(u-c)*(r-l)/(d-l)+c&&(i=!i)}return i}N(Rt,`isPointInPolygon`);function zt(e,t){return t?Rt({x:e.clientX,y:e.clientY},t):!1}N(zt,`isPointerInGraceArea`);function H(e){return t=>t.pointerType===`mouse`?e(t):void 0}N(H,`whenMouse`);var Bt=Object.defineProperty,U=(e,t)=>Bt(e,`name`,{value:t,configurable:!0}),Vt=`ContextMenu`,[Ht,Ut]=D(Vt,[Ge]),W=Ge(),[Wt,Gt]=Ht(Vt),Kt=U(e=>{let{__scopeContextMenu:t,children:n,onOpenChange:r,open:i,dir:a,modal:o=!0}=e,s=j.useRef(!1),[c,l]=T({prop:i,defaultProp:!1,onChange:r,caller:Vt}),u=W(t);return(0,M.jsx)(Wt,{scope:t,open:c,onOpenChange:l,modal:o,hasInteractedRef:s,children:(0,M.jsx)(Ye,{...u,dir:a,open:c,onOpenChange:l,modal:o,children:n})})},`ContextMenu`),qt=`ContextMenuTrigger`,Jt=new WeakSet,Yt=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,disabled:r=!1,...i}=e,a=Gt(qt,n),o=W(n),[s,c]=j.useState({x:0,y:0}),l=j.useMemo(()=>({current:{getBoundingClientRect:U(()=>DOMRect.fromRect({width:0,height:0,...s}),`getBoundingClientRect`)}}),[s]),u=j.useRef(0),d=j.useCallback(()=>window.clearTimeout(u.current),[]),f=U(e=>{a.hasInteractedRef.current=!0,c({x:e.clientX,y:e.clientY}),a.onOpenChange(!0)},`handleOpen`);return j.useEffect(()=>d,[d]),j.useEffect(()=>void(r&&d()),[r,d]),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Xe,{...o,virtualRef:l}),(0,M.jsx)(w.span,{"data-state":a.open?`open`:`closed`,"data-disabled":r?``:void 0,...i,ref:t,style:{WebkitTouchCallout:`none`,...e.style},onContextMenu:r?e.onContextMenu:E(e.onContextMenu,e=>{d(),f(e),e.preventDefault()}),onPointerDown:r?e.onPointerDown:E(e.onPointerDown,G(e=>{d(),a.open&&a.onOpenChange(!1),Jt.has(e.nativeEvent)||(Jt.add(e.nativeEvent),u.current=window.setTimeout(()=>f(e),700))})),onPointerMove:r?e.onPointerMove:E(e.onPointerMove,G(d)),onPointerCancel:r?e.onPointerCancel:E(e.onPointerCancel,G(d)),onPointerUp:r?e.onPointerUp:E(e.onPointerUp,G(d))})]})},`ContextMenuTrigger`)),Xt=U(e=>{let{__scopeContextMenu:t,...n}=e,r=W(t);return(0,M.jsx)(et,{...r,...n})},`ContextMenuPortal`),Zt=`ContextMenuContent`,Qt=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=Gt(Zt,n),a=W(n),o=j.useRef(!1);return(0,M.jsx)(rt,{...a,side:`right`,sideOffset:2,align:`start`,...r,ref:t,onCloseAutoFocus:t=>{e.onCloseAutoFocus?.(t),!t.defaultPrevented&&o.current&&t.preventDefault(),o.current=!1},onInteractOutside:t=>{e.onInteractOutside?.(t),!t.defaultPrevented&&!i.modal&&(o.current=!0)},style:{...e.style,"--radix-context-menu-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-context-menu-content-available-width":`var(--radix-popper-available-width)`,"--radix-context-menu-content-available-height":`var(--radix-popper-available-height)`,"--radix-context-menu-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-context-menu-trigger-height":`var(--radix-popper-anchor-height)`}})},`ContextMenuContent`)),$t=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(ct,{...i,...r,ref:t})},`ContextMenuGroup`)),en=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(lt,{...i,...r,ref:t})},`ContextMenuLabel`)),tn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(ft,{...i,...r,ref:t})},`ContextMenuItem`)),nn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(mt,{...i,...r,ref:t})},`ContextMenuCheckboxItem`)),rn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(_t,{...i,...r,ref:t})},`ContextMenuRadioGroup`)),an=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(yt,{...i,...r,ref:t})},`ContextMenuRadioItem`)),on=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(Ct,{...i,...r,ref:t})},`ContextMenuItemIndicator`)),sn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(wt,{...i,...r,ref:t})},`ContextMenuSeparator`)),cn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(Tt,{...i,...r,ref:t})},`ContextMenuArrow`)),ln=`ContextMenuSub`,un=U(e=>{let{__scopeContextMenu:t,children:n,onOpenChange:r,open:i,defaultOpen:a}=e,o=W(t),[s,c]=T({prop:i,defaultProp:a??!1,onChange:r,caller:ln});return(0,M.jsx)(kt,{...o,open:s,onOpenChange:c,children:n})},`ContextMenuSub`),dn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(At,{...i,...r,ref:t})},`ContextMenuSubTrigger`)),fn=j.forwardRef(U(function(e,t){let{__scopeContextMenu:n,...r}=e,i=W(n);return(0,M.jsx)(Mt,{...i,...r,ref:t,style:{...e.style,"--radix-context-menu-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-context-menu-content-available-width":`var(--radix-popper-available-width)`,"--radix-context-menu-content-available-height":`var(--radix-popper-available-height)`,"--radix-context-menu-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-context-menu-trigger-height":`var(--radix-popper-anchor-height)`}})},`ContextMenuSubContent`));function G(e){return t=>t.pointerType===`mouse`?void 0:e(t)}U(G,`whenTouchOrPen`);var pn=Object.defineProperty,K=(e,t)=>pn(e,`name`,{value:t,configurable:!0}),mn=`DropdownMenu`,[hn,gn]=D(mn,[Ge]),q=Ge(),[_n,vn]=hn(mn),yn=K(e=>{let{__scopeDropdownMenu:t,children:n,dir:r,open:i,defaultOpen:a,onOpenChange:o,modal:s=!0}=e,c=q(t),l=j.useRef(null),[u,d]=T({prop:i,defaultProp:a??!1,onChange:o,caller:mn});return(0,M.jsx)(_n,{scope:t,triggerId:S(),triggerRef:l,contentId:S(),open:u,onOpenChange:d,onOpenToggle:j.useCallback(()=>d(e=>!e),[d]),modal:s,children:(0,M.jsx)(Ye,{...c,open:u,onOpenChange:d,dir:r,modal:s,children:n})})},`DropdownMenu`),bn=`DropdownMenuTrigger`,xn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,disabled:r=!1,...i}=e,a=vn(bn,n),o=q(n),s=y(t,a.triggerRef);return(0,M.jsx)(Xe,{asChild:!0,...o,children:(0,M.jsx)(w.button,{type:`button`,id:a.triggerId,"aria-haspopup":`menu`,"aria-expanded":a.open,"aria-controls":a.open?a.contentId:void 0,"data-state":a.open?`open`:`closed`,"data-disabled":r?``:void 0,disabled:r,...i,ref:s,onPointerDown:E(e.onPointerDown,e=>{!r&&e.button===0&&e.ctrlKey===!1&&(a.onOpenToggle(),a.open||e.preventDefault())}),onKeyDown:E(e.onKeyDown,e=>{r||([`Enter`,` `].includes(e.key)&&a.onOpenToggle(),e.key===`ArrowDown`&&a.onOpenChange(!0),[`Enter`,` `,`ArrowDown`].includes(e.key)&&e.preventDefault())})})})},`DropdownMenuTrigger`)),Sn=K(e=>{let{__scopeDropdownMenu:t,...n}=e,r=q(t);return(0,M.jsx)(et,{...r,...n})},`DropdownMenuPortal`),Cn=`DropdownMenuContent`,wn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=vn(Cn,n),a=q(n),o=j.useRef(!1);return(0,M.jsx)(rt,{id:i.contentId,"aria-labelledby":i.triggerId,...a,...r,ref:t,onCloseAutoFocus:E(e.onCloseAutoFocus,e=>{o.current||i.triggerRef.current?.focus(),o.current=!1,e.preventDefault()}),onInteractOutside:E(e.onInteractOutside,e=>{let t=e.detail.originalEvent,n=t.button===0&&t.ctrlKey===!0,r=t.button===2||n;(!i.modal||r)&&(o.current=!0)}),style:{...e.style,"--radix-dropdown-menu-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-dropdown-menu-content-available-width":`var(--radix-popper-available-width)`,"--radix-dropdown-menu-content-available-height":`var(--radix-popper-available-height)`,"--radix-dropdown-menu-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-dropdown-menu-trigger-height":`var(--radix-popper-anchor-height)`}})},`DropdownMenuContent`)),Tn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(ct,{...i,...r,ref:t})},`DropdownMenuGroup`)),En=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(lt,{...i,...r,ref:t})},`DropdownMenuLabel`)),Dn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(ft,{...i,...r,ref:t})},`DropdownMenuItem`)),On=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(mt,{...i,...r,ref:t})},`DropdownMenuCheckboxItem`)),kn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(_t,{...i,...r,ref:t})},`DropdownMenuRadioGroup`)),An=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(yt,{...i,...r,ref:t})},`DropdownMenuRadioItem`)),jn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(Ct,{...i,...r,ref:t})},`DropdownMenuItemIndicator`)),Mn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(wt,{...i,...r,ref:t})},`DropdownMenuSeparator`)),Nn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(Tt,{...i,...r,ref:t})},`DropdownMenuArrow`)),Pn=K(e=>{let{__scopeDropdownMenu:t,children:n,open:r,onOpenChange:i,defaultOpen:a}=e,o=q(t),[s,c]=T({prop:r,defaultProp:a??!1,onChange:i,caller:`DropdownMenuSub`});return(0,M.jsx)(kt,{...o,open:s,onOpenChange:c,children:n})},`DropdownMenuSub`),Fn=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(At,{...i,...r,ref:t})},`DropdownMenuSubTrigger`)),In=j.forwardRef(K(function(e,t){let{__scopeDropdownMenu:n,...r}=e,i=q(n);return(0,M.jsx)(Mt,{...i,...r,ref:t,style:{...e.style,"--radix-dropdown-menu-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-dropdown-menu-content-available-width":`var(--radix-popper-available-width)`,"--radix-dropdown-menu-content-available-height":`var(--radix-popper-available-height)`,"--radix-dropdown-menu-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-dropdown-menu-trigger-height":`var(--radix-popper-anchor-height)`}})},`DropdownMenuSubContent`)),Ln=ne(),Rn=r`
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  min-height: 32px;
  font-size: 16px;
  cursor: var(--pointer);
  user-select: none;
  white-space: nowrap;

  background: none;
  color: ${e=>e.disabled?e.theme.textTertiary:e.theme.textSecondary};

  margin: 0;
  border: 0;
  border-radius: 4px;
  padding: 12px;

  ${e=>e.disabled&&`pointer-events: none;`}

  svg {
    flex-shrink: 0;
    opacity: ${e=>e.disabled?`.5`:1};
  }

  &:focus-visible {
    outline: 0; // Disable default outline on Firefox
  }

  ${e=>e.$active&&!e.disabled&&`
    color: ${e.theme.accentText};
    background: ${e.$dangerous?e.theme.danger:e.theme.accent};
    outline-color: ${e.$dangerous?e.theme.danger:e.theme.accent};
    box-shadow: none;
    cursor: var(--pointer);

    svg:not([data-fixed-color]) {
      color: ${e.theme.accentText};
      fill: ${e.theme.accentText};
    }
  `}

  ${e=>!e.disabled&&`
      &[data-highlighted],
      &[data-state="open"],
      &:focus-visible,
      [data-radix-menu-content]:has([data-menu-filter-input]:focus)
        &[data-menu-filter-highlighted] {
        color: ${e.theme.accentText};
        background: ${e.$dangerous?e.theme.danger:e.theme.accent};
        outline-color: ${e.$dangerous?e.theme.danger:e.theme.accent};
        box-shadow: none;
        cursor: var(--pointer);

        svg:not([data-fixed-color]) {
          color: ${e.theme.accentText};
          fill: ${e.theme.accentText};
        }
      }
  `}

  ${l(`tablet`)`
    padding: 4px 12px;
    font-size: 14px;
  `}
`,zn=a.button`
  ${Rn}
`,Bn=a(n)`
  ${Rn}
`,Vn=a.a`
  ${Rn}
`,Hn=a.div`
  ${Rn}
  // Reserve space for the absolutely-positioned disclosure arrow so long
  // labels truncate before it rather than overlapping.
  padding-inline-end: 32px;
`,Un=a.hr`
  margin: 6px 0;
`,J=a.div`
  ${c()}
  flex-grow: 1;
  display: flex;
  align-items: center;
  gap: 4px;
`,Wn=a.h3`
  font-size: 13px;
  font-weight: 500;
  color: ${v(`sidebarText`)};
  margin: 1em 12px 0.5em;
  user-select: none;

  // Remove the top margin when nothing visible is above the header, except in
  // the mobile drawer, which has less padding.
  ${l(`tablet`)`
    &:first-child:not([role="group"] > *),
    [data-menu-hidden]:first-child + &,
    [role="group"]:first-child > &:first-child,
    [data-menu-hidden]:first-child + [role="group"] > &:first-child {
      margin-top: 0;
    }
  `}
`,Gn=a(Ln.ExpandedIcon)`
  transform: rotate(270deg);
  position: absolute;
  inset-inline-end: 8px;
  color: ${v(`textTertiary`)};

  [dir="rtl"] & {
    transform: rotate(90deg);
  }
`,Kn=a.span`
  width: 24px;
  height: 24px;
  margin-inline-end: 6px;
  margin-inline-start: -4px;
  color: ${v(`textSecondary`)};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`,qn=a.span`
  width: 24px;
  height: 24px;
  margin-inline-end: -6px;
  color: ${v(`textSecondary`)};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`,Y=a.span`
  font-size: 13px;
  color: currentColor;
  opacity: 0.5;
  margin-inline-start: 16px;
  flex-shrink: 0;
`,Jn=a.span`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  font-feature-settings: "cv08", "zero";
  color: currentColor;
  opacity: 0.5;
  margin-inline-start: 16px;
  flex-shrink: 0;
`,Yn=a(Se).attrs(e=>({fadeTo:e.theme.menuBackground,bottomShadow:!0}))`
  z-index: ${_.menu};
  min-width: 180px;
  max-width: 320px;
  min-height: 44px;
  max-height: ${({maxHeight:e=`85vh`,maxHeightVar:t})=>`min(${e}, var(${t}))`};
  font-weight: normal;

  background: ${v(`menuBackground`)};
  box-shadow: ${v(`menuShadow`)};
  ${te(8)}
  // Vertical spacing comes from spacers rather than padding so that the bottom
  // fade, which is confined to the content box, can reach the menu's edge.
  padding: 0 6px;
  outline: none;

  &::before,
  &::after {
    content: "";
    display: block;
    height: 6px;
  }

  transform-origin: ${({transformOriginVar:e})=>`var(${e})`};

  ${({$skipAnimation:e})=>!e&&r`
      &[data-state="open"] {
        animation: ${A} 150ms ease-out;
      }
    `}

  @media print {
    display: none;
  }
`,Xn=(0,j.createContext)({variant:`dropdown`});function Zn({variant:e,children:t}){let n=(0,j.useMemo)(()=>({variant:e}),[e]);return(0,M.jsx)(Xn.Provider,{value:n,children:t})}var X=()=>(0,j.useContext)(Xn),Qn=({children:e,...t})=>{let{variant:n}=X(),r=n===`dropdown`?yn:Kt;return(0,M.jsx)(r,{...t,children:e})},$n=({children:e,...t})=>{let{variant:n}=X(),r=n===`dropdown`?Pn:un;return(0,M.jsx)(r,{...t,children:e})};function er(e){let{variant:t}=X(),{ref:n,children:r,...i}=e,a=t===`dropdown`?xn:Yt;return(0,M.jsx)(a,{ref:n,...i,asChild:!0,children:r})}er.displayName=`MenuTrigger`;function tr(e){let{variant:t}=X(),{ref:n,children:r,maxHeight:i,skipAnimation:a,...o}=e,s=t===`dropdown`?Sn:Xt,c=t===`dropdown`?wn:Qt,l=t===`dropdown`?{sideOffset:4}:{alignOffset:4},u={maxHeightVar:t===`dropdown`?`--radix-dropdown-menu-content-available-height`:`--radix-context-menu-content-available-height`,transformOriginVar:t===`dropdown`?`--radix-dropdown-menu-content-transform-origin`:`--radix-context-menu-content-transform-origin`};return(0,M.jsx)(s,{children:(0,M.jsx)(c,{ref:n,...l,...o,collisionPadding:6,asChild:!0,children:(0,M.jsx)(Yn,{...u,maxHeight:i,$skipAnimation:a,hiddenScrollbars:!0,children:r})})})}tr.displayName=`MenuContent`;function nr(e){let{variant:t}=X(),{ref:n,label:r,icon:i,disabled:a,...o}=e,s=t===`dropdown`?Fn:dn;return(0,M.jsx)(s,{ref:n,...o,asChild:!0,children:(0,M.jsxs)(Hn,{disabled:a,children:[i,(0,M.jsx)(J,{children:r}),(0,M.jsx)(Gn,{})]})})}nr.displayName=`SubMenuTrigger`;function rr(e){let{variant:t}=X(),{ref:n,children:r,...i}=e,a=t===`dropdown`?Sn:Xt,o=t===`dropdown`?In:fn,s={maxHeightVar:t===`dropdown`?`--radix-dropdown-menu-content-available-height`:`--radix-context-menu-content-available-height`,transformOriginVar:t===`dropdown`?`--radix-dropdown-menu-content-transform-origin`:`--radix-context-menu-content-transform-origin`};return(0,M.jsx)(a,{children:(0,M.jsx)(o,{ref:n,...i,collisionPadding:6,asChild:!0,children:(0,M.jsx)(Yn,{...s,hiddenScrollbars:!0,children:r})})})}rr.displayName=`SubMenuContent`;function ir(e){let{variant:t}=X(),{ref:n,label:r,items:i,...a}=e,o=t===`dropdown`?Tn:$t;return(0,M.jsxs)(o,{ref:n,...a,children:[(0,M.jsx)(ur,{children:r}),i]})}ir.displayName=`MenuGroup`;function ar({shortcut:e}){return e?.length?(0,M.jsx)(Jn,{children:e.map((e,t)=>e.split(`+`).flatMap((e,n,r)=>{let i=(0,M.jsx)(`span`,{children:u(e,!0)},`${t}-${n}`);return n<r.length-1&&d?[i,d]:[i]}))}):null}function or(e){let{variant:t}=X(),{ref:n,label:r,icon:i,tooltip:a,disabled:o,selected:s,dangerous:c,shortcut:l,badge:u,onClick:d,...f}=e,p=t===`dropdown`?Dn:tn,m=(0,M.jsx)(p,{ref:n,disabled:o,...f,asChild:!0,children:(0,M.jsxs)(zn,{disabled:o,$dangerous:c,onClick:d,children:[i,(0,M.jsx)(J,{children:r}),u&&(0,M.jsx)(Y,{children:u}),s!==void 0&&(0,M.jsx)(qn,{"aria-hidden":!0,children:s?(0,M.jsx)(Ln.CheckmarkIcon,{size:18}):null}),(0,M.jsx)(ar,{shortcut:l})]})});return a?(0,M.jsx)(he,{content:a,side:`bottom`,children:(0,M.jsx)(`div`,{children:m})}):(0,M.jsx)(M.Fragment,{children:m})}or.displayName=`MenuButton`;function sr(e){let{variant:t}=X(),{ref:n,label:r,icon:i,disabled:a,shortcut:o,badge:s,to:c,...l}=e,u=t===`dropdown`?Dn:tn;return(0,M.jsx)(u,{ref:n,disabled:a,...l,asChild:!0,children:(0,M.jsxs)(Bn,{to:c,disabled:a,children:[i,(0,M.jsx)(J,{children:r}),s&&(0,M.jsx)(Y,{children:s}),(0,M.jsx)(ar,{shortcut:o})]})})}sr.displayName=`MenuInternalLink`;function cr(e){let{variant:t}=X(),{ref:n,label:r,icon:i,disabled:a,shortcut:o,badge:s,href:c,target:l,...u}=e,d=t===`dropdown`?Dn:tn;return(0,M.jsx)(d,{ref:n,disabled:a,...u,asChild:!0,children:(0,M.jsxs)(Vn,{href:c,target:l,disabled:a,children:[i,(0,M.jsx)(J,{children:r}),s&&(0,M.jsx)(Y,{children:s}),(0,M.jsx)(ar,{shortcut:o})]})})}cr.displayName=`MenuExternalLink`;function lr(e){let{variant:t}=X(),{ref:n,...r}=e,i=t===`dropdown`?Mn:sn;return(0,M.jsx)(i,{ref:n,...r,asChild:!0,children:(0,M.jsx)(Un,{})})}lr.displayName=`MenuSeparator`;function ur(e){let{variant:t}=X(),{ref:n,children:r,...i}=e,a=t===`dropdown`?En:en;return(0,M.jsx)(a,{ref:n,...i,asChild:!0,children:(0,M.jsx)(Wn,{children:r})})}ur.displayName=`MenuLabel`;function dr(){let[e,t]=j.useState(),n=j.useRef(null),r=j.useRef(null),i=j.useCallback(()=>{n.current=null,r.current=null,t(void 0)},[]),a=j.useCallback(t=>{let{target:i,currentTarget:a}=t;if(!(i instanceof HTMLElement)||i.closest(`[data-radix-menu-content]`)!==a||Me(i)&&!i.matches(`[role^="menuitem"]`)||i.isContentEditable)return;let o=a.querySelector(`[${vr}]`),s=(t.ctrlKey||t.metaKey||t.altKey)&&!t.getModifierState(`AltGraph`);o&&!s&&(t.key===`ArrowUp`&&e!==void 0&&i===a.querySelector(Z)?(t.preventDefault(),t.stopPropagation(),r.current=hr(a,i),o.focus()):(Array.from(t.key).length===1||t.key===`Backspace`&&e)&&(t.key!==` `||e)&&(t.stopPropagation(),n.current=a,i.matches(Z)&&(r.current=i),e===void 0&&mr(a),o.focus()))},[e]),o=j.useCallback(n=>{e!==void 0&&(n.preventDefault(),t(void 0))},[e]);return j.useEffect(()=>{let t=n.current;if(!t)return;let i=document.activeElement;e!==void 0&&i?.hasAttribute(vr)?r.current=hr(t,r.current):i&&t.contains(i)&&i.getAttribute(`role`)?.startsWith(`menuitem`)||(t.querySelector(Z)??t).focus()},[e]),{query:e,setQuery:t,handleKeyDownCapture:a,handleEscapeKeyDown:o,reset:i}}function fr({query:e,onChange:t}){let{t:n}=h(),r=e!==void 0,i=j.useCallback(e=>{t(e.target.value)},[t]),a=j.useCallback(e=>{if(e.key!==`Tab`&&e.stopPropagation(),e.nativeEvent.isComposing)return;let t=e.currentTarget.closest(`[data-radix-menu-content]`),n=t?Array.from(t.querySelectorAll(Z)):[],r=t?.querySelector(`[${gr}]`)??n[0];e.key===`ArrowDown`?(e.preventDefault(),r?.focus()):e.key===`ArrowUp`?(e.preventDefault(),n[n.length-1]?.focus()):e.key===`Enter`&&(e.preventDefault(),r?.click())},[]);return(0,M.jsx)(yr,{style:r?void 0:k,"data-menu-hidden":r?void 0:``,children:(0,M.jsx)(br,{value:e??``,onChange:i,onKeyDown:a,placeholder:`${n(`Filter`)}…`,"aria-label":n(`Filter`),tabIndex:-1,autoComplete:`off`,spellCheck:!1,[vr]:``})})}function pr(){let{t:e}=h();return(0,M.jsx)(xr,{children:e(`No results`)})}function mr(e){e.style.setProperty(`--menu-filter-width`,getComputedStyle(e).width),e.setAttribute(_r,``);let t=e.closest(`[data-radix-popper-content-wrapper]`);t?.style.transform&&(t.style.setProperty(`--menu-filter-transform`,t.style.transform),t.setAttribute(_r,``))}function hr(e,t){let n=t?.isConnected&&e.contains(t)&&t.matches(Z)?t:e.querySelector(Z);return e.querySelectorAll(`[${gr}]`).forEach(e=>e.removeAttribute(gr)),n?.setAttribute(gr,``),n}var Z=`[role^="menuitem"]:not([data-disabled])`,gr=`data-menu-filter-highlighted`,_r=`data-menu-filter-locked`,vr=`data-menu-filter-input`,yr=a.label`
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  min-height: 40px;
  margin: -6px -6px 6px;
  padding: 8px 18px;
  cursor: text;
  background: ${v(`menuBackground`)};
  border-bottom: 1px solid ${v(`divider`)};

  // Keep the size and position that the menu had before filtering. This rule
  // overrides the inline transform that Radix changes when the menu resizes.
  [data-radix-menu-content][${_r}]:has(&) {
    width: var(--menu-filter-width);
  }

  [data-radix-popper-content-wrapper][${_r}]:has(&) {
    transform: var(--menu-filter-transform) !important;
  }
`,br=a.input`
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: 16px;
  color: ${v(`text`)};

  &::placeholder {
    color: ${v(`placeholder`)};
  }

  ${l(`tablet`)`
    font-size: 14px;
  `}
`,xr=a.div`
  padding: 4px 12px;
  font-size: 14px;
  color: ${v(`textTertiary`)};
`,Sr=()=>{let[e,t]=(0,j.useState)([0,0]),n=(0,j.useMemo)(()=>e=>{t([e.clientX,e.clientY])},[]);return Ne(`mousemove`,n,void 0,{passive:!0}),e},Cr=o(function(e){let{x:t=0,y:n=0,height:r=0,width:i=0}=e.parentRef.current?.getBoundingClientRect()||{},{ui:a}=g(),[o,s]=Sr(),[c,l]=j.useState(!0),u={x:t,y:n,h:r,w:i,mouseX:o,mouseY:s},d=Math.abs(o-t),f=ge(d)??d;return j.useEffect(()=>{d>f?l(!1):d<f&&l(!0)},[d,f]),c?(0,M.jsx)(`div`,{"data-menu-hidden":``,style:{position:`absolute`,top:0,backgroundColor:a.debugSafeArea?`rgba(255,0,0,0.2)`:void 0,right:Tr(u),left:wr(u),height:r,width:Er(u),clipPath:Dr(u)}}):null}),Q=10,wr=({x:e,mouseX:t})=>t>e?void 0:-Math.max(e-t+Q,Q)+`px`,Tr=({x:e,w:t,mouseX:n})=>n>e?-Math.max(n-(e+t)+Q,Q)+`px`:void 0,Er=({x:e,w:t,mouseX:n})=>n>e?Math.max(n-(e+t-Q),Q)+`px`:Math.max(e-n+Q,Q)+`px`,Dr=({x:e,y:t,h:n,mouseX:r,mouseY:i})=>r>e?`polygon(0% 0%, 0% 100%, 100% ${100*(i-t)/n+5}%, 100% ${100*(i-t)/n-Q}%)`:`polygon(100% 0%, 0% ${100*(i-t)/n-Q}%, 0% ${100*(i-t)/n+5}%, 100% 100%)`;function Or(e,t){let n=jr(e),r=(0,j.createRef)(),i=t?.toLocaleLowerCase(),a=n.map((e,t)=>({item:e,index:t})).filter(({item:e})=>!i||Ar(e,i));if(!a.length)return null;let o=n.find(e=>e.type!==`separator`&&e.type!==`heading`&&e.type!==`group`&&e.type!==`custom`&&!!e.icon);return a.map(({item:e,index:t})=>{let n=o?(0,M.jsx)(Kn,{"aria-hidden":!0,children:`icon`in e?e.icon:null}):void 0,a=i&&!kr(e,i)?i:void 0;switch(e.type){case`button`:return(0,M.jsx)(or,{label:e.title,icon:n,disabled:e.disabled,tooltip:e.tooltip,selected:e.selected,dangerous:e.dangerous,shortcut:e.shortcut,badge:e.badge,onClick:e.onClick},`${e.type}-${t}`);case`route`:return(0,M.jsx)(sr,{label:e.title,icon:n,disabled:e.disabled,shortcut:e.shortcut,badge:e.badge,to:e.to},`${e.type}-${t}`);case`link`:return(0,M.jsx)(cr,{label:e.title,icon:n,disabled:e.disabled,shortcut:e.shortcut,badge:e.badge,href:typeof e.href==`string`?e.href:e.href.url,target:typeof e.href==`string`?void 0:e.href.target},`${e.type}-${t}`);case`submenu`:{let i=Or(e.items,a);return i?.length?(0,M.jsxs)($n,{children:[(0,M.jsx)(nr,{label:e.title,icon:n,disabled:e.disabled}),(0,M.jsxs)(rr,{ref:r,onFocusOutside:t=>{e.preventCloseCondition&&e.preventCloseCondition()&&t.preventDefault()},children:[(0,M.jsx)(Cr,{parentRef:r}),i]})]},`${e.type}-${t}`):null}case`group`:{let n=Or(e.items,a);return n?.length?(0,M.jsx)(ir,{label:e.title,items:n},`${e.type}-${t}`):null}case`separator`:return(0,M.jsx)(lr,{},`${e.type}-${t}`);case`custom`:return(0,M.jsx)(`div`,{children:e.content},`${e.type}-${t}`);default:return null}})}function $(e,t,n){let r=jr(e);if(!r.length)return null;let i=r.find(e=>e.type!==`separator`&&e.type!==`heading`&&e.type!==`group`&&e.type!==`custom`&&!!e.icon);return r.map((e,r)=>{let a=i?(0,M.jsx)(Kn,{"aria-hidden":!0,children:`icon`in e?e.icon:null}):void 0;switch(e.type){case`button`:return(0,M.jsxs)(zn,{disabled:e.disabled,$dangerous:e.dangerous,onClick:n=>{t(),e.onClick(n)},children:[a,(0,M.jsx)(J,{children:e.title}),e.badge&&(0,M.jsx)(Y,{children:e.badge}),e.selected!==void 0&&(0,M.jsx)(qn,{"aria-hidden":!0,children:e.selected?(0,M.jsx)(Ln.CheckmarkIcon,{size:18}):null})]},`${e.type}-${r}`);case`route`:return(0,M.jsxs)(Bn,{to:e.to,disabled:e.disabled,onClick:t,children:[a,(0,M.jsx)(J,{children:e.title}),e.badge&&(0,M.jsx)(Y,{children:e.badge})]},`${e.type}-${r}`);case`link`:return(0,M.jsxs)(Vn,{href:typeof e.href==`string`?e.href:e.href.url,target:typeof e.href==`string`?void 0:e.href.target,disabled:e.disabled,onClick:t,children:[a,(0,M.jsx)(J,{children:e.title}),e.badge&&(0,M.jsx)(Y,{children:e.badge})]},`${e.type}-${r}`);case`submenu`:return $(e.items,t,n)?.length?(0,M.jsxs)(zn,{disabled:e.disabled,onClick:()=>{n(e.title)},children:[a,(0,M.jsx)(J,{children:e.title}),(0,M.jsx)(Gn,{})]},`${e.type}-${r}`):null;case`group`:{let i=$(e.items,t,n);return i?.length?(0,M.jsxs)(`div`,{role:`group`,children:[(0,M.jsx)(Wn,{children:e.title}),i]},`${e.type}-${r}`):null}case`separator`:return(0,M.jsx)(Un,{},`${e.type}-${r}`);case`custom`:return(0,M.jsx)(`div`,{children:e.content},`${e.type}-${r}`);default:return null}})}function kr(e,t){return`title`in e&&typeof e.title==`string`&&e.title.toLocaleLowerCase().includes(t)}function Ar(e,t){if(e.visible===!1)return!1;switch(e.type){case`button`:case`route`:case`link`:return kr(e,t);case`submenu`:case`group`:return kr(e,t)||e.items.some(e=>Ar(e,t));default:return!1}}function jr(e){return e.filter(e=>e.visible!==!1&&(e.type!==`group`||jr(e.items).length>0)).reduce((e,t)=>t.type===`separator`&&e[e.length-1]?.type===`separator`?e:[...e,t],[]).filter((e,t,n)=>e.type!==`separator`||t!==0&&t!==n.length-1&&n[t+1]?.type!==`group`)}var Mr=o(function({ref:e,action:t,children:n,align:r=`start`,ariaLabel:i,modal:a=!0,append:o,onOpen:s,onClose:c,...l}){let[u,d]=j.useState(!1),m=me(),h=j.useRef(null),g=p({isMenu:!0}),{query:_,setQuery:v,handleKeyDownCapture:te,handleEscapeKeyDown:ne,reset:re}=dr(),y=ve(()=>u?(typeof t==`function`?t():t).children.map(e=>f(e,g)):[],[u,t,g]),ie=ve(()=>{let e=typeof t==`function`?t():t;return!ee(e.children,g)},[t,g]),b=j.useCallback(e=>{d(e),e?(re(),s?.()):c?.()},[s,c,re]),x=j.useCallback(()=>{h.current&&(h.current.style.pointerEvents=`auto`)},[]),S=j.useCallback(()=>{h.current&&(h.current.style.pointerEvents=`none`)},[]);if(ie&&!o)return null;if(m)return(0,M.jsx)(Nr,{open:u,onOpenChange:b,items:y,trigger:n,ariaLabel:i,append:o});let ae=Or(y,_);return(0,M.jsx)(Zn,{variant:`dropdown`,children:(0,M.jsxs)(Qn,{open:u,onOpenChange:b,modal:a,children:[(0,M.jsx)(er,{ref:e,"aria-label":i,...l,children:n}),(0,M.jsxs)(tr,{align:r,"aria-label":i,onAnimationStart:S,onAnimationEnd:x,onCloseAutoFocus:je,onEscapeKeyDown:ne,onKeyDownCapture:te,children:[(0,M.jsx)(fr,{query:_,onChange:v}),ae??(_?(0,M.jsx)(pr,{}):null),_?null:o]})]})})});function Nr({open:e,onOpenChange:t,items:n,trigger:r,ariaLabel:i,append:a}){let[o,s]=j.useState(),c=j.useRef(null),l=j.useCallback(()=>{c.current&&(c.current.style.pointerEvents=`auto`)},[]),u=j.useCallback(()=>{c.current&&(c.current.style.pointerEvents=`none`)},[]),d=j.useCallback(()=>{t(!1),setTimeout(()=>s(void 0),500)},[t]),f=j.useCallback(e=>{e||s(void 0)},[]),p=$(j.useMemo(()=>!n.length||!o?n:n.find(e=>e.type===`submenu`&&e.title===o).items,[n,o]),d,s);return(0,M.jsxs)(Ae,{open:e,onOpenChange:t,onAnimationEnd:f,children:[(0,M.jsx)(De,{"aria-label":i,asChild:!0,children:r}),(0,M.jsxs)(ke,{ref:c,"aria-label":i,"aria-describedby":void 0,onAnimationStart:u,onAnimationEnd:l,children:[(0,M.jsx)(Oe,{hidden:!0,children:i}),(0,M.jsxs)(Pr,{hiddenScrollbars:!0,children:[p,o?null:a]})]})]})}var Pr=a(Se)`
  max-height: 75vh;
`;function Fr(e){let t=(0,j.useRef)(void 0),n=ge(e);return t.current?(!n||s(e,n)||(t.current=m(e)),t.current):(t.current=m(e),t.current)}export{un as $,jn as A,gn as B,qn as C,wn as D,On as E,Mn as F,$t as G,cn as H,Pn as I,en as J,tn as K,In as L,Sn as M,kn as N,Tn as O,An as P,sn as Q,Fn as R,Un as S,Nn as T,nn as U,Kt as V,Qt as W,rn as X,Xt as Y,an as Z,Yn as _,Cr as a,Kn as b,dr as c,tr as d,fn as et,lr as f,zn as g,X as h,$ as i,En as j,Dn as k,Qn as l,Zn as m,Mr as n,Yt as nt,fr as o,er as p,on as q,Or as r,Ut as rt,pr as s,Fr as t,dn as tt,or as u,Gn as v,yn as w,J as x,Wn as y,xn as z};