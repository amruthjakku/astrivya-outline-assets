import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{a as n,l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{n as a}from"./dist.CfawVbht.js";import{a as o}from"./styles.cFejLbLY.js";import{T as s}from"./vendor-react.Dqadvo43.js";var c=e(r()),l=s();function u({shadow:e,topShadow:t,bottomShadow:n,hiddenScrollbars:r,fadeTo:i,flex:o,overflow:s,children:u,ref:f,...m}){let[h,g]=c.useState(!1),[_,v]=c.useState(!1),y=t!==void 0||n!==void 0,b=!!i&&(!y||!!t),x=!!i&&(!y||!!n),S=!!(e||t||b),C=!!(e||n||x),w=c.useCallback(e=>{let t=e.scrollTop;g(S&&t>0);let n=e.scrollHeight-e.clientHeight;v(C&&n-t>1)},[S,C]),T=c.useCallback(e=>{w(e.currentTarget)},[w]),E=c.useCallback(e=>{if(!e)return;w(e);let t=new ResizeObserver(()=>w(e));t.observe(e);for(let n of Array.from(e.children))t.observe(n);return()=>t.disconnect()},[w]),D=a([E,f]);return(0,l.jsxs)(p,{ref:D,onScroll:T,$flex:o,$hiddenScrollbars:r,$topShadow:S&&!b,$bottomShadow:C&&!x,$topShadowVisible:h,$bottomShadowVisible:_,$overflow:s,...m,children:[i&&b&&(0,l.jsx)(d,{to:i,visible:h,top:!0}),u,i&&x&&(0,l.jsx)(d,{to:i,visible:_,bottom:!0})]})}var d=i.div`
  --height: 1.5em;
  position: sticky;
  ${e=>e.top&&n`
      top: 0;
      background: linear-gradient(to bottom, ${e.to}, transparent);
      margin-bottom: calc(-1 * var(--height));
    `}
  ${e=>e.bottom&&n`
      bottom: 0;
      background: linear-gradient(to top, ${e.to}, transparent);
      margin-top: calc(-1 * var(--height));
    `}

  flex-shrink: 0;
  height: var(--height);
  width: calc(100% - var(--scrollbar-width, 0px));
  pointer-events: none;
  opacity: ${e=>+!!e.visible};
  transition: opacity 100ms ease-in-out;
  z-index: 1;
`,f=n`
  content: "";
  display: block;
  position: sticky;
  z-index: 2;
  flex-shrink: 0;
  height: 1px;
  pointer-events: none;
  /* Extends the line across the padding without changing the layout. */
  border-image: linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.1)) fill 0 /
    0 / 0 100vw;
  transition: opacity 100ms ease-in-out;
`,p=i.div`
  position: relative;
  display: ${e=>e.$flex?`flex`:`block`};
  flex-direction: column;
  height: 100%;
  overflow-y: ${e=>e.$overflow?e.$overflow:`auto`};
  overflow-x: ${e=>e.$overflow?e.$overflow:`hidden`};
  overscroll-behavior: none;
  -webkit-overflow-scrolling: touch;

  ${e=>e.$topShadow&&n`
      &::before {
        ${f}
        top: 0;
        margin-bottom: -1px;
        opacity: ${+!!e.$topShadowVisible};
      }
    `}

  ${e=>e.$bottomShadow&&n`
      &::after {
        ${f}
        bottom: 0;
        margin-top: -1px;
        opacity: ${+!!e.$bottomShadowVisible};
      }
    `}

  ${e=>e.$hiddenScrollbars&&o()}
`,m=t(u);export{m as t};