import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{a as t,l as n,o as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{o,s}from"./styles.cFejLbLY.js";import{r as c}from"./Tooltip.Cokrmf9l.js";import{a as l,n as u,r as d,t as f}from"./Drawer.DQnWUtXK.js";import{i as p,r as m,t as h}from"./Popover.Bbfl2oyG.js";import{t as g}from"./NudeButton.BHRqp1aY.js";import{T as _}from"./vendor-react.Dqadvo43.js";import{t as v}from"./copy-to-clipboard.BkbV7QVY.js";import{t as y}from"./lib.D-LW0i8N.js";import{r as ee}from"./breakpoint.B4tC4E7T.js";import{t as te}from"./EventBoundary.ByJ3oIDY.js";var b=e(n()),x=_();function S({color:e,active:t=!1,size:n=24,ref:r,...i}){return(0,x.jsx)(re,{$active:t,$size:n,...i,style:{"--color":e,...i.style},ref:r,children:(0,x.jsx)(C,{})})}var ne=t`2px solid var(--color, ${s(`textTertiary`)})`,C=i.span`
  width: 10px;
  height: 5px;
  border-left: 2px solid white;
  border-bottom: 2px solid white;
  transform: translateY(-25%) rotate(-45deg);
`,re=i(g)`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  width: ${({$size:e})=>e}px;
  height: ${({$size:e})=>e}px;
  border-radius: 50%;
  background: var(
    --color,
    linear-gradient(135deg, #ff5858 0%, #fbcc34 50%, #00c6ff 100%)
  );

  outline-offset: 1px;
  outline: ${({$active:e})=>e?ne:`none`};

  &: ${o} {
    outline: ${ne} !important;
  }

  & ${C} {
    display: ${({$active:e})=>e?`block`:`none`};
  }
`,w=y(),ie=e(v());function T(){return(T=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}function E(e,t){if(e==null)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)t.indexOf(n=a[r])>=0||(i[n]=e[n]);return i}function D(e){var t=(0,b.useRef)(e),n=(0,b.useRef)(function(e){t.current&&t.current(e)});return t.current=e,n.current}var O=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=1),e>n?n:e<t?t:e},k=function(e){return`touches`in e},A=function(e){return e&&e.ownerDocument.defaultView||self},j=function(e,t,n){var r=e.getBoundingClientRect(),i=k(t)?function(e,t){for(var n=0;n<e.length;n++)if(e[n].identifier===t)return e[n];return e[0]}(t.touches,n):t;return{left:O((i.pageX-(r.left+A(e).pageXOffset))/r.width),top:O((i.pageY-(r.top+A(e).pageYOffset))/r.height)}},M=function(e){!k(e)&&e.preventDefault()},N=b.memo(function(e){var t=e.onMove,n=e.onKey,r=e.onEnd,i=E(e,[`onMove`,`onKey`,`onEnd`]),a=(0,b.useRef)(null),o=D(t),s=D(n),c=D(r),l=(0,b.useRef)(null),u=(0,b.useMemo)(function(){var e=!1,t=0,n=function(e){k(e)&&(t=Date.now()),M(e),(k(e)?e.touches.length>0:e.buttons>0)&&a.current?o(j(a.current,e,l.current)):(i(!1),c())},r=function(){e&&(t=Date.now()),i(!1),c()};function i(t){var i=A(a.current),o=t?i.addEventListener:i.removeEventListener;o(e?`touchmove`:`mousemove`,n),o(e?`touchend`:`mouseup`,r),e&&o(`touchcancel`,r)}return[function(n){var r=n.nativeEvent,s=a.current;if(s&&(k(r)||!(r.button||Date.now()-t<800))){if(M(r),i(!1),e=k(r),k(r)){t=Date.now();var c=r.changedTouches||[];c.length&&(l.current=c[0].identifier)}s.focus(),i(!0),o(j(s,r,l.current))}},function(e){var t=e.which||e.keyCode;t<37||t>40||(e.preventDefault(),s({left:t===39?.05:t===37?-.05:0,top:t===40?.05:t===38?-.05:0}))},function(e){var t=e.which||e.keyCode;t>=37&&t<=40&&c()},i]},[s,o,c]),d=u[0],f=u[1],p=u[2],m=u[3];return(0,b.useEffect)(function(){return m},[m]),b.createElement(`div`,T({},i,{onTouchStart:d,onMouseDown:d,className:`react-colorful__interactive`,ref:a,onKeyDown:f,onKeyUp:p,tabIndex:0,role:`slider`}))}),P=function(e){return e.filter(Boolean).join(` `)},F=function(e){var t=e.color,n=e.left,r=e.top,i=r===void 0?.5:r,a=P([`react-colorful__pointer`,e.className]);return b.createElement(`div`,{className:a,style:{top:100*i+`%`,left:100*n+`%`}},b.createElement(`div`,{className:`react-colorful__pointer-fill`,style:{backgroundColor:t}}))},I=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=10**t),Math.round(n*e)/n},L=function(e){return oe(R(e))},R=function(e){return e[0]===`#`&&(e=e.substring(1)),e.length<6?{r:parseInt(e[0]+e[0],16),g:parseInt(e[1]+e[1],16),b:parseInt(e[2]+e[2],16),a:e.length===4?parseInt(e[3]+e[3],16)/255:1}:{r:parseInt(e.substring(0,2),16),g:parseInt(e.substring(2,4),16),b:parseInt(e.substring(4,6),16),a:e.length===8?parseInt(e.substring(6,8),16)/255:1}},z=function(e){var t=e.s,n=e.v,r=e.a,i=(200-t)*n/100;return{h:I(e.h),s:I(i>0&&i<200?t*n/100/(i<=100?i:200-i)*100:0),l:I(i/2),a:I(r,2)}},B=function(e){var t=z(e);return`hsl(`+t.h+`, `+t.s+`%, `+t.l+`%)`},V=function(e){var t=z(e);return`hsla(`+t.h+`, `+t.s+`%, `+t.l+`%, `+t.a+`)`},ae=function(e){var t=e.h,n=e.s,r=e.v,i=e.a;t=t/360*6,n/=100,r/=100;var a=Math.floor(t),o=r*(1-n),s=r*(1-(t-a)*n),c=r*(1-(1-t+a)*n),l=a%6;return{r:I(255*[r,s,o,o,c,r][l]),g:I(255*[c,r,r,s,o,o][l]),b:I(255*[o,o,c,r,r,s][l]),a:I(i,2)}},H=function(e){var t=e.toString(16);return t.length<2?`0`+t:t},U=function(e){var t=ae(e),n=t.r,r=t.g,i=t.b,a=I(I(255*e.a,12)),o=a<255?H(a):``;return`#`+H(n)+H(r)+H(i)+o},oe=function(e){var t=e.r,n=e.g,r=e.b,i=e.a,a=Math.max(t,n,r),o=a-Math.min(t,n,r),s=o?a===t?(n-r)/o:a===n?2+(r-t)/o:4+(t-n)/o:0;return{h:60*(s<0?s+6:s),s:a?o/a*100:0,v:a/255*100,a:i}},W=b.memo(function(e){var t=e.hue,n=e.onChange,r=e.onChangeEnd,i=P([`react-colorful__hue`,e.className]);return b.createElement(`div`,{className:i},b.createElement(N,{onMove:function(e){n({h:360*e.left})},onKey:function(e){n({h:O(t+360*e.left,0,360)})},onEnd:r,"aria-label":`Hue`,"aria-valuenow":I(t),"aria-valuemax":`360`,"aria-valuemin":`0`},b.createElement(F,{className:`react-colorful__hue-pointer`,left:t/360,color:B({h:t,s:100,v:100,a:1})})))}),G=b.memo(function(e){var t=e.hsva,n=e.onChange,r=e.onChangeEnd,i={backgroundColor:B({h:t.h,s:100,v:100,a:1})};return b.createElement(`div`,{className:`react-colorful__saturation`,style:i},b.createElement(N,{onMove:function(e){n({s:100*e.left,v:100-100*e.top})},onKey:function(e){n({s:O(t.s+100*e.left,0,100),v:O(t.v-100*e.top,0,100)})},onEnd:r,"aria-label":`Color`,"aria-valuetext":`Saturation `+I(t.s)+`%, Brightness `+I(t.v)+`%`,"aria-valuenow":I(t.s)},b.createElement(F,{className:`react-colorful__saturation-pointer`,top:1-t.v/100,left:t.s/100,color:B(t)})))}),K=function(e,t){if(e===t)return!0;for(var n in e)if(e[n]!==t[n])return!1;return!0},q=function(e,t){return e.toLowerCase()===t.toLowerCase()||K(R(e),R(t))};function J(e,t,n,r){var i=D(n),a=D(r),o=(0,b.useState)(function(){return e.toInternal(t)}),s=o[0],c=o[1],l=(0,b.useRef)({color:t,internal:s,colorModel:e}),u=(0,b.useRef)(!1),d=(0,b.useRef)(s),f=(0,b.useRef)(t);return(0,b.useEffect)(function(){var n=t!==f.current&&!e.equal(t,l.current.color);if(f.current=t,n||e!==l.current.colorModel){var r=n?t:l.current.color,i=e.toInternal(r);l.current={internal:i,color:r,colorModel:e},c(d.current=i),n&&(u.current=!1)}},[t,e]),[s,(0,b.useCallback)(function(t){var n,r=d.current=Object.assign({},d.current,t);c(r),K(r,l.current.internal)||e.equal(n=e.fromInternal(r),l.current.color)||(l.current={internal:r,color:n,colorModel:e},u.current=!0,i(n))},[e,i]),(0,b.useCallback)(function(){u.current&&(u.current=!1,a(l.current.color))},[a])]}var Y=typeof window<`u`?b.useLayoutEffect:b.useEffect,se=function(){return typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0},X=new WeakMap,Z=function(e){Y(function(){var t=e.current;if(typeof document<`u`&&t){var n=t.getRootNode?t.getRootNode():t.ownerDocument,r=n&&(`head`in n||`host`in n)?n:t.ownerDocument;if(!X.has(r)){var i=`head`in r?r.head||r.documentElement:r,a=(i.ownerDocument||document).createElement(`style`);a.textContent=`.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`;var o=se();o&&a.setAttribute(`nonce`,o),X.set(r,a),i.appendChild(a)}}},[])},ce=function(e){var t=e.className,n=e.colorModel,r=e.color,i=r===void 0?n.defaultColor:r,a=e.onChange,o=e.onChangeEnd,s=E(e,[`className`,`colorModel`,`color`,`onChange`,`onChangeEnd`]),c=(0,b.useRef)(null);Z(c);var l=J(n,i,a,o),u=l[0],d=l[1],f=l[2],p=P([`react-colorful`,t]);return b.createElement(`div`,T({},s,{ref:c,className:p}),b.createElement(G,{hsva:u,onChange:d,onChangeEnd:f}),b.createElement(W,{hue:u.h,onChange:d,onChangeEnd:f,className:`react-colorful__last-control`}))},le={defaultColor:`000`,toInternal:L,fromInternal:function(e){return U({h:e.h,s:e.s,v:e.v,a:1})},equal:q},ue=function(e){return b.createElement(ce,T({},e,{colorModel:le}))},de=function(e){var t=e.className,n=e.hsva,r=e.onChange,i=e.onChangeEnd,a={backgroundImage:`linear-gradient(90deg, `+V(Object.assign({},n,{a:0}))+`, `+V(Object.assign({},n,{a:1}))+`)`},o=P([`react-colorful__alpha`,t]),s=I(100*n.a);return b.createElement(`div`,{className:o},b.createElement(`div`,{className:`react-colorful__alpha-gradient`,style:a}),b.createElement(N,{onMove:function(e){r({a:e.left})},onKey:function(e){r({a:O(n.a+e.left)})},onEnd:i,"aria-label":`Alpha`,"aria-valuetext":s+`%`,"aria-valuenow":s,"aria-valuemin":`0`,"aria-valuemax":`100`},b.createElement(F,{className:`react-colorful__alpha-pointer`,left:n.a,color:V(n)})))},fe=function(e){var t=e.className,n=e.colorModel,r=e.color,i=r===void 0?n.defaultColor:r,a=e.onChange,o=e.onChangeEnd,s=E(e,[`className`,`colorModel`,`color`,`onChange`,`onChangeEnd`]),c=(0,b.useRef)(null);Z(c);var l=J(n,i,a,o),u=l[0],d=l[1],f=l[2],p=P([`react-colorful`,t]);return b.createElement(`div`,T({},s,{ref:c,className:p}),b.createElement(G,{hsva:u,onChange:d,onChangeEnd:f}),b.createElement(W,{hue:u.h,onChange:d,onChangeEnd:f}),b.createElement(de,{hsva:u,onChange:d,onChangeEnd:f,className:`react-colorful__last-control`}))},pe={defaultColor:`0001`,toInternal:L,fromInternal:U,equal:q},me=function(e){return b.createElement(fe,T({},e,{colorModel:pe}))},he=/^#?([0-9A-F]{3,8})$/i,ge=function(e){var t=e.color,n=t===void 0?``:t,r=e.onChange,i=e.onBlur,a=e.escape,o=e.validate,s=e.format,c=e.process,l=E(e,[`color`,`onChange`,`onBlur`,`escape`,`validate`,`format`,`process`]),u=(0,b.useState)(function(){return a(n)}),d=u[0],f=u[1],p=(0,b.useState)(null),m=p[0],h=p[1],g=D(r),_=D(i),v=(0,b.useCallback)(function(e){var t=e.target,n=a(t.value),r=t.selectionStart,i=t.selectionEnd,l=e.nativeEvent;if(l&&!l.isComposing&&r!=null&&i!=null){var u=function(e){var n=a(t.value.slice(0,e));return s?s(n).length:n.length};h([t,u(r),u(i)])}f(n),o(n)&&g(c?c(n):n)},[a,s,c,o,g]);Y(function(){m&&m[0].setSelectionRange(m[1],m[2])},[m]);var y=(0,b.useCallback)(function(e){o(e.target.value)||f(a(n)),_(e)},[n,a,o,_]);return(0,b.useEffect)(function(){f(a(n))},[n,a]),b.createElement(`input`,T({},l,{value:s?s(d):d,spellCheck:`false`,onChange:v,onBlur:y}))},Q=function(e){return`#`+e},_e=function(e){var t=e.prefixed,n=e.alpha,r=E(e,[`prefixed`,`alpha`]),i=(0,b.useCallback)(function(e){return e.replace(/([^0-9A-F]+)/gi,``).substring(0,n?8:6)},[n]),a=(0,b.useCallback)(function(e){return function(e,t){var n=he.exec(e),r=n?n[1].length:0;return r===3||r===6||!!t&&r===4||!!t&&r===8}(e,n)},[n]);return b.createElement(ge,T({},r,{escape:i,format:t?Q:void 0,process:Q,validate:a}))},$=`#7e3d3db3`;function ve({activeColor:e,onSelect:t,alpha:n}){let[i,a]=(0,b.useState)(e||$),[o,s]=(0,b.useState)(!1),c=(0,b.useRef)(null),l=(0,b.useRef)(null),u=r();(0,b.useEffect)(()=>{a(e||$)},[e]);let d=(0,b.useCallback)(e=>{let n=document.activeElement,r=c.current?.contains(n);t(e),r&&n&&n.focus()},[t]),f=e=>{a(e),d(e)},p=(0,b.useCallback)(()=>{(0,ie.default)(i),l.current?.focus(),s(!0),setTimeout(()=>s(!1),500)},[i]);return(0,x.jsxs)(ye,{ref:c,tabIndex:-1,children:[n?(0,x.jsx)(Se,{color:i,onChange:a,onChangeEnd:d}):(0,x.jsx)(xe,{color:i,onChange:a,onChangeEnd:d}),(0,x.jsxs)(Ce,{children:[(0,x.jsx)(we,{color:i,onChange:f,prefixed:!0,alpha:n}),(0,x.jsx)(Te,{ref:l,onClick:p,type:`button`,children:o?(0,x.jsx)(w.CheckmarkIcon,{size:16,color:ee(.2,u.brand.green)}):(0,x.jsx)(w.CopyIcon,{size:16})})]})]})}var ye=i.div`
  padding: 4px;
  display: flex;
  flex-direction: column;
