import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{t as r}from"./dist.CfawVbht.js";import{t as i}from"./breakpoint.B4tC4E7T.js";import"./constants.DcFoqcYx.js";import{n as a,s as o}from"./styles.cFejLbLY.js";import{t as s}from"./Flex.Bv3wkDiz.js";import{o as c}from"./Tooltip.Cokrmf9l.js";import{t as l}from"./Text.Dss-IlXm.js";import{n as u}from"./Fade.CP0-Qlju.js";import{a as d}from"./Button.CzFKK27X.js";import{T as f}from"./vendor-react.Dqadvo43.js";var p=e(t()),m=f(),h=n.textarea`
  border: 0;
  flex: 1;
  padding: 8px 12px 8px
    ${e=>e.hasPrefix?0:e.hasIcon?`8px`:`12px`};
  outline: none;
  background: none;
  color: ${o(`text`)};

  ${e=>e.$autoSize&&`field-sizing: content;`}
  ${e=>e.$minHeight&&`min-height: ${e.$minHeight};`}
  ${e=>e.$maxHeight&&`max-height: ${e.$maxHeight};`}

  &:disabled,
  &::placeholder {
    color: ${o(`placeholder`)};
    opacity: 1;
  }
`,g=n.input`
  border: 0;
  flex: 1;
  padding: 8px 12px 8px
    ${e=>e.hasPrefix?0:e.hasIcon?`8px`:`12px`};
  outline: none;
  background: none;
  color: ${o(`text`)};
  height: 30px;
  min-width: 0;
  font-size: 15px;

  ${a()}
  ${d()}

  &[readOnly] {
    color: ${o(`textSecondary`)};
  }

  &:disabled,
  &::placeholder {
    color: ${o(`placeholder`)};
    opacity: 1;
  }

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0px 1000px ${o(`background`)} inset;
  }

  &::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }

  ${i(`mobile`,`tablet`)`
    font-size: 16px;
    height: ${42}px;
  `};
`,_=n.div`
  flex: ${e=>e.flex?`1`:`0`};
  width: ${e=>e.short?`49%`:`auto`};
  max-width: ${e=>e.short?`350px`:`100%`};
  min-width: ${({minWidth:e})=>e?`${e}px`:`initial`};
  min-height: ${({minHeight:e})=>e?`${e}px`:`0`};
  max-height: ${({maxHeight:e})=>e?`${e}px`:`initial`};
`,v=n.span`
  position: relative;
  inset-inline-start: 4px;
  width: 24px;
  height: 24px;
`,y=n(s)`
  position: relative;
  flex: 1;
  margin: ${e=>e.margin===void 0?`0 0 16px`:e.margin};
  color: inherit;
  border-width: 1px;
  border-style: solid;
  border-color: ${e=>e.hasError?e.theme.danger:e.$focused?e.theme.inputBorderFocused:e.theme.inputBorder};
  border-radius: ${e=>e.$round?`16px`:`4px`};
  font-weight: normal;

  ${i(`mobile`,`tablet`)`
    ${e=>e.$round&&`border-radius: 22px;`}
  `};
  align-items: center;
  overflow: hidden;
  background: ${o(`background`)};

  /* Prevents an issue where input placeholder appears in a selected style when double clicking title bar */
  user-select: none;
`,b=n.span`
  position: absolute;
  top: 0;
  inset-inline-end: 0;
  font-size: 11px;
  line-height: 1;
  padding: 2px 4px;
  border-start-start-radius: 0;
  border-start-end-radius: 0;
  border-end-end-radius: 0;
  border-end-start-radius: 2px;
  background: ${e=>e.$warning?e.theme.warning:e.theme.inputBorder};
  color: ${e=>e.$warning?e.theme.white:e.theme.textTertiary};
  pointer-events: none;
`,x=n.div`
  font-weight: 500;
  padding-bottom: 4px;
  display: inline-block;
`;function S(e){let t=p.useRef(null),n=p.useId(),[i,a]=p.useState(!1),[o,s]=p.useState(()=>typeof e.value==`string`?e.value.length:typeof e.defaultValue==`string`?e.defaultValue.length:0);p.useEffect(()=>{typeof e.value==`string`&&s(e.value.length)},[e.value]),p.useEffect(()=>{t.current&&s(t.current.value.length)},[]);let d=t=>{a(!1),e.onBlur&&e.onBlur(t)},f=t=>{a(!0),e.onFocus&&e.onFocus(t)},S=t=>{s(t.target.value.length),e.onChange&&e.onChange(t)},w=t=>{t.key===`Enter`&&t.metaKey&&e.onRequestSubmit?e.onRequestSubmit(t):e.onKeyDown&&e.onKeyDown(t)};p.useEffect(()=>{e.autoSelect&&t.current&&t.current.select()},[e.autoSelect,t]);let{type:T=`text`,icon:E,label:D,margin:O,error:k,className:A,short:j,flex:M,prefix:N,round:P,labelHidden:F,maxLength:I,showCharacterCount:L,warningLimit:R,autoSize:z,minHeight:B,maxHeight:V,onFocus:H,onBlur:U,onChange:W,onRequestSubmit:G,children:K,ref:q,id:J=n,...Y}=e,X=(T===`textarea`||L)&&I!==void 0&&(o>=I*.9||R!==void 0&&o>=R),Z=R!==void 0&&o>R,Q=(0,m.jsx)(x,{children:D}),$=!D&&typeof e.placeholder==`string`?e.placeholder:void 0;return(0,m.jsxs)(_,{className:A,short:j,flex:M,children:[(0,m.jsxs)(`label`,{htmlFor:J,children:[D&&(F?(0,m.jsx)(c,{children:Q}):Q),(0,m.jsxs)(y,{$focused:i,$round:P,margin:O,children:[N,E&&(0,m.jsx)(v,{children:E}),T===`textarea`?(0,m.jsx)(h,{ref:r([t,q]),onBlur:d,onFocus:f,hasIcon:!!E,hasPrefix:!!N,$autoSize:z,$minHeight:B,$maxHeight:V,"aria-label":$,...Y,id:J,maxLength:I,onKeyDown:w,onChange:S}):(0,m.jsx)(g,{ref:r([t,q]),onBlur:d,onFocus:f,hasIcon:!!E,hasPrefix:!!N,type:T,"aria-label":$,...Y,id:J,maxLength:I,onKeyDown:w,onChange:S}),X&&(0,m.jsx)(u,{children:(0,m.jsxs)(b,{$warning:Z,children:[o,`/`,I]})}),K]})]}),k&&(0,m.jsx)(C,{children:(0,m.jsx)(l,{type:`danger`,size:`xsmall`,children:k})})]})}var C=n.span`
  min-height: 16px;
  display: block;
  margin-top: -16px;
`;export{_ as a,y as i,x as n,g as r,S as t};