import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{s as r,t as i}from"./styles.cFejLbLY.js";import{t as a}from"./copy-to-clipboard.BkbV7QVY.js";import{r as o}from"./breakpoint.B4tC4E7T.js";import{t as s}from"./useTranslation.BGtxQGIs.js";import{t as c}from"./depths.BSzLF5GV.js";import{f as l}from"./color.DBnGW5WJ.js";import{a as u,i as d,r as f,t as p}from"./dist.CkyejZ_i.js";import{T as m}from"./vendor-react.Dqadvo43.js";var h=e(a()),g=e(t()),_=m();function v({color:e,onNotice:t}){let{t:n}=s(),r=(0,g.useMemo)(()=>{try{return{formats:l(e),borderColor:o(.1,e)}}catch{return}},[e]),i=(0,g.useCallback)(e=>{e.preventDefault(),(0,h.default)(e.currentTarget.value),t?.(n(`Copied to clipboard`))},[t,n]);if(!r)return null;let{formats:a,borderColor:c}=r;return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(y,{style:{borderColor:c},children:(0,_.jsx)(b,{style:{backgroundColor:e}})}),(0,_.jsx)(x,{children:[`hex`,`rgb`,`hsl`].map(e=>(0,_.jsxs)(w,{type:`button`,value:a[e],title:n(`Click to copy`),onMouseDown:e=>e.preventDefault(),onClick:i,children:[(0,_.jsx)(S,{children:e.toUpperCase()}),(0,_.jsx)(C,{children:a[e]})]},e))})]})}var y=n.div`
  height: 64px;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid transparent;

  /* Checkerboard so that translucent colors read as translucent. */
  background-color: ${r(`background`)};
  background-image:
    linear-gradient(45deg, ${r(`inputBorder`)} 25%, transparent 25%),
    linear-gradient(-45deg, ${r(`inputBorder`)} 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, ${r(`inputBorder`)} 75%),
    linear-gradient(-45deg, transparent 75%, ${r(`inputBorder`)} 75%);
  background-size: 12px 12px;
  background-position:
    0 0,
    0 6px,
    6px -6px,
    -6px 0px;
`,b=n.div`
  width: 100%;
  height: 100%;
`,x=n.div`
  display: flex;
  flex-direction: column;

  /* The negative bottom margin keeps 8px below the last row of text. */
  margin: 4px 0 -4px;
`,S=n.span`
  flex-shrink: 0;
  width: 32px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: ${r(`textTertiary`)};
  transition: color 100ms ease;
`,C=n.span`
  font-family: ${r(`fontFamilyMono`)};
  font-size: 12px;
  color: ${r(`textSecondary`)};
  white-space: nowrap;
  user-select: all;
  transition: color 100ms ease;
`,w=n.button`
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 4px 0;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
  cursor: var(--pointer);

  &:hover {
    ${S} {
      color: ${r(`textSecondary`)};
    }

    ${C} {
      color: ${r(`text`)};
    }
  }
`;function T({color:e,open:t,onOpenChange:n,onMouseEnter:r,onMouseLeave:i,onNotice:a,children:o}){return(0,_.jsxs)(p,{open:t,onOpenChange:n,children:[(0,_.jsx)(u,{asChild:!0,children:o}),(0,_.jsx)(d,{children:(0,_.jsx)(f,{asChild:!0,side:`top`,align:`center`,sideOffset:6,onOpenAutoFocus:e=>e.preventDefault(),onCloseAutoFocus:e=>e.preventDefault(),children:(0,_.jsx)(E,{onMouseEnter:r,onMouseLeave:i,children:(0,_.jsx)(v,{color:e,onNotice:a})})})})]})}var E=n.div`
  /* Sized to the widest notation so that no value has to wrap. */
  width: max-content;
  min-width: 180px;
  padding: 8px;
  z-index: ${c.modal};
  background: ${r(`menuBackground`)};
  box-shadow: ${r(`menuShadow`)};
  ${i(8)}
  outline: none;

  &[data-state="open"] {
    animation: fadeIn 150ms ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;export{T as default};