import"./rolldown-runtime.9C0vUP4u.js";import{r as e}from"./mobxreact.esm.DU7OAG4b.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{t as r}from"./useTranslation.BGtxQGIs.js";import{t as i}from"./Avatar.tpqr4Si7.js";import{t as a}from"./Flex.Bv3wkDiz.js";import{s as o}from"./styles.cFejLbLY.js";import{o as s}from"./Tooltip.Cokrmf9l.js";import{t as c}from"./Avatar.lCo3UjQm.js";import{T as l}from"./vendor-react.Dqadvo43.js";t();var u=l();function d({users:e,overflow:t=0,size:n=c.Large,limit:a=8,renderAvatar:o=i,showTooltip:l=!0,...d}){let{t:m}=r(),g=e.filter(Boolean),_=t===1&&g.length-a===1,v=g.slice(-(_?a+1:a)),y=o;return t>0&&!_&&v.unshift({id:`overflow`,initial:`${e.length?`+`:``}${t}`,name:m(`{{count}} more user`,{count:t})}),(0,u.jsxs)(h,{$size:n,...d,children:[v.map((e,t)=>{let r=t===0;return(0,u.jsx)(y,{showTooltip:l,model:e,size:n,style:{marginRight:r?0:-Math.round(n/7),...r||v.length===1?{}:{clipPath:`url(#${p(n)})`}}},e.id)}),(0,u.jsx)(s,{children:(0,u.jsx)(f,{size:n})})]})}function f({size:e}){return(0,u.jsx)(m,{width:`25`,height:`28`,viewBox:`0 0 25 28`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:(0,u.jsx)(`clipPath`,{id:p(e),children:(0,u.jsx)(`path`,{transform:e===28?``:`scale(${e/28})`,d:`M14.0633 0.5C18.1978 0.5 21.8994 2.34071 24.3876 5.24462C22.8709 7.81315 22.0012 10.8061 22.0012 14C22.0012 17.1939 22.8709 20.1868 24.3876 22.7554C21.8994 25.6593 18.1978 27.5 14.0633 27.5C6.57035 27.5 0.5 21.4537 0.5 14C0.5 6.54628 6.57035 0.5 14.0633 0.5Z`})})})}function p(e){return`facepile-${e}`}var m=n.svg`
  position: absolute;
  top: 0;
  left: 0;
`,h=n(a)`
  align-items: center;
  flex-direction: row-reverse;
  cursor: var(--pointer);

  // Every avatar but the first in the DOM order is clipped on its right edge,
  // move the initials left by half of what is removed so they stay centered on
  // the part that remains visible.
  > *:not(:first-child) {
    --initials-inset: ${e=>e.$size/10}px;
  }

  *:hover {
    clip-path: none !important;
    box-shadow: 0 0 0 2px ${o(`background`)};
    --initials-inset: 0;
  }
`,g=e(d);export{g as t};