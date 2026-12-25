import"./rolldown-runtime.9C0vUP4u.js";import{t as e}from"./lib.D-LW0i8N.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{s as r}from"./styles.cFejLbLY.js";import{T as i}from"./vendor-react.Dqadvo43.js";import{n as a,r as o,t as s}from"./dist.BcoqX8QG.js";var c=e();t();var l=i();function u({label:e,children:t,defaultOpen:n=!1,open:r,onOpenChange:i,className:a}){return(0,l.jsxs)(s,{defaultOpen:n,open:r,onOpenChange:i,className:a,children:[(0,l.jsxs)(f,{children:[(0,l.jsx)(d,{"aria-hidden":`true`}),e]}),(0,l.jsx)(p,{children:t})]})}var d=n(c.ExpandedIcon)`
  flex-shrink: 0;
  transition: transform 150ms ease-out;
  margin-left: -4px;
`,f=n(o)`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  padding: 0 0 8px 0;
  cursor: var(--pointer);
  color: ${r(`textTertiary`)};
  font-size: 14px;

  &:hover {
    color: ${r(`textSecondary`)};
  }

  &[data-state="closed"] {
    ${d} {
      transform: rotate(-90deg);
    }
  }
`,p=n(a)`
  overflow: hidden;

  &[data-state="open"] {
    animation: slideDown 200ms ease-out;
  }

  &[data-state="closed"] {
    animation: slideUp 200ms ease-out;
  }

  @keyframes slideDown {
    from {
      height: 0;
      opacity: 0;
    }
    to {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
  }

  @keyframes slideUp {
    from {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
    to {
      height: 0;
      opacity: 0;
    }
  }
`;export{p as n,u as t};