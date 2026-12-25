import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t,w as n}from"./vendor-react.Dqadvo43.js";import{a as r,l as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{o,t as s}from"./breakpoint.B4tC4E7T.js";import{n as c,t as l}from"./Button.CzFKK27X.js";import{t as u}from"./depths.BSzLF5GV.js";import{s as d,t as f}from"./styles.cFejLbLY.js";import{t as p}from"./lib.D-LW0i8N.js";import{a as m,b as h,d as g,f as _,g as v,i as y,l as b,n as x,p as S,r as C,t as w,v as T,y as E}from"./dist.C8Gdxd6H.js";import{a as D,i as O,n as k,t as A}from"./dist.CRsapysD.js";import{a as j,o as M,r as N,t as ee}from"./Tooltip.Cokrmf9l.js";import{t as P}from"./Text.CLlrr2w2.js";import{t as F}from"./Text.Dss-IlXm.js";import{t as I}from"./Flex.Bv3wkDiz.js";import{n as L}from"./dist.BTRJ-EaT.js";import{a as R,i as z}from"./animations.DPKHaCx7.js";import{n as B}from"./Input.7WNR2gBa.js";import{n as te,r as ne,t as re}from"./aria-hidden.A9bhFb8d.js";import{t as V}from"./Scrollable.UC9DGBVB.js";import{t as ie}from"./NudeButton.BHRqp1aY.js";import{t as ae}from"./dist.Br3fSz28.js";import{a as oe,i as se,n as ce,t as le}from"./Drawer.DQnWUtXK.js";import{t as ue}from"./math.DnVzcAJI.js";var H=e(i(),1),de=e(n(),1),U=t(),fe=Object.defineProperty,W=(e,t)=>fe(e,`name`,{value:t,configurable:!0}),pe={ItemAligned:`item-aligned`,Popper:`popper`},me={LTR:`ltr`,RTL:`rtl`},he=[` `,`Enter`,`ArrowUp`,`ArrowDown`],ge=[` `,`Enter`],G=`Select`,[K,_e,ve]=ae(G),[q,ye]=E(G,[ve,D]),be=D(),[xe,J]=q(G),[Se,Ce]=q(G);function we(e){let{__scopeSelect:t,children:n,open:r,defaultOpen:i,onOpenChange:a,value:o,defaultValue:s,onValueChange:c,dir:l,name:u,autoComplete:d,disabled:f,required:p,form:m,internal_do_not_use_render:h}=e,g=be(t),[_,v]=H.useState(null),[b,x]=H.useState(null),[S,C]=H.useState(!1),T=L(l),[E,D]=w({prop:r,defaultProp:i??!1,onChange:a,caller:G}),[O,k]=w({prop:o,defaultProp:s,onChange:c,caller:G}),j=H.useRef(null),M=H.useRef(!1),[N,ee]=H.useState(null),P=W(e=>{ee({value:e,hasConsumerStoppedPropagation:M.current}),k(e)},`handleUserSelect`),F=H.useRef(O);H.useEffect(()=>{let e=m?_?.ownerDocument.getElementById(m):_?.form;if(e instanceof HTMLFormElement){let t=W(()=>k(F.current),`reset`);return e.addEventListener(`reset`,t),()=>e.removeEventListener(`reset`,t)}},[m,_,k]);let I=!_||!!m||!!_.closest(`form`),[R,z]=H.useState(new Set),B=y(),te=Array.from(R).map(e=>e.props.value).join(`;`),ne=H.useCallback(e=>{z(t=>new Set(t).add(e))},[]),re=H.useCallback(e=>{z(t=>{let n=new Set(t);return n.delete(e),n})},[]),V={required:p,trigger:_,onTriggerChange:v,valueNode:b,onValueNodeChange:x,valueNodeHasChildren:S,onValueNodeHasChildrenChange:C,contentId:B,value:O,onValueChange:k,hasConsumerStoppedPropagationRef:M,userSelection:N,onUserSelect:P,open:E,onOpenChange:D,dir:T,triggerPointerDownPosRef:j,disabled:f,name:u,autoComplete:d,form:m,nativeOptions:R,nativeSelectKey:te,isFormControl:I};return(0,U.jsx)(A,{...g,children:(0,U.jsx)(xe,{scope:t,...V,children:(0,U.jsx)(K.Provider,{scope:t,children:(0,U.jsx)(Se,{scope:t,onNativeOptionAdd:ne,onNativeOptionRemove:re,children:at(h)?h(V):n})})})})}W(we,`SelectProvider`);var Te=W(e=>{let{__scopeSelect:t,children:n,...r}=e;return(0,U.jsx)(we,{__scopeSelect:t,...r,internal_do_not_use_render:({isFormControl:e})=>(0,U.jsxs)(U.Fragment,{children:[n,e?(0,U.jsx)(it,{__scopeSelect:t}):null]})})},`Select`),Ee=`SelectTrigger`,De=H.forwardRef(W(function(e,t){let{__scopeSelect:n,disabled:r=!1,...i}=e,a=be(n),o=J(Ee,n),s=o.disabled||r,c=h(t,o.onTriggerChange),l=_e(n),u=H.useRef(`touch`),[d,f,p]=ot(e=>{let t=l().filter(e=>!e.disabled),n=st(t,e,t.find(e=>e.value===o.value));n!==void 0&&o.onUserSelect(n.value)}),m=W(e=>{s||(o.onOpenChange(!0),p()),e&&(o.triggerPointerDownPosRef.current={x:Math.round(e.pageX),y:Math.round(e.pageY)})},`handleOpen`);return(0,U.jsx)(k,{asChild:!0,...a,children:(0,U.jsx)(S.button,{type:`button`,role:`combobox`,"aria-controls":o.open?o.contentId:void 0,"aria-expanded":o.open,"aria-required":o.required,"aria-autocomplete":`none`,dir:o.dir,"data-state":o.open?`open`:`closed`,disabled:s,"data-disabled":s?``:void 0,"data-placeholder":$(o.value)?``:void 0,...i,ref:c,onClick:T(i.onClick,e=>{e.currentTarget.focus(),u.current!==`mouse`&&m(e)}),onPointerDown:T(i.onPointerDown,e=>{u.current=e.pointerType;let t=e.target;t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),e.button===0&&e.ctrlKey===!1&&e.pointerType===`mouse`&&(m(e),e.preventDefault())}),onKeyDown:T(i.onKeyDown,e=>{let t=d.current!==``;!(e.ctrlKey||e.altKey||e.metaKey)&&e.key.length===1&&(o.hasConsumerStoppedPropagationRef.current=e.isPropagationStopped(),f(e.key)),t&&e.key===` `||he.includes(e.key)&&(m(),e.preventDefault())})})})},`SelectTrigger`)),Oe=`SelectValue`,ke=H.forwardRef(W(function(e,t){let{__scopeSelect:n,className:r,style:i,children:a,placeholder:o=``,...s}=e,c=J(Oe,n),{onValueNodeHasChildrenChange:l}=c,u=a!==void 0,d=h(t,c.onValueNodeChange);_(()=>{l(u)},[l,u]);let f=$(c.value);return(0,U.jsx)(S.span,{...s,asChild:!f&&s.asChild,ref:d,style:{pointerEvents:`none`},children:(0,U.jsx)(H.Fragment,{children:f?o:a},f?`placeholder`:`value`)})},`SelectValue`)),[Ae,je]=q(`SelectPortal`,{forceMount:void 0}),Me=W(e=>{let{__scopeSelect:t,forceMount:n,...r}=e;return(0,U.jsx)(Ae,{scope:e.__scopeSelect,forceMount:n,children:(0,U.jsx)(C,{asChild:!0,...r})})},`SelectPortal`),Y=`SelectContent`,Ne=H.forwardRef(W(function(e,t){let n=je(Y,e.__scopeSelect),{forceMount:r=n.forceMount,...i}=e,a=J(Y,e.__scopeSelect),[o,s]=H.useState();return _(()=>{s(new DocumentFragment)},[]),(0,U.jsx)(x,{present:r||a.open,children:({present:e})=>e?(0,U.jsx)(Le,{...i,ref:t}):(0,U.jsx)(Pe,{...i,fragment:o})})},`SelectContent`)),Pe=H.forwardRef(W(function(e,t){let{__scopeSelect:n,children:r,fragment:i}=e;return i?de.createPortal((0,U.jsx)(Fe,{scope:n,children:(0,U.jsx)(K.Slot,{scope:n,children:(0,U.jsx)(`div`,{ref:t,children:r})})}),i):null},`SelectContentFragment`)),X=10,[Fe,Z]=q(Y),Ie=v(`SelectContent.RemoveScroll`),Le=H.forwardRef(W(function(e,t){let{__scopeSelect:n}=e,{position:r=pe.ItemAligned,onCloseAutoFocus:i,onEscapeKeyDown:a,onPointerDownOutside:o,side:s,sideOffset:c,align:l,alignOffset:u,arrowPadding:d,collisionBoundary:f,collisionPadding:p,sticky:g,hideWhenDetached:_,avoidCollisions:v,...y}=e,x=J(Y,n),[S,C]=H.useState(null),[w,E]=H.useState(null),D=h(t,C),[O,k]=H.useState(null),[A,j]=H.useState(null),M=_e(n),[N,ee]=H.useState(!1),P=H.useRef(!1),F=H.useRef(!1),I=H.useRef(!1);H.useEffect(()=>{if(S){let e=S.ownerDocument;return re(new Set([S]),e.body)}},[S]),ne();let L=H.useCallback(e=>{let[t,...n]=M().map(e=>e.ref.current),[r]=n.slice(-1),i=document.activeElement;for(let n of e)if(n===i||(n?.scrollIntoView({block:`nearest`}),n===t&&w&&(w.scrollTop=0),n===r&&w&&(w.scrollTop=w.scrollHeight),n?.focus(),document.activeElement!==i))return},[M,w]),R=H.useCallback(()=>L([O,S]),[L,O,S]);H.useEffect(()=>{N&&R()},[N,R]);let{onOpenChange:z,triggerPointerDownPosRef:B}=x;H.useEffect(()=>{if(S){let e={x:0,y:0},t=W(t=>{e={x:Math.abs(Math.round(t.pageX)-(B.current?.x??0)),y:Math.abs(Math.round(t.pageY)-(B.current?.y??0))}},`handlePointerMove`),n=W(n=>{e.x<=10&&e.y<=10?n.preventDefault():n.composedPath().includes(S)||z(!1),document.removeEventListener(`pointermove`,t),B.current=null},`handlePointerUp`);return B.current!==null&&(document.addEventListener(`pointermove`,t),document.addEventListener(`pointerup`,n,{capture:!0,once:!0})),()=>{document.removeEventListener(`pointermove`,t),document.removeEventListener(`pointerup`,n,{capture:!0})}}},[S,z,B]),H.useEffect(()=>{let e=W(()=>z(!1),`close`);return window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e)}},[z]);let[V,ie]=ot(e=>{let t=M().filter(e=>!e.disabled),n=st(t,e,t.find(e=>e.ref.current===document.activeElement));n&&setTimeout(()=>n.ref.current?.focus())}),ae=H.useCallback((e,t,n)=>{let r=!F.current;r&&(F.current=!0);let i=!P.current&&!n;x.value!==void 0&&x.value===t||i?(k(e),i&&(P.current=!0)):r&&k(e)},[x.value]),oe=H.useCallback(()=>S?.focus(),[S]),se=H.useCallback((e,t,n)=>{if(!e)return;let r=!I.current;r&&(I.current=!0);let i=!P.current&&!n;(x.value!==void 0&&x.value===t||i||r)&&j(e)},[x.value]),ce=r===pe.Popper?ze:Re,le=ce===ze?{side:s,sideOffset:c,align:l,alignOffset:u,arrowPadding:d,collisionBoundary:f,collisionPadding:p,sticky:g,hideWhenDetached:_,avoidCollisions:v}:{};return(0,U.jsx)(Fe,{scope:n,content:S,viewport:w,onViewportChange:E,itemRefCallback:ae,selectedItem:O,onItemLeave:oe,itemTextRefCallback:se,focusSelectedItem:R,selectedItemText:A,position:r,isPositioned:N,searchRef:V,children:(0,U.jsx)(te,{as:Ie,allowPinchZoom:!0,children:(0,U.jsx)(m,{asChild:!0,trapped:x.open,onMountAutoFocus:e=>{e.preventDefault()},onUnmountAutoFocus:T(i,e=>{x.trigger?.focus({preventScroll:!0}),e.preventDefault()}),children:(0,U.jsx)(b,{asChild:!0,disableOutsidePointerEvents:!0,onEscapeKeyDown:a,onPointerDownOutside:o,onFocusOutside:e=>e.preventDefault(),onDismiss:()=>x.onOpenChange(!1),children:(0,U.jsx)(ce,{role:`listbox`,id:x.contentId,"data-state":x.open?`open`:`closed`,dir:x.dir,onContextMenu:e=>e.preventDefault(),...y,...le,onPlaced:()=>ee(!0),ref:D,style:{display:`flex`,flexDirection:`column`,outline:`none`,...y.style},onKeyDown:T(y.onKeyDown,e=>{let t=e.ctrlKey||e.altKey||e.metaKey;if(e.key===`Tab`&&e.preventDefault(),!t&&e.key.length===1&&ie(e.key),[`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=M().filter(e=>!e.disabled).map(e=>e.ref.current);if([`ArrowUp`,`End`].includes(e.key)&&(t=t.slice().reverse()),[`ArrowUp`,`ArrowDown`].includes(e.key)){let n=e.target,r=t.indexOf(n);t=t.slice(r+1)}setTimeout(()=>L(t)),e.preventDefault()}})})})})})})},`SelectContentImpl`)),Re=H.forwardRef(W(function(e,t){let{__scopeSelect:n,onPlaced:r,...i}=e,a=J(Y,n),o=Z(Y,n),[s,c]=H.useState(null),[l,u]=H.useState(null),d=h(t,u),f=_e(n),p=H.useRef(!1),m=H.useRef(!0),{viewport:g,selectedItem:v,selectedItemText:y,focusSelectedItem:b}=o,x=H.useCallback(()=>{if(a.trigger&&a.valueNode&&s&&l&&g&&v&&y){let e=a.trigger.getBoundingClientRect(),t=l.getBoundingClientRect(),n=a.valueNode.getBoundingClientRect(),i=y.getBoundingClientRect();if(a.dir!==me.RTL){let r=i.left-t.left,a=n.left-r,o=e.left-a,c=e.width+o,l=Math.max(c,t.width),u=window.innerWidth-X,d=ue(a,[X,Math.max(X,u-l)]);s.style.minWidth=c+`px`,s.style.left=d+`px`}else{let r=t.right-i.right,a=window.innerWidth-n.right-r,o=window.innerWidth-e.right-a,c=e.width+o,l=Math.max(c,t.width),u=window.innerWidth-X,d=ue(a,[X,Math.max(X,u-l)]);s.style.minWidth=c+`px`,s.style.right=d+`px`}let o=f(),c=window.innerHeight-X*2,u=g.scrollHeight,d=window.getComputedStyle(l),m=parseInt(d.borderTopWidth,10),h=parseInt(d.paddingTop,10),_=parseInt(d.borderBottomWidth,10),b=parseInt(d.paddingBottom,10),x=m+h+u+b+_,S=Math.min(v.offsetHeight*5,x),C=window.getComputedStyle(g),w=parseInt(C.paddingTop,10),T=parseInt(C.paddingBottom,10),E=e.top+e.height/2-X,D=c-E,O=v.offsetHeight/2,k=v.offsetTop+O,A=m+h+k,j=x-A;if(A<=E){let e=o.length>0&&v===o[o.length-1].ref.current;s.style.bottom=`0px`;let t=l.clientHeight-g.offsetTop-g.offsetHeight,n=A+Math.max(D,O+(e?T:0)+t+_);s.style.height=n+`px`}else{let e=o.length>0&&v===o[0].ref.current;s.style.top=`0px`;let t=Math.max(E,m+g.offsetTop+(e?w:0)+O)+j;s.style.height=t+`px`,g.scrollTop=A-E+g.offsetTop}s.style.margin=`${X}px 0`,s.style.minHeight=S+`px`,s.style.maxHeight=c+`px`,r?.(),requestAnimationFrame(()=>p.current=!0)}},[f,a.trigger,a.valueNode,s,l,g,v,y,a.dir,r]);_(()=>x(),[x]);let[C,w]=H.useState();_(()=>{l&&w(window.getComputedStyle(l).zIndex)},[l]);let T=H.useCallback(e=>{e&&m.current===!0&&(x(),b?.(),m.current=!1)},[x,b]);return(0,U.jsx)(Be,{scope:n,contentWrapper:s,shouldExpandOnScrollRef:p,onScrollButtonChange:T,children:(0,U.jsx)(`div`,{ref:c,style:{display:`flex`,flexDirection:`column`,position:`fixed`,zIndex:C},children:(0,U.jsx)(S.div,{...i,ref:d,style:{boxSizing:`border-box`,maxHeight:`100%`,...i.style}})})})},`SelectItemAlignedPosition`)),ze=H.forwardRef(W(function(e,t){let{__scopeSelect:n,align:r=`start`,collisionPadding:i=X,...a}=e,o=be(n);return(0,U.jsx)(O,{...o,...a,ref:t,align:r,collisionPadding:i,style:{boxSizing:`border-box`,...a.style,"--radix-select-content-transform-origin":`var(--radix-popper-transform-origin)`,"--radix-select-content-available-width":`var(--radix-popper-available-width)`,"--radix-select-content-available-height":`var(--radix-popper-available-height)`,"--radix-select-trigger-width":`var(--radix-popper-anchor-width)`,"--radix-select-trigger-height":`var(--radix-popper-anchor-height)`}})},`SelectPopperPosition`)),[Be,Ve]=q(Y,{}),He=`SelectViewport`,Ue=H.forwardRef(W(function(e,t){let{__scopeSelect:n,nonce:r,...i}=e,a=Z(He,n),o=Ve(He,n),s=h(t,a.onViewportChange),c=H.useRef(0);return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`style`,{dangerouslySetInnerHTML:{__html:`[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}`},nonce:r}),(0,U.jsx)(K.Slot,{scope:n,children:(0,U.jsx)(S.div,{"data-radix-select-viewport":``,role:`presentation`,...i,ref:s,style:{position:`relative`,flex:1,overflowX:`hidden`,overflowY:`auto`,...i.style},onScroll:T(i.onScroll,e=>{let t=e.currentTarget,{contentWrapper:n,shouldExpandOnScrollRef:r}=o;if(r?.current&&n){let e=Math.abs(c.current-t.scrollTop);if(e>0){let r=window.innerHeight-X*2,i=parseFloat(n.style.minHeight),a=parseFloat(n.style.height),o=Math.max(i,a);if(o<r){let i=o+e,a=Math.min(r,i),s=i-a;n.style.height=a+`px`,n.style.bottom===`0px`&&(t.scrollTop=s>0?s:0,n.style.justifyContent=`flex-end`)}}}c.current=t.scrollTop})})})]})},`SelectViewport`)),[We,Ge]=q(`SelectGroup`),Ke=H.forwardRef(W(function(e,t){let{__scopeSelect:n,...r}=e,i=y();return(0,U.jsx)(We,{scope:n,id:i,children:(0,U.jsx)(S.div,{role:`group`,"aria-labelledby":i,...r,ref:t})})},`SelectGroup`)),qe=`SelectLabel`,Je=H.forwardRef(W(function(e,t){let{__scopeSelect:n,...r}=e,i=Ge(qe,n);return(0,U.jsx)(S.div,{id:i.id,...r,ref:t})},`SelectLabel`)),Ye=`SelectItem`,[Xe,Ze]=q(Ye),Qe=H.forwardRef(W(function(e,t){let{__scopeSelect:n,value:r,disabled:i=!1,textValue:a,...o}=e,s=J(Ye,n),c=Z(Ye,n),l=s.value===r,[u,d]=H.useState(a??``),[f,p]=H.useState(!1),m=g(e=>c.itemRefCallback?.(e,r,i)),_=h(t,m),v=y(),b=H.useRef(`touch`);function x(e){s.hasConsumerStoppedPropagationRef.current=e.isPropagationStopped(),s.onUserSelect(r),s.onOpenChange(!1)}return W(x,`handleSelect`),(0,U.jsx)(Xe,{scope:n,value:r,disabled:i,textId:v,isSelected:l,onItemTextChange:H.useCallback(e=>{d(t=>t||(e?.textContent??``).trim())},[]),children:(0,U.jsx)(K.ItemSlot,{scope:n,value:r,disabled:i,textValue:u,children:(0,U.jsx)(S.div,{role:`option`,"aria-labelledby":v,"data-highlighted":f?``:void 0,"aria-selected":l&&f,"data-state":l?`checked`:`unchecked`,"aria-disabled":i||void 0,"data-disabled":i?``:void 0,tabIndex:i?void 0:-1,...o,ref:_,onFocus:T(o.onFocus,()=>p(!0)),onBlur:T(o.onBlur,()=>p(!1)),onClick:T(o.onClick,e=>{i||b.current!==`mouse`&&x(e)}),onPointerUp:T(o.onPointerUp,e=>{i||b.current===`mouse`&&x(e)}),onPointerDown:T(o.onPointerDown,e=>{b.current=e.pointerType}),onPointerMove:T(o.onPointerMove,e=>{b.current=e.pointerType,i?c.onItemLeave?.():b.current===`mouse`&&e.currentTarget.focus({preventScroll:!0})}),onPointerLeave:T(o.onPointerLeave,e=>{e.currentTarget===document.activeElement&&c.onItemLeave?.()}),onKeyDown:T(o.onKeyDown,e=>{i||e.target!==e.currentTarget||(c.searchRef?.current===``||e.key!==` `)&&(ge.includes(e.key)&&x(e),e.key===` `&&e.preventDefault())})})})})},`SelectItem`)),Q=`SelectItemText`,$e=H.forwardRef(W(function(e,t){let{__scopeSelect:n,className:r,style:i,...a}=e,o=J(Q,n),s=Z(Q,n),c=Ze(Q,n),l=Ce(Q,n),[u,d]=H.useState(null),f=g(e=>s.itemTextRefCallback?.(e,c.value,c.disabled)),p=h(t,d,c.onItemTextChange,f),m=u?.textContent,v=H.useMemo(()=>(0,U.jsx)(`option`,{value:c.value,disabled:c.disabled,children:m},c.value),[c.disabled,c.value,m]),{onNativeOptionAdd:y,onNativeOptionRemove:b}=l;return _(()=>(y(v),()=>b(v)),[y,b,v]),(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(S.span,{id:c.textId,...a,ref:p}),c.isSelected&&o.valueNode&&!o.valueNodeHasChildren&&!$(o.value)?de.createPortal(a.children,o.valueNode):null]})},`SelectItemText`)),et=`SelectItemIndicator`,tt=H.forwardRef(W(function(e,t){let{__scopeSelect:n,...r}=e;return Ze(et,n).isSelected?(0,U.jsx)(S.span,{"aria-hidden":!0,...r,ref:t}):null},`SelectItemIndicator`)),nt=H.forwardRef(W(function(e,t){let{__scopeSelect:n,...r}=e;return(0,U.jsx)(S.div,{"aria-hidden":!0,...r,ref:t})},`SelectSeparator`)),rt=`SelectBubbleInput`,it=H.forwardRef(W(function({__scopeSelect:e,...t},n){let r=J(rt,e),{value:i,onValueChange:a,required:o,disabled:s,name:c,autoComplete:l,form:u,userSelection:d}=r,{nativeOptions:f,nativeSelectKey:p}=r,m=H.useRef(null),g=h(n,m),_=i??``,v=H.useRef(_),y=H.useRef(d),b=H.useRef(!1),x=Array.from(f).some(e=>(e.props.value??``)===``);return H.useEffect(()=>{let e=m.current;if(!e)return;let t=window.HTMLSelectElement.prototype,n=Object.getOwnPropertyDescriptor(t,`value`).set,r=d!==null&&d!==y.current;y.current=d;let i=v.current!==_;v.current=_;let a=r&&i;if(r&&!i&&d.value!==_&&!d.hasConsumerStoppedPropagation&&n){b.current=!0;try{n.call(e,d.value),e.dispatchEvent(new Event(`change`,{bubbles:!0}))}finally{b.current=!1,n.call(e,_)}return}let o=a&&!d.hasConsumerStoppedPropagation;if(i&&n){let t=new Event(`change`,{bubbles:o});n.call(e,_),e.dispatchEvent(t)}},[_,d]),(0,U.jsxs)(S.select,{"aria-hidden":!0,required:o,tabIndex:-1,name:c,autoComplete:l,disabled:s,form:u,onChange:e=>{b.current||a(e.target.value)},...t,style:{...j,...t.style},ref:g,defaultValue:_,children:[$(i)&&!x?(0,U.jsx)(`option`,{value:``}):null,Array.from(f)]},p)},`SelectBubbleInput`));function at(e){return typeof e==`function`}W(at,`isFunction`);function $(e){return e===``||e===void 0}W($,`shouldShowPlaceholder`);function ot(e){let t=g(e),n=H.useRef(``),r=H.useRef(0),i=H.useCallback(e=>{let i=n.current+e;t(i);function a(e){n.current=e,window.clearTimeout(r.current),e!==``&&(r.current=window.setTimeout(()=>a(``),1e3))}W(a,`updateSearch`),a(i)},[t]),a=H.useCallback(()=>{n.current=``,window.clearTimeout(r.current)},[]);return H.useEffect(()=>()=>window.clearTimeout(r.current),[]),[n,i,a]}W(ot,`useTypeaheadSearch`);function st(e,t,n){let r=t.length>1&&Array.from(t).every(e=>e===t[0])?t[0]:t,i=n?e.indexOf(n):-1,a=ct(e,Math.max(i,0));r.length===1&&(a=a.filter(e=>e!==n));let o=a.find(e=>e.textValue.toLowerCase().startsWith(r.toLowerCase()));return o===n?void 0:o}W(st,`findNextItem`);function ct(e,t){return e.map((n,r)=>e[(t+r)%e.length])}W(ct,`wrapArray`);var lt=p();function ut(e){let{ref:t,children:n,...r}=e;return(0,U.jsxs)(mt,{ref:t,justify:`space-between`,align:`center`,gap:8,...r,children:[n,(0,U.jsx)(ft,{})]})}function dt({ref:e,...t}){return(0,U.jsx)(ht,{ref:e,...t,children:(0,U.jsx)(lt.CheckmarkIcon,{})})}var ft=a.div`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`,pt=a(l)`
  display: block;
  font-weight: normal;
  text-transform: none;
  width: 100%;
  cursor: var(--pointer);

  &:hover:not(:disabled) {
    background: ${d(`buttonNeutralBackground`)};
  }

  &:focus-visible {
    outline: none;
  }

  ${e=>e.$nude&&r`
      border-color: transparent;
      box-shadow: none;
    `}

  ${c} {
    line-height: 28px;
    padding-inline-start: 12px;
    padding-inline-end: 4px;
  }

  svg {
    justify-self: flex-end;
    margin-inline-start: auto;
  }

  &[data-placeholder=""] {
    color: ${d(`placeholder`)};
  }
`,mt=a(I)`
  position: relative;
  width: 100%;
  font-size: 16px;
  cursor: var(--pointer);
  color: ${d(`textSecondary`)};
  background: none;
  margin: 0;
  padding: 12px;
  border: 0;
  border-radius: 4px;
  outline: 0;
  user-select: none;
  white-space: nowrap;

  svg {
    flex-shrink: 0;
  }

  @media (hover: hover) {
    &:hover,
    &:focus {
      color: ${d(`accentText`)};
      background: ${d(`accent`)};

      svg {
        color: ${d(`accentText`)};
        fill: ${d(`accentText`)};
      }

      ${F} {
        color: ${e=>o(.5,e.theme.accentText)};
      }
    }
  }

  &[data-state="checked"] {
    ${ft} {
      display: none;
    }
  }

  ${s(`tablet`)`
    font-size: 14px;
    padding: 4px;
    padding-inline-start: 8px;
  `}
`,ht=a.span`
  width: 24px;
  height: 24px;
`,gt=Te;function _t(e){let{ref:t,placeholder:n,children:r,nude:i,displayValue:a,...o}=e;return(0,U.jsx)(De,{ref:t,asChild:!0,children:(0,U.jsx)(pt,{neutral:!0,disclosure:!0,$nude:i,...o,children:a===void 0?(0,U.jsx)(ke,{placeholder:n}):(0,U.jsx)(U.Fragment,{children:a})})})}_t.displayName=De.displayName;function vt(e){let{ref:t,children:n,...r}=e;return(0,U.jsx)(Me,{children:(0,U.jsx)(wt,{ref:t,position:`popper`,...r,children:(0,U.jsx)(Ue,{style:{overscrollBehavior:`none`},children:n})})})}vt.displayName=Ne.displayName;function yt(e){let{ref:t,children:n,...r}=e;return(0,U.jsx)(Qe,{ref:t,...r,asChild:!0,children:(0,U.jsxs)(ut,{children:[(0,U.jsx)($e,{children:n}),(0,U.jsx)(tt,{asChild:!0,children:(0,U.jsx)(dt,{})})]})})}yt.displayName=Qe.displayName;function bt({ref:e,...t}){return(0,U.jsx)(nt,{ref:e,asChild:!0,children:(0,U.jsx)(xt,{...t})})}bt.displayName=nt.displayName;var xt=a.hr`
  margin: 6px 0;
`;function St({ref:e,children:t}){return(0,U.jsx)(Ke,{children:(0,U.jsx)(Je,{asChild:!0,children:(0,U.jsx)(Ct,{ref:e,children:t})})})}St.displayName=`InputSelectHeading`;var Ct=a(P).attrs({type:`tertiary`,size:`xsmall`,weight:`bold`})`
  display: block;
  padding-block: 8px 4px;
  padding-inline: 8px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,wt=a(Ne)`
  z-index: ${u.menu};
  min-width: var(--radix-select-trigger-width);
  max-width: 400px;
  min-height: 44px;
  max-height: 350px;

  padding: 4px;
  ${f(8)}
  background: ${d(`menuBackground`)};
  box-shadow: ${d(`menuShadow`)};
  transform-origin: 50% 0;

  &[data-side="bottom"] {
    animation: ${z} 200ms ease;
  }

  &[data-side="top"] {
    animation: ${R} 200ms ease;
  }

  @media print {
    display: none;
  }
`;function Tt(e){let{ref:t,options:n,value:r,onChange:i,label:a,labelHidden:o,short:s,help:c,displayValue:l,onCloseAutoFocus:u,...d}=e,[f,p]=H.useState(r),[m,h]=H.useState(!1),g=H.useRef(null),_=N(),v=`Select a ${a.toLowerCase()}`,y=n.some(e=>e.type===`item`&&!!e.icon),b=H.useMemo(()=>f?n.find(e=>e.type===`item`&&e.value===f):void 0,[f,n]),x=l?l(b):void 0,S=H.useCallback((e,t)=>e.type===`separator`?(0,U.jsx)(bt,{},`separator-${t}`):e.type===`heading`?(0,U.jsx)(St,{children:e.label},`heading-${e.label}`):(0,U.jsx)(yt,{value:e.value,children:(0,U.jsx)(Ot,{option:e,optionsHaveIcon:y})},e.value),[y]),C=H.useCallback(async e=>{p(e),i(e)},[i,p]),w=H.useCallback(()=>{g.current&&(g.current.style.pointerEvents=`auto`)},[]),T=H.useCallback(()=>{g.current&&(g.current.style.pointerEvents=`none`)},[]);return H.useEffect(()=>{p(r)},[r]),_?(0,U.jsx)(Et,{ref:t,...e,value:f,onChange:C,placeholder:v,optionsHaveIcon:y,resolvedDisplayValue:x}):(0,U.jsxs)(kt,{short:s,children:[(0,U.jsx)(Dt,{text:a,hidden:o??!1,help:c}),(0,U.jsxs)(gt,{open:m,onOpenChange:h,value:f??void 0,onValueChange:C,children:[(0,U.jsx)(_t,{ref:t,placeholder:v,displayValue:x,...d}),(0,U.jsx)(vt,{ref:g,"aria-label":a,onAnimationStart:T,onAnimationEnd:w,onCloseAutoFocus:u,children:n.map(S)})]})]})}function Et(e){let{ref:t,options:n,value:r,onChange:i,label:a,labelHidden:o,disabled:s,short:c,placeholder:l,optionsHaveIcon:u,displayValue:d,resolvedDisplayValue:f,onCloseAutoFocus:p,...m}=e,[h,g]=H.useState(!1),_=H.useRef(null),v=H.useMemo(()=>r?n.find(e=>e.type===`item`&&e.value===r):void 0,[r,n]),y=H.useCallback(async e=>{g(!1),i(e)},[i]),b=H.useCallback((e,t)=>{if(e.type===`separator`)return(0,U.jsx)(bt,{},`separator-${t}`);if(e.type===`heading`)return(0,U.jsx)(St,{children:e.label},`heading-${e.label}`);let n=e===v;return(0,U.jsxs)(ut,{onClick:()=>y(e.value),"data-state":n?`checked`:`unchecked`,children:[(0,U.jsx)(Ot,{option:e,optionsHaveIcon:u}),n&&(0,U.jsx)(dt,{})]},e.value)},[y,v,u]),x=H.useCallback(()=>{_.current&&(_.current.style.pointerEvents=`auto`)},[]),S=H.useCallback(()=>{_.current&&(_.current.style.pointerEvents=`none`)},[]);return(0,U.jsxs)(kt,{children:[(0,U.jsx)(Dt,{text:a,hidden:o??!1}),(0,U.jsxs)(le,{open:h,onOpenChange:g,children:[(0,U.jsx)(oe,{asChild:!0,children:(0,U.jsx)(pt,{ref:t,...m,neutral:!0,disclosure:!0,"data-placeholder":!v&&``,children:f===void 0?v?(0,U.jsx)(Ot,{option:v,optionsHaveIcon:u}):(0,U.jsx)(U.Fragment,{children:l}):f})}),(0,U.jsxs)(ce,{ref:_,"aria-label":a,onAnimationStart:S,onAnimationEnd:x,onCloseAutoFocus:p,children:[(0,U.jsx)(se,{hidden:!a,children:a}),(0,U.jsx)(Nt,{hiddenScrollbars:!0,children:n.map(b)})]})]})]})}Et.displayName=`InputSelect`;function Dt({text:e,hidden:t,help:n}){let r=(0,U.jsxs)(I,{align:`center`,gap:2,style:{marginBottom:`4px`},children:[(0,U.jsx)(B,{style:{paddingBottom:0},children:e}),n?(0,U.jsx)(ee,{content:n,children:(0,U.jsx)(Pt,{size:18,children:(0,U.jsx)(lt.QuestionMarkIcon,{size:18})})}):null]});return t?(0,U.jsx)(M,{children:r}):r}function Ot({option:e,optionsHaveIcon:t}){let n=t?e.icon?(0,U.jsx)(jt,{children:e.icon}):(0,U.jsx)(Mt,{}):null;return(0,U.jsxs)(At,{align:`center`,children:[n,e.label,e.description&&(0,U.jsxs)(U.Fragment,{children:[`\xA0`,(0,U.jsxs)(F,{type:`tertiary`,size:`small`,ellipsis:!0,children:[`– `,e.description]})]})]})}var kt=a.label`
  display: block;
  max-width: ${e=>e.short?`350px`:`100%`};
`,At=a(I)`
  min-height: 24px;
`,jt=a.span`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  margin-inline-start: -4px;
  margin-inline-end: 4px;
  overflow: hidden;
  flex-shrink: 0;
`,Mt=a.div`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`,Nt=a(V)`
  max-height: 75vh;
`,Pt=a(ie)`
  color: ${d(`textSecondary`)};

  &:hover,
  &[aria-expanded="true"] {
    background: none !important;
  }
`;export{Tt as t};