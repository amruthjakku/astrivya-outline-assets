import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./lib.D-LW0i8N.js";import{r as n}from"./mobxreact.esm.DU7OAG4b.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{s as o}from"./styles.cFejLbLY.js";import{m as s}from"./Button.CzFKK27X.js";import{n as c,t as l}from"./useMenuAction.CmbINmkM.js";import{t as u}from"./Flex.Bv3wkDiz.js";import{t as d}from"./NudeButton.BHRqp1aY.js";import{t as f}from"./Tooltip.Cokrmf9l.js";import{t as p}from"./useRecentDocumentActions.D3lUAaGc.js";import{t as m}from"./useStores.DXwAR4yJ.js";import{t as h}from"./Desktop.DX8P80Kx.js";import{T as g}from"./vendor-react.Dqadvo43.js";var _=t(),v=e(r()),y=g(),b=10;function x(e){let{t}=a(),{documents:n}=m(),[r,i]=v.useState(!1),[o,u]=v.useState(!1),[g,_]=v.useState(!1),x=p(b),E=v.useMemo(()=>[s({name:t(`Recent`),actions:x})],[t,x]),D=l(E),O=v.useCallback(()=>{n.fetchRecentlyViewed({limit:b})},[n]);return v.useEffect(()=>{if(h.bridge&&`onNavigationStateChanged`in h.bridge)return _(!0),h.bridge.onNavigationStateChanged(e=>{i(e.canGoBack),u(e.canGoForward)})},[]),!h.isMacApp()||!g?null:(0,y.jsxs)(S,{gap:4,...e,children:[(0,y.jsx)(f,{content:t(`Go back`),disabled:!r,children:(0,y.jsx)(d,{"aria-label":t(`Go back`),disabled:!r,onClick:()=>h.bridge?.goBack(),children:(0,y.jsx)(w,{$enabled:r})})}),(0,y.jsx)(f,{content:t(`Go forward`),disabled:!o,children:(0,y.jsx)(d,{"aria-label":t(`Go forward`),disabled:!o,onClick:()=>h.bridge?.goForward(),children:(0,y.jsx)(C,{$enabled:o})})}),(0,y.jsx)(f,{content:t(`History`),children:(0,y.jsx)(c,{action:D,ariaLabel:t(`History`),onOpen:O,children:(0,y.jsx)(d,{"aria-label":t(`History`),children:(0,y.jsx)(T,{})})})})]})}var S=i(u)`
  position: absolute;
  inset-inline-end: 12px;
  top: 17px;

  button {
    cursor: default;
  }
`,C=i(_.ArrowIcon)`
  color: ${o(`textTertiary`)};
  opacity: ${e=>e.$enabled?.5:.15};
  transition: color 100ms ease-in-out;

  &:active,
  &:hover {
    opacity: ${e=>e.$enabled?1:.15};
  }

  [dir="rtl"] & {
    transform: rotate(180deg);
  }
`,w=i(C)`
  transform: rotate(180deg);
  flex-shrink: 0;

  [dir="rtl"] & {
    transform: rotate(0deg);
  }
`,T=i(_.ClockIcon)`
  color: ${o(`textTertiary`)};
  opacity: 0.5;
  transition: color 100ms ease-in-out;

  &:active,
  &:hover,
  [data-state="open"] & {
    opacity: 1;
  }
`,E=n(x);export{E as t};