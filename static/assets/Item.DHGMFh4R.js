import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,o as n,r}from"./vendor-styled.BwgTP6aH.js";import{t as i}from"./dist.dut-wRGd.js";import{n as a,o,s}from"./styles.cFejLbLY.js";import{t as c}from"./Flex.Bv3wkDiz.js";import{t as l}from"./NavLink.CBCBQ5iB.js";import{t as u}from"./useRovingTabIndex.B5aCHmI8.js";import{T as d}from"./vendor-react.Dqadvo43.js";var f=e(t()),p=d();function m({image:e,title:t,subtitle:r,actions:a,small:o,border:s,to:c,keyboardNavigation:d,enableEllipsis:m,ref:x,...S}){let C=n(),w=!r,T=f.useRef(null);x&&(T=x);let{focused:E,...D}=u(T,!(d||c)),O=f.useCallback(()=>{T.current&&i(T.current,{scrollMode:`if-needed`,behavior:`auto`,block:`center`,boundary:window.document.body})},[T]),k=n=>(0,p.jsxs)(p.Fragment,{children:[e&&(0,p.jsx)(g,{children:e}),(0,p.jsxs)(v,{justify:w?`center`:void 0,column:!w,$selected:n,children:[(0,p.jsx)(_,{$small:o,$ellipsis:m,children:t}),r&&(0,p.jsx)(y,{$small:o,$selected:n,children:r})]}),a&&(0,p.jsx)(b,{$selected:n,gap:4,children:a})]});return c?(0,p.jsx)(h,{ref:T,$border:s,$small:o,activeStyle:{background:C.sidebarActiveBackground},...S,...D,onClick:e=>{S.onClick&&S.onClick(e),D.onClick(e)},onKeyDown:e=>{S.onKeyDown&&S.onKeyDown(e),D.onKeyDown(e)},onFocus:e=>{D.onFocus(e),O()},as:l,to:c,children:e=>k(!!e)}):(0,p.jsx)(h,{ref:T,$border:s,$small:o,$hover:!!S.onClick,...S,...D,onClick:S.onClick?e=>{S.onClick?.(e),D.onClick(e)}:void 0,onKeyDown:e=>{S.onKeyDown?.(e),D.onKeyDown(e)},onFocus:e=>{D.onFocus(e),O()},children:k(!1)})}var h=r.a`
  display: flex;
  padding: ${e=>e.$border===!1?0:`8px 0`};
  min-height: 32px;
  margin: ${e=>e.$border===!1?e.$small?`8px 0`:`16px 0`:0};
  border-bottom: 1px solid
    ${e=>e.$border===!1?`transparent`:e.theme.divider};

  &:last-child {
    border-bottom: 0;
  }

  &:focus-visible {
    outline: none;
  }

  &:${o},
  &:focus,
  &:focus-within {
    background: ${e=>e.$hover?e.theme.backgroundSecondary:`inherit`};
  }

  cursor: ${e=>e.to||e.onClick?`var(--pointer)`:`default`};
`,g=r(c)`
  padding-inline-end: 8px;
  max-height: 32px;
  align-items: center;
  user-select: none;
  flex-shrink: 0;
  align-self: center;
  color: ${s(`text`)};
`,_=r.p`
  font-size: ${e=>e.$small?14:16}px;
  font-weight: 500;
  ${e=>e.$ellipsis===!1?``:a()}
  line-height: ${e=>e.$small?1.3:1.2};
  margin: 0;
`,v=r(c)`
  flex-direction: column;
  flex-grow: 1;
  color: ${s(`text`)};
`,y=r.p`
  margin: 0;
  font-size: ${e=>e.$small?13:14}px;
  color: ${s(`textTertiary`)};
  margin-top: -2px;
  overflow-wrap: break-word;
`,b=r(c)`
  align-self: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${s(`textSecondary`)};
`;export{m as n,b as t};