`,be=t`
  &.react-colorful {
    width: auto;

    & > .react-colorful__saturation {
      border-radius: 4px 4px 0 0;
    }

    & .react-colorful__pointer {
      width: 14px;
      height: 14px;
    }

    & .react-colorful__interactive:focus .react-colorful__pointer {
      transform: translate(-50%, -50%) scale(1.25);
    }

    & > .react-colorful__hue {
      height: 8px;
      border-radius: 0 0 4px 4px;
      margin-bottom: 8px;
    }
  }
`,xe=i(ue)`
  ${be}
`,Se=i(me)`
  ${be}

  &.react-colorful > .react-colorful__alpha {
    height: 8px;
    border-radius: 4px;
    margin-top: 8px;
    margin-bottom: 8px;
  }
`,Ce=i.div`
  display: flex;
  justify-content: space-between;
  gap: 4px;
  margin-top: 8px;
`,we=i(_e)`
  flex: 1;
  padding: 4px 6px;
  border: 1px solid ${s(`inputBorder`)};
  border-radius: 4px;
  font-size: 12px;
  background: ${s(`background`)};
  color: ${s(`text`)};

  &:focus {
    outline: none;
    border-color: ${s(`accent`)};
  }
`,Te=i.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border: 1px solid ${s(`inputBorder`)};
  border-radius: 4px;
  background: ${s(`background`)};
  color: ${s(`textSecondary`)};
  cursor: pointer;

  &:hover {
    background: ${s(`backgroundSecondary`)};
    color: ${s(`text`)};
  }
`,Ee=({color:e,pickerColor:t,active:n=!1,size:r=24,onChange:i,className:o,pickerInModal:s=!0})=>{let{t:m}=a(),g=c(),_=(0,x.jsx)(S,{"aria-label":m(`Select a color`),className:o,color:e,active:n,size:r}),v=(0,x.jsx)(Oe,{alpha:!1,activeColor:t??e,onSelect:e=>i(e)});return g?(0,x.jsxs)(f,{children:[(0,x.jsx)(l,{asChild:!0,children:_}),(0,x.jsxs)(u,{"aria-label":m(`Select a color`),children:[(0,x.jsx)(d,{}),(0,x.jsx)(te,{children:v})]})]}):(0,x.jsxs)(h,{modal:s,children:[(0,x.jsx)(p,{children:_}),(0,x.jsx)(De,{side:`bottom`,align:`end`,"aria-label":m(`Select a color`),shrink:!0,children:v})]})},De=i(m)`
  width: auto;
  padding: 8px;
`,Oe=i(ve)`
  background: inherit !important;
  box-shadow: none !important;
  border: 0 !important;
  border-radius: 0 !important;
  user-select: none;
  width: auto !important;

  input {
    user-select: text;
    color: ${s(`text`)} !important;
  }
`;export{S as n,Ee as t};