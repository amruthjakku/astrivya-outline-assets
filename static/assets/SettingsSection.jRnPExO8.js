import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./lib.D-LW0i8N.js";import{o as n,t as r}from"./breakpoint.B4tC4E7T.js";import{a as i,l as a,r as o}from"./vendor-styled.BwgTP6aH.js";import{s}from"./styles.cFejLbLY.js";import{n as c}from"./Collapsible.BTRnHSq7.js";import{t as l}from"./Text.Dss-IlXm.js";import{r as u,t as d}from"./dist.BcoqX8QG.js";import{T as f}from"./vendor-react.Dqadvo43.js";var p=t(),m=e(a()),h=f();function g({title:e,description:t,action:n,collapsible:r,defaultOpen:i=!0,danger:a,children:o}){let s=m.useId(),c=t&&(0,h.jsx)(w,{as:`p`,type:`secondary`,children:t}),l=(0,h.jsx)(T,{$danger:a,children:o});return r?(0,h.jsx)(d,{asChild:!0,defaultOpen:i,children:(0,h.jsxs)(_,{"aria-labelledby":s,children:[(0,h.jsxs)(v,{children:[(0,h.jsxs)(y,{children:[(0,h.jsx)(b,{children:(0,h.jsxs)(S,{id:s,children:[e,(0,h.jsx)(x,{"aria-hidden":`true`})]})}),c]}),n]}),(0,h.jsx)(C,{children:l})]})}):(0,h.jsxs)(_,{"aria-labelledby":s,children:[(0,h.jsxs)(v,{children:[(0,h.jsxs)(y,{children:[(0,h.jsx)(b,{id:s,children:e}),c]}),n]}),l]})}var _=o.section`
  margin-top: 32px;

  ${r(`tablet`)`
    margin-top: 48px;
  `}

  /* Less space after a collapsed section. */
  &[data-state="closed"] + & {
    margin-top: 24px;
  }
`,v=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`,y=o.div`
  flex: 1;
  min-width: 0;
`,b=o.h2`
  font-size: 20px;
  font-weight: 600;
  margin: 0;
`,x=o(p.ExpandedIcon)`
  flex-shrink: 0;
  color: ${s(`textTertiary`)};
  transition: transform 150ms ease-out;
`,S=o(u)`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: var(--pointer);

  &:hover ${x} {
    color: ${s(`textSecondary`)};
  }

  &[data-state="closed"] ${x} {
    transform: rotate(-90deg);
  }

  [dir="rtl"] &[data-state="closed"] ${x} {
    transform: rotate(90deg);
  }
`,C=o(c)`
  padding-inline-start: 8px;
`,w=o(l)`
  margin: 4px 0 8px;
`,T=o.div`
  ${e=>e.$danger&&i`
      /* Inset by the shadow width so the shadow aligns with the content. */
      margin: 24px 8px 8px;
      padding: 0 16px;
      border: 1px solid ${n(.6,e.theme.danger)};
      border-radius: 8px;
      box-shadow: 0 0 0 8px ${n(.9,e.theme.danger)};
    `}
`;export{g as t};