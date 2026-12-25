import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{A as t,R as n}from"./vendor-es-toolkit.Cx1pY10s.js";import{r}from"./mobxreact.esm.DU7OAG4b.js";import{t as i}from"./lib.D-LW0i8N.js";import{l as a,r as o}from"./vendor-styled.BwgTP6aH.js";import{t as s}from"./useTranslation.BGtxQGIs.js";import{T as c,u as l}from"./vendor-react.Dqadvo43.js";import{t as u}from"./plans.D5E1ysN2.js";import{s as d}from"./styles.cFejLbLY.js";import{n as f,t as p}from"./usePlanName.B60Y5bJx.js";import{t as m}from"./Flex.Bv3wkDiz.js";import{n as h}from"./routeHelpers.Bd4TYKXs.js";import{t as g}from"./Scrollable.UC9DGBVB.js";import{t as _}from"./Tooltip.Cokrmf9l.js";import{t as v}from"./useSettingsConfig.C7gHBCTo.js";import{t as y}from"./useLocationSelector.CRlUUMQv.js";import{t as b}from"./useStores.DXwAR4yJ.js";import{t as x}from"./isCloudHosted.B1QgjRS0.js";import"./routeHelpers.orvlUwhp.js";import{i as S,o as C,t as w}from"./SidebarLink.JlYVrVr7.js";import{V as T,q as E}from"./useRecentDocumentActions.D3lUAaGc.js";import{t as D}from"./HistoryNavigation.0PFdEuqd.js";import{r as O}from"./error.DaUZLXtX.js";import{n as k}from"./UserHoverCard.CSDdvz5s.js";import{m as A,t as j}from"./ApiClient.DkHbZk_J.js";import{t as M}from"./Logger.PF3NqZTG.js";var N=i(),P=e(a()),F=c();function I(){let[e,t]=(0,P.useState)(-1),{t:n}=s();return(0,P.useEffect)(()=>{async function e(){try{let e=await j.post(`/installation.info`);e.data&&e.data.versionsBehind>=0&&t(e.data.versionsBehind)}catch(e){M.error(`Failed to load version info`,O(e))}}e()},[]),(0,F.jsx)(w,{target:`_blank`,href:`https://github.com/outline/outline/releases`,label:(0,F.jsxs)(F.Fragment,{children:[`v`,A,e>=0&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`br`,{}),(0,F.jsx)(L,{children:e===0?n(`Up to date`):n(`{{ releasesBehind }} versions behind`,{releasesBehind:e,count:e})})]})]})})}var L=o(k)`
  margin-inline-start: 0;
`;function R(){let{integrations:e}=b(),{t:r}=s(),i=l(),a=y(e=>e.pathname),o=v(),c=n(t(o.filter(t=>t.group===r(`Integrations`)&&t.pluginId&&!t.locked?e.findByService(t.pluginId):!0),e=>+!!e.locked),`group`),u=(0,P.useCallback)(()=>{i.push(`/home`)},[i]);return(0,F.jsxs)(S,{canCollapse:!1,children:[(0,F.jsx)(C,{title:r(`Back to app`),image:(0,F.jsx)(H,{}),onClick:u}),(0,F.jsx)(m,{auto:!0,column:!0,children:(0,F.jsxs)(g,{shadow:!0,children:[Object.keys(c).map(e=>(0,F.jsx)(E,{children:(0,F.jsx)(T,{title:e,children:c[e].map(e=>(0,F.jsx)(w,{to:e.path,onClickIntent:e.preload,active:e.path.startsWith(h(`templates`))||e.path.startsWith(h(`groups`))?a.startsWith(e.path):void 0,icon:(0,F.jsx)(e.icon,{}),label:e.locked&&e.entitlement?(0,F.jsx)(z,{name:e.name,feature:e.entitlement}):e.name},e.path))})},e)),!x&&(0,F.jsxs)(E,{children:[(0,F.jsx)(T,{title:r(`Installation`)}),(0,F.jsx)(I,{})]})]})}),(0,F.jsx)(D,{})]})}function z({name:e,feature:t}){let{t:n}=s(),r=f.getMinimumPlan(t)??u.Enterprise,i=n(`Available on {{ planName }}`,{planName:p(r)});return(0,F.jsxs)(B,{children:[e,(0,F.jsx)(_,{content:i,children:(0,F.jsx)(V,{role:`img`,"aria-label":i,children:(0,F.jsx)(N.PadlockIcon,{size:16})})})]})}var B=o.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`,V=o.span`
  display: flex;
  flex-shrink: 0;
  color: ${d(`textTertiary`)};
  opacity: 0.5;
`,H=o(N.BackIcon)`
  margin-inline-start: 4px;

  [dir="rtl"] & {
    transform: rotate(180deg);
  }
`,U=r(R);export{U as default};