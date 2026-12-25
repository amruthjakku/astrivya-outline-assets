import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t}from"./vendor-react.Dqadvo43.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{r as i,t as a}from"./breakpoint.B4tC4E7T.js";import{a as o}from"./Button.CzFKK27X.js";import{s}from"./styles.cFejLbLY.js";import{b as c,p as l,t as u,v as d,y as f}from"./dist.C8Gdxd6H.js";import{o as p}from"./dist.CRsapysD.js";import{t as m}from"./Text.Dss-IlXm.js";import{n as h}from"./Input.7WNR2gBa.js";import{t as g}from"./dist.D6xGcf_R.js";var _=e(n(),1),v=t(),y=Object.defineProperty,b=(e,t)=>y(e,`name`,{value:t,configurable:!0}),x=`Switch`,[S,C]=f(x),[w,T]=S(x);function E(e){let{__scopeSwitch:t,checked:n,children:r,defaultChecked:i,disabled:a,form:o,name:s,onCheckedChange:c,required:l,value:d=`on`,internal_do_not_use_render:f}=e,[p,m]=u({prop:n,defaultProp:i??!1,onChange:c,caller:x}),[h,y]=_.useState(null),[b,S]=_.useState(null),[C,T]=_.useState(null),E=g(),D={checked:p,setChecked:m,disabled:a,control:h,setControl:y,name:s,form:o,value:d,userClick:C,onUserClick:T,required:l,defaultChecked:i,isFormControl:h?!!o||!!h.closest(`form`):!E,bubbleInput:b,setBubbleInput:S};return(0,v.jsx)(w,{scope:t,...D,children:P(f)?f(D):r})}b(E,`SwitchProvider`);var D=`SwitchTrigger`,O=_.forwardRef(b(function({__scopeSwitch:e,onClick:t,...n},r){let{control:i,form:a,value:o,disabled:s,checked:u,required:f,setControl:p,setChecked:m,onUserClick:h,isFormControl:g,bubbleInput:y}=T(D,e),x=c(r,p),S=_.useRef(u);return _.useEffect(()=>{let e=a?i?.ownerDocument.getElementById(a):i?.form;if(e instanceof HTMLFormElement){let t=b(()=>m(S.current),`reset`);return e.addEventListener(`reset`,t),()=>e.removeEventListener(`reset`,t)}},[i,a,m]),(0,v.jsx)(l.button,{type:`button`,role:`switch`,"aria-checked":u,"aria-required":f,"data-state":F(u),"data-disabled":s?``:void 0,disabled:s,value:o,...n,ref:x,onClick:d(t,e=>{let t=e.isPropagationStopped();h({requestedChecked:!u,hasConsumerStoppedPropagation:t}),m(e=>!e),y&&g&&(t||e.stopPropagation())})})},`SwitchTrigger`)),k=_.forwardRef(b(function(e,t){let{__scopeSwitch:n,name:r,checked:i,defaultChecked:a,required:o,disabled:s,value:c,onCheckedChange:l,form:u,...d}=e;return(0,v.jsx)(E,{__scopeSwitch:n,checked:i,defaultChecked:a,disabled:s,required:o,onCheckedChange:l,name:r,form:u,value:c,internal_do_not_use_render:({isFormControl:e})=>(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(O,{...d,ref:t,__scopeSwitch:n}),e&&(0,v.jsx)(N,{__scopeSwitch:n})]})})},`Switch`)),A=`SwitchThumb`,j=_.forwardRef(b(function(e,t){let{__scopeSwitch:n,...r}=e,i=T(A,n);return(0,v.jsx)(l.span,{"data-state":F(i.checked),"data-disabled":i.disabled?``:void 0,...r,ref:t})},`SwitchThumb`)),M=`SwitchBubbleInput`,N=_.forwardRef(b(function({__scopeSwitch:e,onClick:t,...n},r){let{control:i,userClick:a,checked:o,defaultChecked:s,required:u,disabled:f,name:m,value:h,form:g,bubbleInput:y,setBubbleInput:b}=T(M,e),x=c(r,b),S=p(i),C=_.useRef(!1),w=_.useRef(o),E=_.useRef(a),D=_.useRef(null);_.useEffect(()=>{let e=y;if(!e)return;let t=window.HTMLInputElement.prototype,n=Object.getOwnPropertyDescriptor(t,`checked`).set;if(!n)return;let r=w.current!==o;w.current=o;let i=a!==null&&a!==E.current;if(E.current=a,i)D.current=r?null:a,r&&n.call(e,o),e.dispatchEvent(new Event(`click`,{bubbles:!a.hasConsumerStoppedPropagation}));else if(r){let t=D.current;D.current=null;let r=t?.requestedChecked===o;C.current=!0,n.call(e,o),e.dispatchEvent(new Event(`click`,{bubbles:!(r&&t.hasConsumerStoppedPropagation)})),C.current=!1}},[y,o,a]);let O=_.useRef(o);return(0,v.jsx)(l.input,{type:`checkbox`,"aria-hidden":!0,defaultChecked:s??O.current,required:u,disabled:f,name:m,value:h,form:g,...n,tabIndex:-1,ref:x,onClick:d(t,e=>{C.current&&e.stopPropagation()}),style:{...n.style,...S,position:`absolute`,pointerEvents:`none`,opacity:0,margin:0,transform:`translateX(-100%)`}})},`SwitchBubbleInput`));function P(e){return typeof e==`function`}b(P,`isFunction`);function F(e){return e?`checked`:`unchecked`}b(F,`getState`);function I({ref:e,width:t=32,height:n=18,labelPosition:r=`left`,inForm:i=!0,label:a,disabled:o,className:s,note:c,checked:l,onChange:u,...d}){let f=_.useCallback(e=>{u&&u(e)},[u]),p=(0,v.jsx)(W,{ref:e,checked:l,onCheckedChange:f,disabled:o,width:t,height:n,className:a?void 0:s,...d,children:(0,v.jsx)(U,{})});return a?(0,v.jsxs)(L,{$inForm:i,children:[(0,v.jsxs)(z,{disabled:o,htmlFor:d.id,className:s,$labelPosition:r,children:[p,(0,v.jsx)(R,{children:a})]}),c&&(0,v.jsx)(m,{type:`secondary`,size:`small`,style:{paddingRight:r===`left`?t:0,paddingLeft:r===`right`?t:0},children:c})]}):p}var L=r.div`
  padding-bottom: ${e=>e.$inForm?8:0}px;
  ${o()}
