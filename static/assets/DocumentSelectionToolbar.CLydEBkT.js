import{T as e}from"./vendor-react.Dqadvo43.js";import{o as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{r}from"./mobxreact.esm.DU7OAG4b.js";import{c as i}from"./Button.CzFKK27X.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{t as o}from"./useStores.DXwAR4yJ.js";import{o as s}from"./styles.cFejLbLY.js";import{t as c}from"./lib.D-LW0i8N.js";import{t as l}from"./NudeButton.BHRqp1aY.js";import{M as u,S as d,b as f,c as p,f as m,h,j as g,l as _,o as v,v as y,x as b}from"./useRecentDocumentActions.D3lUAaGc.js";import{n as x}from"./ModelSelectionContext.De0CPMt6.js";import{t as S}from"./ModelSelectionActionToolbar.DFY0SVPq.js";var C=c(),w=e();function T({size:e,document:n,collection:r,color:o,tooltipDisabled:s,...c}){let{t:f}=a(),p=t(),m=n||r;return m?(0,w.jsx)(i,{value:{activeModels:[n,r].filter(e=>!!e)},children:(0,w.jsx)(l,{hideOnActionDisabled:!0,tooltip:s?void 0:{content:m.isStarred?f(`Unstar document`):f(`Star document`)},action:r?r.isStarred?u:g:n?n.isStarred?d:y:void 0,size:e,...c,children:m.isStarred?(0,w.jsx)(E,{size:e,color:p.yellow}):(0,w.jsx)(E,{size:e,color:o??p.textTertiary,as:C.UnstarredIcon})})}):null}var E=n(C.StarredIcon)`
  flex-shrink: 0;
  transition: all 100ms ease-in-out;

  &: ${s} {
    transform: scale(1.1);
  }
  &:active {
    transform: scale(0.95);
  }

  @media print {
    display: none;
  }
`,D=r(T),O=[y,d,m,f,_,v,b,h,p];function k(){let e=x(),{documents:t}=o();if(!e)return null;let n=e.selectedIds.map(e=>t.get(e)).filter(e=>!!e);return(0,w.jsx)(S,{models:n,actions:O})}var A=r(k);export{E as n,D as r,A as t};