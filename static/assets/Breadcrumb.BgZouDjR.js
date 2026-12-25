import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./lib.D-LW0i8N.js";import{r as n}from"./mobxreact.esm.DU7OAG4b.js";import{a as r,l as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{T as o,t as s}from"./vendor-react.Dqadvo43.js";import{n as c,s as l}from"./styles.cFejLbLY.js";import{t as u}from"./Flex.Bv3wkDiz.js";import{t as d}from"./useTranslation.BGtxQGIs.js";import{n as f,t as p}from"./useMenuAction.CmbINmkM.js";import{t as m}from"./OverflowMenuButton.dKwt4zl6.js";import{a as h,f as g,l as _}from"./Button.CzFKK27X.js";import{t as v}from"./useComputed.D_SwVepw.js";var y=e(i()),b=t(),x=o();function S({actions:e}){let{t}=d(),n=p(e);return(0,x.jsx)(f,{action:n,ariaLabel:t(`Show path to document`),children:(0,x.jsx)(C,{})})}var C=a(m)`
  && {
    width: 32px;
    height: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    margin-inline: -4px;
    transition: background 100ms ease-in-out;
  }

  &&:hover,
  &&[data-state="open"] {
    background: ${l(`buttonNeutralHoverBackground`)};
    transition: none;
  }
`;function w({actions:e,highlightFirstItem:t,children:n,max:r=2,ref:i}){let a=_({isMenu:!0}),o=v(()=>e.filter(e=>typeof e.visible==`function`?e.visible(a):e.visible??!0),[e,a]),s=o.length,c=[...o];if(s>r){let e=Math.floor(r/2),t=c.splice(e,s-r);c.splice(e,0,{type:`menu`,actions:t})}let l=y.useCallback(e=>{e.currentTarget.querySelector(`[data-state="open"]`)&&e.preventDefault()},[]),d=y.useCallback((e,n)=>{if(e.type===`menu`)return(0,x.jsx)(S,{actions:e.actions},`menu`);let r=g(e,a),i=!!t&&n===0;return r.to?(0,x.jsxs)(D,{to:r.to,onClick:l,$highlight:i,children:[r.icon,(0,x.jsx)(k,{children:r.title})]}):(0,x.jsxs)(O,{$highlight:i,children:[r.icon,(0,x.jsx)(k,{children:r.title})]})},[a,l,t]);return(0,x.jsxs)(u,{justify:`flex-start`,align:`center`,ref:i,children:[c.map((e,t)=>(0,x.jsxs)(y.Fragment,{children:[d(e,t),t!==c.length-1||n?(0,x.jsx)(T,{}):null]},e.type===`menu`?`menu`:`item-${t}`)),n]})}var T=a(b.GoToIcon)`
  flex-shrink: 0;
  fill: ${l(`divider`)};
`,E=r`
  ${h()}

  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 1;
  min-width: 0;
  color: ${l(`text`)};
  font-size: 15px;
  height: 32px;
  font-weight: ${e=>e.$highlight?`500`:`inherit`};
  padding-inline: 8px;
  border-radius: 4px;
  margin-inline: -4px;

  &:first-child {
    margin-inline-start: 0;
  }
  max-width: 460px;
`,D=a(s)`
  ${E}
  cursor: var(--pointer);
  transition: background 100ms ease-in-out;

  &:hover,
  &:has([data-state="open"]) {
    background: ${l(`buttonNeutralHoverBackground`)};
    transition: none;
  }
`,O=a.span`
  ${E}
  cursor: default;
`,k=a.span`
  ${c()}
  min-width: 0;
`,A=n(w);export{A as t};