`,R=r(h)`
  padding-bottom: 0;
  width: 100%;
`,z=r.label`
  display: flex;
  align-items: center;
  user-select: none;
  gap: 8px;

  ${e=>e.$labelPosition===`left`?`flex-direction: row-reverse;`:``}
  ${e=>e.disabled?`opacity: 0.75;`:``}
`,B=3,V=32,H=18,U=r(j)`
  display: block;
  width: calc(var(--switch-height) - 8px);
  height: calc(var(--switch-height) - 8px);
  background-color: white;
  border-radius: calc((var(--switch-height) - 8px) / 2);
  transition:
    transform 0.2s,
    width 0.2s;
  transform: translateX(0);
  will-change: transform, width;

  &[data-state="checked"] {
    transform: translateX(calc(var(--switch-width) - var(--switch-height)));
  }

  [dir="rtl"] &[data-state="checked"] {
    transform: translateX(calc(var(--switch-height) - var(--switch-width)));
  }
`,W=r(k)`
  --switch-width: ${e=>Math.max(e.width,V)}px;
  --switch-height: ${e=>Math.max(e.height,H)}px;

  position: relative;
  width: var(--switch-width);
  height: var(--switch-height);
  background-color: ${e=>e.theme.slate};
  border-radius: var(--switch-height);
  border: none;
  cursor: var(--pointer);
  transition: background-color 0.2s;
  padding: 0 4px;
  flex-shrink: 0;

  ${e=>a(`tablet`)`
    --switch-width: ${e.width}px;
    --switch-height: ${e.height}px;
  `}

  &:focus {
    box-shadow: 0 0 1px ${s(`accent`)};
    outline: none;
  }

  &[data-state="checked"] {
    background-color: ${s(`accent`)};
  }

  &:active:not(:disabled) {
    background-color: ${e=>i(.1,e.theme.slate)};
  }

  &:active:not(:disabled)[data-state="checked"] {
    background-color: ${e=>i(.1,e.theme.accent)};
  }

  &:disabled {
    opacity: 0.75;
    cursor: default;
  }

  &:hover:not(:disabled) ${U} {
    width: calc(var(--switch-height) - 8px + ${B}px);
  }

  &:hover:not(:disabled)[data-state="checked"] ${U} {
    transform: translateX(
      calc(var(--switch-width) - var(--switch-height) - ${B}px)
    );
  }

  [dir="rtl"]
  &:hover:not(:disabled)[data-state="checked"]
  ${U} {
    transform: translateX(
      calc(var(--switch-height) - var(--switch-width) + ${B}px)
    );
  }
`;export{I as t};