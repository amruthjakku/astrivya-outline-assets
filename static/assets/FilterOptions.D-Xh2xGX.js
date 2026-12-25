import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{d as t}from"./vendor-es-toolkit.Cx1pY10s.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{t as o}from"./breakpoint.B4tC4E7T.js";import"./constants.DcFoqcYx.js";import{s}from"./styles.cFejLbLY.js";import{n as c,t as l}from"./Button.CzFKK27X.js";import{t as u}from"./Scrollable.UC9DGBVB.js";import{t as d}from"./Text.Dss-IlXm.js";import{r as ee}from"./Tooltip.Cokrmf9l.js";import{i as f,r as p,t as m}from"./Input.7WNR2gBa.js";import{t as h}from"./PaginatedList.B-XTgK6A.js";import{a as g,i as te,n as ne,t as _}from"./Drawer.DQnWUtXK.js";import{C as v,b as y,d as b,g as re,l as ie,m as ae,p as x,u as S,x as C}from"./useMenuAction.CmbINmkM.js";import{T as w}from"./vendor-react.Dqadvo43.js";var T=n(),E=e(r()),D=w(),O=({options:e,selectedKeys:n,className:r,onSelect:i,showFilter:o,showIcons:s=!0,fetchQuery:c,fetchQueryOptions:l,disclosure:u=!0,trigger:d,defaultOpen:f=!1,onOpenChange:p,...m})=>{let{t:w}=a(),O=ee(),P=E.useRef(null),F=E.useRef(null),[I,L]=E.useState(f),[R,z]=E.useState(f),B=E.useCallback(e=>{L(e),e||z(!1),p?.(e)},[p]),V=e.filter(e=>n.includes(e.key)),[H,U]=E.useState(``),W=E.useDeferredValue(H),G=V.length?V.map(e=>e.label).join(`, `):``,K=E.useCallback(e=>{let t=()=>{i(e.key),B(!1)},r=e.icon&&s?(0,D.jsx)(y,{"aria-hidden":!0,children:e.icon}):void 0;return O?(0,D.jsxs)(re,{onClick:t,children:[r,(0,D.jsx)(C,{children:e.label}),(0,D.jsx)(v,{"aria-hidden":!0,children:n.includes(e.key)?(0,D.jsx)(T.CheckmarkIcon,{size:18}):null})]},e.key):(0,D.jsx)(S,{icon:r,label:e.label,onClick:t,selected:n.includes(e.key)},e.key)},[i,B,s,n,O]),q=E.useCallback(e=>{U(e.target.value)},[]),J=E.useMemo(()=>{let r=t(W.toLowerCase());return(W?e.filter(e=>t(e.label).toLowerCase().includes(r)):e).sort((e,i)=>{let a=n.includes(e.key),o=n.includes(i.key);if(a&&!o)return-1;if(!a&&o)return 1;if(W){let n=t(e.label).toLowerCase().startsWith(r),a=t(i.label).toLowerCase().startsWith(r);if(n&&!a)return-1;if(!n&&a)return 1}return 0})},[e,W,n]),Y=E.useCallback(e=>{if(!(e.nativeEvent.isComposing||e.shiftKey))switch(e.stopPropagation(),e.key){case`Escape`:B(!1);break;case`Enter`:J.length===1&&(e.preventDefault(),i(J[0].key),B(!1));break;case`ArrowDown`:e.preventDefault(),(F.current?.firstElementChild)?.focus()}},[J,i,B]),se=E.useCallback(e=>{P.current?.focus(),e.key===`Backspace`&&U(e=>e.slice(0,-1))},[]);E.useEffect(()=>{I?O||P.current?.focus():U(``)},[I,O]);let X=o||e.length>10,Z=m.defaultLabel||w(`Filter options`),Q=d??(0,D.jsx)(N,{className:r,icon:V[0]?.key&&V[0]?.icon,disclosure:u,neutral:!0,children:V.length?G:Z}),$=(0,D.jsx)(h,{listRef:F,options:{query:H,...l},items:J,fetch:c,renderItem:K,onEscape:se,heading:X&&!O?(0,D.jsx)(k,{}):void 0,empty:(0,D.jsx)(oe,{})});return O?(0,D.jsxs)(_,{open:I,onOpenChange:B,children:[(0,D.jsx)(g,{asChild:!0,children:Q}),(0,D.jsxs)(ne,{"aria-label":Z,"aria-describedby":void 0,children:[(0,D.jsx)(te,{children:Z}),X&&(0,D.jsx)(j,{ref:P,value:H,onChange:q,onKeyDown:Y,placeholder:`${w(`Filter`)}…`,margin:0}),(0,D.jsx)(M,{hiddenScrollbars:!0,children:$})]})]}):(0,D.jsx)(ae,{variant:`dropdown`,children:(0,D.jsxs)(ie,{open:I,onOpenChange:B,children:[(0,D.jsx)(x,{children:Q}),(0,D.jsxs)(b,{"aria-label":Z,align:`start`,maxHeight:`75vh`,skipAnimation:R,children:[$,X&&(0,D.jsx)(A,{ref:P,value:H,onChange:q,onKeyDown:Y,placeholder:`${w(`Filter`)}…`,autoFocus:!0})]})]})})},oe=()=>{let{t:e}=a();return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(k,{}),(0,D.jsx)(d,{size:`small`,type:`tertiary`,style:{marginLeft:6},children:e(`No results`)})]})},k=i.div`
  height: 30px;
`,A=i(m)`
  position: absolute;
  width: 100%;
  border: none;
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
  overflow: hidden;
  margin: 0;
  top: 0;
  left: 0;
  right: 0;

  ${f} {
    border: none;
    border-radius: 0;
    border-bottom: 1px solid ${s(`divider`)};
    background: ${s(`menuBackground`)};
    margin: 0;
  }

  ${p} {
    font-size: 14px;
  }
`,j=i(m)`
  /* "none" keeps an auto basis so the input retains its natural height; a
     flexible/0% basis would collapse it and overlap the list below. */
  flex: none;
  margin: 0 6px 6px;

  ${p} {
    /* 16px avoids iOS zooming the viewport when the input is focused. */
    font-size: 16px;
  }
`,M=i(u)`
  max-height: 75vh;
`,N=i(l)`
  box-shadow: none;
  text-transform: none;
  border-color: transparent;
  height: auto;

  &:hover {
    background: transparent;
  }

  ${c} {
    line-height: 28px;
    min-height: auto;
  }

  ${o(`mobile`,`tablet`)`
    && {
      height: ${44}px;
    }

    && ${c} {
      min-height: ${44}px;
    }
  `};
`;export{O as t};