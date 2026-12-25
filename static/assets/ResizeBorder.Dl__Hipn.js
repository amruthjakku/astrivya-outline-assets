import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{a as t,l as n,r}from"./vendor-styled.BwgTP6aH.js";import{a as i}from"./Button.CzFKK27X.js";import{s as a}from"./styles.cFejLbLY.js";import{t as o}from"./useEventListener.DWpPMKe4.js";var s=e(n()),c=100,l=.55;function u({measure:e,onResize:t,onResizeEnd:n,min:r,max:i,limit:a}){let[c,l]=s.useState(!1),u=s.useCallback(n=>{n.preventDefault();let o=e(n);o!==void 0&&t(d(o,{min:r,max:i,limit:a}))},[e,t,r,i,a]),f=s.useCallback(()=>{l(!1),n?.()},[n]),p=s.useCallback(e=>{e.preventDefault(),l(!0)},[]);return o(`mousemove`,u,c?document:null),o(`mouseup`,f,c?document:null),o(`blur`,f,c?window:null),s.useEffect(()=>{if(c)return document.body.style.cursor=`col-resize`,()=>{document.body.style.cursor=``}},[c]),{isResizing:c,startResize:p}}function d(e,{min:t,max:n,limit:r=c}){return n!==void 0&&e>n?n+f(e-n,r):t!==void 0&&e<t?t-f(t-e,r):e}function f(e,t){return e*t*l/(t+l*e)}var p=r.div`
  position: absolute;
  top: 0;
  bottom: 0;
  inset-inline-end: ${e=>e.dir===`right`?`auto`:`-1px`};
  inset-inline-start: ${e=>e.dir===`right`?`-1px`:`auto`};
  width: 2px;
  cursor: col-resize;
  ${i()}

  ${e=>!e.$transparent&&t`
      &:hover {
        transition-delay: 500ms;
        transition: background 250ms ease-in-out;
        background: ${a(`sidebarActiveBackground`)};
      }
    `}

  &:after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    inset-inline-end: -4px;
    width: 10px;
    ${i()}
  }
`;export{u as n,p as t};