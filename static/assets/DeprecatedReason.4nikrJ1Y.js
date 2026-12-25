import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{T as t}from"./vendor-react.Dqadvo43.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{r as i}from"./mobxreact.esm.DU7OAG4b.js";import{w as a}from"./Button.CzFKK27X.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{s}from"./styles.cFejLbLY.js";import{a as c}from"./validations.Bh5AmdVV.js";import{t as l}from"./usePolicy.DQ9nYoUS.js";import{t as u}from"./Notice.C3cCoR6e.js";import{t as d}from"./ContentEditable.BVxh5DBQ.js";var f=r(u)`
  &:has([contenteditable="true"]:focus) {
    outline: 1px solid ${s(`inputBorderFocused`)};
  }

  > span > span {
    flex: 1;
    min-width: 0;
  }
`,p=e(n()),m=t(),h=i(function({model:e}){let{t}=o(),n=!l(e).updateDeprecatedReason,[r,i]=(0,p.useState)(),s=r??e.deprecatedReason??``;return n&&!e.deprecatedReason?null:(0,m.jsx)(g,{"aria-label":t(`Reason for archiving or deleting`),placeholder:n?void 0:`${t(`Add a reason`)}…`,value:n?e.deprecatedReason??``:s,readOnly:n,maxLength:c.maxReasonLength,disabled:e.isSaving,onChange:i,onBlur:async()=>{if(n||e.isSaving||r===void 0)return;let o=r.trim()||null;if(o===e.deprecatedReason)i(void 0);else try{await e.save({deprecatedReason:o}),i(void 0),a.success(t(`Reason saved`))}catch{a.error(t(`The reason could not be saved. Please try again.`))}},onKeyDown:e=>{e.key===`Enter`&&!e.shiftKey&&!e.nativeEvent.isComposing&&(e.preventDefault(),e.currentTarget.blur())}})}),g=r(d)`
  margin-top: 4px;

  > span {
    display: block;
    background: transparent;
    color: inherit;
    -webkit-text-fill-color: currentColor;
    white-space: pre-wrap;

    &[data-empty="true"] {
      display: block;
    }
  }
`;export{f as n,h as t};