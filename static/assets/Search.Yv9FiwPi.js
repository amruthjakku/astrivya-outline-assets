import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{n}from"./vendor-shared.Ds-SOA0R.js";import{t as r}from"./query-string.Cb4Q1Mj4.js";import{l as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{T as s,p as c,t as l,u}from"./vendor-react.Dqadvo43.js";import{t as d}from"./breakpoint.B4tC4E7T.js";import{i as ee}from"./constants.DcFoqcYx.js";import{n as te,r as f}from"./PaginatedList.B-XTgK6A.js";import{t as ne}from"./DocumentListItem.T7SHPEpt.js";import{t as re}from"./DocumentSelectionToolbar.CLydEBkT.js";import{n as p,t as m}from"./Fade.CP0-Qlju.js";import{t as h}from"./Flex.Bv3wkDiz.js";import{t as ie}from"./LoadingIndicator.BhZ2Z64b.js";import{t as ae}from"./ModelSelectionContext.De0CPMt6.js";import{t as oe}from"./RegisterKeyDown.FrAiNU-u.js";import{t as se}from"./Scene.IRW3Wk77.js";import{t as g}from"./Text.Dss-IlXm.js";import{t as ce}from"./usePaginatedRequest.BR0na4AH.js";import{t as le}from"./useQuery.Du3BYflk.js";import{t as ue}from"./useStores.DXwAR4yJ.js";import{t as de}from"./useUserLocale.EvbDdLhW.js";import{m as fe}from"./stores.COc80eYJ.js";import{t as pe}from"./events.Br63k2Vy.js";import{C as me}from"./routeHelpers.orvlUwhp.js";import{o as _,t as he}from"./urls.B3AHE0mB.js";import{t as v}from"./FilterOptions.D-Xh2xGX.js";import{t as ge}from"./FilterIcon.CqMrYoCy.js";import{t as _e}from"./lib.D-LW0i8N.js";import{o as y,s as b}from"./styles.cFejLbLY.js";import{t as x}from"./NudeButton.BHRqp1aY.js";import{t as S}from"./Tooltip.Cokrmf9l.js";import{t as C}from"./useRovingTabIndex.B5aCHmI8.js";import{i as w,r as T,t as E}from"./Input.7WNR2gBa.js";import{A as ve,W as D,ct as O,wt as k}from"./vendor-date.DXB1Lh5I.js";import{D as A}from"./vendor-es-toolkit.Cx1pY10s.js";import{a as ye,d as j,f as be,i as xe,l as M,o as N,r as P,s as F,t as Se,u as I}from"./filterOptions.CPPKb3sr.js";import{t as L}from"./filters.B2kACrAT.js";import{d as R,h as z,n as B,p as V,t as H}from"./date.CQ34MbSV.js";import{t as Ce}from"./Calendar.BTBSeCHl.js";import{t as U}from"./Button.CzFKK27X.js";var W=e(i()),G=_e(),K=s();function q({icon:e,label:t,value:n,disclosure:r}){return(0,K.jsxs)(K.Fragment,{children:[e&&(0,K.jsx)(Te,{"aria-hidden":!0,children:e}),(0,K.jsx)(Ee,{type:n?`secondary`:void 0,children:t}),n&&(0,K.jsx)(De,{weight:`bold`,ellipsis:!0,children:n}),r&&(0,K.jsx)(ke,{size:20,"aria-hidden":!0})]})}function J({label:e,onClick:t}){return(0,K.jsx)(S,{content:e,children:(0,K.jsx)(Oe,{"aria-label":e,onClick:t,children:(0,K.jsx)(G.CloseIcon,{size:18})})})}var Y=a.div`
  display: inline-flex;
  align-items: stretch;
  max-width: 100%;
  height: 28px;
  border: 1px solid ${b(`buttonNeutralBorder`)};
  border-radius: 8px;
  overflow: hidden;
  user-select: none;
  font-size: 13px;
  font-weight: 450;
  color: ${b(`text`)};

  &:has(:focus-visible) {
    border-color: ${b(`inputBorderFocused`)};
  }

  ${d(`mobile`,`tablet`)`
    height: 36px;
    font-size: 15px;
  `};
`,X=a.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 100%;
  padding: 0 4px 0 7px;
  margin: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: var(--pointer);
  transition: background 100ms ease-out;

  &:${y},
  &[aria-expanded="true"] {
    background: ${b(`buttonNeutralHoverBackground`)};
  }

  &:focus-visible {
    outline: none;
  }
`,we=a.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding: 0 4px 0 6px;
`,Te=a.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-inline-start: -2px;
  color: ${b(`textTertiary`)};

  svg {
    width: 18px;
    height: 18px;
  }
`,Ee=a(g)`
  flex-shrink: 0;
  white-space: nowrap;
`,De=a(g)`
  max-width: 240px;
`,Oe=a(x)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 24px;
  height: auto;
  padding-inline-end: 2px;
  border-radius: 0;
  border-inline-start: 1px solid transparent;
  color: ${b(`textTertiary`)};
  transition:
    background 100ms ease-out,
    border-color 100ms ease-out,
    color 100ms ease-out;

  &:${y},
  &:focus-visible {
    color: ${b(`text`)};
    background: ${b(`buttonNeutralHoverBackground`)};
    border-color: ${b(`buttonNeutralBorder`)};
  }

  &:focus-visible {
    outline: none;
  }

  ${d(`mobile`,`tablet`)`
    width: 32px;
  `};
`,ke=a(G.DisclosureIcon)`
  flex-shrink: 0;
  margin-inline-start: -3px;
  color: ${b(`textTertiary`)};
`;function Ae({filters:e,onSelect:t}){let{t:n}=o(),r=(0,W.useCallback)(e=>{e&&t(e)},[t]),i=(0,W.useMemo)(()=>e.map(e=>({key:e.id,label:e.label,icon:e.icon})),[e]);return(0,K.jsx)(Y,{children:(0,K.jsx)(v,{options:i,selectedKeys:je,onSelect:r,defaultLabel:n(`More filters`),trigger:(0,K.jsx)(X,{"aria-label":n(`More filters`),children:(0,K.jsx)(q,{icon:(0,K.jsx)(ge,{}),label:n(`More`),disclosure:!0})})})})}var je=[];function Me(e){let{t}=o();return(0,K.jsxs)(Y,{children:[(0,K.jsx)(we,{children:(0,K.jsx)(q,{icon:(0,K.jsx)(G.DocumentIcon,{}),label:t(`Document`),value:e.document.displayTitle})}),(0,K.jsx)(J,{label:t(`Remove document filter`),onClick:e.onRemove})]})}function Ne({searchQuery:e}){let{t}=o(),n=(0,W.useRef)(null),{focused:r,...i}=C(n,!1);return(0,K.jsxs)(Pe,{to:me({query:e.query}),ref:n,...i,children:[e.query,(0,K.jsx)(S,{content:t(`Remove search`),children:(0,K.jsx)(Z,{"aria-label":t(`Remove search`),onClick:async t=>{t.preventDefault(),await e.delete()},children:(0,K.jsx)(G.CloseIcon,{})})})]})}var Z=a(x)`
  opacity: 0;
  color: ${b(`textTertiary`)};

  &:focus,
  &:${y} {
    opacity: 1;
    color: ${b(`text`)};
  }
`,Pe=a(l)`
  display: flex;
  justify-content: space-between;
  color: ${b(`textSecondary`)};
  cursor: var(--pointer);
  padding: 1px 8px;
  border-radius: 4px;
  line-height: 24px;
  font-size: 14px;
  margin: 0 -8px;

  &:focus-visible {
    outline: none;
  }

  &:focus,
  &:${y} {
    color: ${b(`text`)};
    background: ${b(`backgroundSecondary`)};

    ${Z} {
      opacity: 1;
    }
  }
`;function Fe({onEscape:e,ref:t}){let{searches:n}=ue(),{t:r}=o();W.useEffect(()=>{n.fetchPage({source:`app`})},[n]);let i=n.recent.length?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Ie,{children:r(`Recent searches`)}),(0,K.jsx)(Le,{ref:t,onEscape:e,"aria-label":r(`Recent searches`),items:n.recent,children:()=>n.recent.map(e=>(0,K.jsx)(Ne,{searchQuery:e},e.id))})]}):null;return(0,K.jsx)(m,{animate:!n.recent.length,children:i})}var Ie=a.h2`
  font-weight: 500;
  font-size: 14px;
  line-height: 1.5;
  color: ${b(`textSecondary`)};
  margin: 12px 0 0;
`,Le=a(f)`
  padding: 0;
  margin-top: 8px;
`,Re=t(Fe);function ze({defaultValue:e,ref:t,...n}){return W.useEffect(()=>{let n=(e||``).length;t.current?.setSelectionRange(n,n);let r=setTimeout(()=>{t.current?.focus()},100);return()=>{clearTimeout(r)}},[t,e]),(0,K.jsx)(Be,{...n,type:`search`,icon:(0,K.jsx)(Ve,{}),defaultValue:e,ref:t,spellCheck:`false`,margin:`0 0 12px`,autoFocus:!0})}var Be=a(E)`
  ${w} {
    border-color: transparent;
    border-radius: 10px;
    background: ${b(`backgroundSecondary`)};
    transition:
      background 100ms ease-out,
      border-color 100ms ease-out;
  }

  &:focus-within ${w} {
    border-color: ${b(`inputBorderFocused`)};
    background: ${b(`background`)};
  }

  ${T} {
    height: 46px;
    padding-inline-start: 12px;
    font-size: 17px;
  }
`,Ve=a(G.SearchIcon)`
  margin-inline-start: 4px;
  color: ${b(`textTertiary`)};
`,He=({sort:e,direction:t,onSelect:n})=>{let{t:r}=o(),i=(0,W.useMemo)(()=>[{key:`relevance-DESC`,label:r(`Relevance`),icon:(0,K.jsx)(G.SortDescendingIcon,{size:20})},{key:`updatedAt-DESC`,label:r(`Recently updated`),icon:(0,K.jsx)(G.SortDescendingIcon,{size:20})},{key:`updatedAt-ASC`,label:r(`Least recently updated`),icon:(0,K.jsx)(G.SortAscendingIcon,{size:20})},{key:`createdAt-DESC`,label:r(`Newest`),icon:(0,K.jsx)(G.SortDescendingIcon,{size:20})},{key:`createdAt-ASC`,label:r(`Oldest`),icon:(0,K.jsx)(G.SortAscendingIcon,{size:20})},{key:`title-ASC`,label:r(`A → Z`),icon:(0,K.jsx)(G.SortAscendingIcon,{size:20})},{key:`title-DESC`,label:r(`Z → A`),icon:(0,K.jsx)(G.SortDescendingIcon,{size:20})}],[r]),a=e&&t?`${e}-${t}`:`relevance-DESC`,s=e=>{let[t,r]=e.split(`-`);n(t,r)},c=i.find(e=>e.key===a)?.label??r(`Relevance`);return(0,K.jsxs)(Ue,{children:[r(`Sorted by`),(0,K.jsx)(v,{showFilter:!1,showIcons:!1,options:i,selectedKeys:[a],onSelect:s,defaultLabel:r(`Sort`),trigger:(0,K.jsxs)(We,{children:[c,(0,K.jsx)(Ge,{size:20,"aria-hidden":!0})]})})]})},Ue=a.div`
  display: flex;
  align-items: center;
  gap: 4px;
`,We=a.button`
  display: inline-flex;
  align-items: center;
  margin: 0;
  padding: 0 0 0 2px;
  border: 0;
  border-radius: 4px;
  background: none;
  font: inherit;
  font-weight: 500;
  color: ${b(`text`)};
  cursor: var(--pointer);

  &:${y},
  &[aria-expanded="true"] {
    text-decoration: underline;
  }
`,Ge=a(G.DisclosureIcon)`
  color: ${b(`textTertiary`)};
`,Ke=`true`,qe=`custom`;function Je(){let{t:e}=o();return(0,W.useMemo)(()=>Ye(e),[e])}function Ye(e){return[{type:`select`,id:`collectionId`,label:e(`Collection`),icon:(0,K.jsx)(G.CollectionIcon,{}),pinned:!0,isAvailable:({document:e})=>!e,...Q,useOptions:Se},{type:`select`,id:`userId`,label:e(`Edited by`),icon:(0,K.jsx)(G.UserIcon,{}),pinned:!0,...Q,operators:[`eq`,`in`],useOptions:N},{type:`select`,id:`status`,label:e(`Status`),icon:(0,K.jsx)(G.DoneIcon,{}),pinned:!0,operators:[`eq`,`in`],isValidValue:dt,selection:`match`,multiple:!0,defaultValues:[L.Published,L.Draft],useOptions:xe,legacy:{param:`statusFilter`,operator:`in`},toFilter:e=>ut([...e.eq??[],...e.in??[]])},{type:`select`,id:`updatedAt`,label:e(`Updated`),icon:(0,K.jsx)(G.CalendarIcon,{}),...rt,legacy:{param:`dateFilter`,operator:`gte`,map:I}},{type:`select`,id:`createdById`,label:e(`Created by`),icon:(0,K.jsx)(G.EditIcon,{}),...Q,operators:[`eq`,`in`],useOptions:N},{type:`select`,id:`ownerIds`,label:e(`Owned by`),icon:(0,K.jsx)(G.ProfileIcon,{}),...Q,operators:[`eq`,`in`],useOptions:N},{type:`select`,id:`createdAt`,label:e(`Created`),icon:(0,K.jsx)(G.CalendarIcon,{}),...rt},{type:`select`,id:`publishedAt`,label:e(`Published`),icon:(0,K.jsx)(G.CalendarIcon,{}),...rt},{type:`select`,id:`templateId`,label:e(`Template`),icon:(0,K.jsx)(G.NewDocumentIcon,{}),...Q,useOptions:ye},{type:`toggle`,id:`titleOnly`,label:e(`Title only`),icon:(0,K.jsx)(G.CaseSensitiveIcon,{}),legacyParam:`titleFilter`}]}function Xe(e,t){let n={},r=(t,r)=>{if(!e.operators.includes(t))return;let i=ct(t,r).filter(n=>e.isValidValue(n,t));(i.length>0||st(t))&&(n[t]=[...n[t]??[],...i])};for(let[n,i]of t.entries()){let t=nt(n);t?.field===e.id&&r(t.operator,i)}let{legacy:i}=e;if(i&&Object.keys(n).length===0)for(let e of t.getAll(i.param))for(let t of e.split(`,`).filter(Boolean)){let e=i.map?i.map(t):t;e&&r(i.operator,e)}return n}function Ze(e,t){if(e.type===`toggle`){let n=_(t.get(e.id))||!!e.legacyParam&&_(t.get(e.legacyParam));return{isSet:n,values:n?[Ke]:[]}}let n=Xe(e,t),r=Object.keys(n).length>0,i=e.selection===`date`,a=i?n.gte??[]:A([...n.eq??[],...n.in??[]]),o=r||!e.defaultValues?n:{in:e.defaultValues},s=e.toFilter?e.toFilter(o):lt(e.id,i?ot(o):o),c=n.gte?.find(R),l=n.lte?.find(R);return{isSet:r,values:a.length>0?a:e.defaultValues??[],apiFilter:s,range:i&&(c||l)?{from:c,to:l}:void 0}}function Qe(e,t){return Ze(e,t).range}function $e(e,t,n){if(e.type===`toggle`){let r=it(e,n);return r[e.id]=t?.length?Ke:void 0,r}return t?.length?e.selection===`date`?at(e,{gte:[t[0]]},n):at(e,t.length===1?{eq:t}:{in:t},n):it(e,n)}function et(e,t,n){let r=e.from?V(e.from):null,i=e.to?V(e.to):null;if(r&&i)return B(r,i,n);if(r)return t(`From {{ date }}`,{date:B(r,null,n)});if(i)return t(`Until {{ date }}`,{date:B(null,i,n)})}function tt(e,t,n){return at(e,{gte:[t.from],lte:[t.to]},n)}function nt(e){let t=e.lastIndexOf(`.`);if(t===-1)return{field:e,operator:`eq`};let n=F.safeParse(e.slice(t+1));return n.success?{field:e.slice(0,t),operator:n.data}:void 0}var Q={operators:[`eq`,`neq`,`in`,`notIn`],isValidValue:(e,t)=>j(`uuid`,e,t),selection:`match`},rt={operators:[...M],isValidValue:(e,t)=>j(`date`,e,t),selection:`date`,useOptions:P};function it(e,t){let n={};for(let r of t.keys())nt(r)?.field===e.id&&(n[r]=void 0);let r=e.type===`toggle`?e.legacyParam:e.legacy?.param;return r&&(n[r]=void 0),n}function at(e,t,n){let r=it(e,n);for(let n of F.options){let i=t[n];i?.length&&(r[`${e.id}.${n}`]=$(n)?i:i[0])}return r}function ot(e){let t={...e};for(let n of M)t[n]=e[n]?.map(e=>{let t=R(e)?V(e):null;return t?(n===`gt`||n===`gte`?k(t):O(t)).toISOString():e});return t}function st(e){return e===`isNull`||e===`isNotNull`}function $(e){return e===`in`||e===`notIn`}function ct(e,t){return st(e)?[]:$(e)?t.split(`,`).filter(Boolean):[t]}function lt(e,t){let n=F.options.flatMap(n=>{let r=t[n];return r?st(n)?[{field:e,operator:n}]:$(n)?[{field:e,operator:n,value:r}]:r.length>1&&(n===`eq`||n===`neq`)?[{field:e,operator:n===`eq`?`in`:`notIn`,value:r}]:r.map(t=>({field:e,operator:n,value:t})):[]});if(n.length!==0)return n.length===1?n[0]:{operator:`AND`,filters:n}}function ut(e){let t=A(e).filter(dt).map(be);if(t.length!==0)return t.length===1?t[0]:{operator:`OR`,filters:t}}function dt(e){return Object.values(L).includes(e)}function ft(e){let{t}=o(),{filter:n,onChange:r}=e;return n.type===`select`?(0,K.jsx)(pt,{...e,filter:n}):(0,K.jsxs)(Y,{children:[(0,K.jsx)(we,{children:(0,K.jsx)(q,{icon:n.icon,label:n.label})}),(0,K.jsx)(J,{label:t(`Remove filter`),onClick:()=>r(n,void 0)})]})}var pt=t(function({filter:e,values:t,isSet:n,defaultOpen:r,onChange:i,onOpenChange:a,rangeLabel:s,onCustomRange:c}){let{t:l}=o(),u=e.useOptions(),{multiple:d}=e,ee=e.selection===`date`&&!!c,te=(0,W.useMemo)(()=>ee?[...u.options,{key:qe,label:`${l(`Custom`)}…`}]:u.options,[ee,u.options,l]),f=(0,W.useMemo)(()=>u.options.filter(e=>t.includes(e.key)),[u.options,t]),ne=(0,W.useCallback)(n=>{if(!n)return;if(n===`custom`){c?.(e);return}if(!d){i(e,[n]);return}let r=t.includes(n)?t.filter(e=>e!==n):[...t,n];i(e,r.length?r:void 0)},[e,d,t,i,c]),re=(0,W.useCallback)(t=>a?.(e,t),[e,a]),p=n?f:[],m=p.length===1&&p[0].icon?p[0].icon:e.icon;return(0,K.jsxs)(Y,{children:[(0,K.jsx)(v,{options:te,selectedKeys:s?[qe]:t,onSelect:ne,fetchQuery:u.fetchQuery,fetchQueryOptions:u.fetchQueryOptions,showFilter:u.showFilter,defaultLabel:e.label,defaultOpen:r,onOpenChange:re,trigger:(0,K.jsx)(X,{children:(0,K.jsx)(q,{icon:m,label:e.label,value:s??p.map(e=>e.label).join(`, `),disclosure:!n})})}),n&&(0,K.jsx)(J,{label:l(`Remove filter`),onClick:()=>i(e,void 0)})]})});function mt({defaultRange:e,onSubmit:t}){let{t:n}=o(),r=de(),[i]=(0,W.useState)(()=>new Date),[a,s]=(0,W.useState)(()=>{let t=e?.from?V(e.from):null,n=e?.to?V(e.to):null;if(t||n)return{from:t??n??void 0,to:n??void 0}}),[c]=(0,W.useState)(()=>ve(a?.to??i,1)),l=(0,W.useCallback)((e,t)=>{s(e=>!e?.from||e.to?{from:t}:D(t,e.from)?{from:t,to:e.from}:{from:e.from,to:t})},[]),u=(0,W.useCallback)(e=>{e.preventDefault(),a?.from&&t({from:z(a.from),to:z(a.to??a.from)})},[a,t]);return(0,K.jsx)(`form`,{onSubmit:u,children:(0,K.jsxs)(h,{gap:12,column:!0,children:[(0,K.jsx)(Ce,{mode:`range`,numberOfMonths:2,showOutsideDays:!1,selected:a,onSelect:l,defaultMonth:c,locale:H(r),disabled:{after:i}}),(0,K.jsxs)(h,{justify:`space-between`,align:`center`,gap:12,children:[(0,K.jsx)(g,{type:`secondary`,size:`small`,children:a?.from?B(a.from,a.to??a.from,r):n(`Choose the first and last day`)}),(0,K.jsx)(U,{type:`submit`,disabled:!a?.from,children:n(`Apply`)})]})]})})}function ht(){let{t:e}=o(),{documents:t,searches:i,policies:a,dialogs:s}=ue(),l=de(),d=le(),f=u(),m=c(),h=W.useCallback(()=>f.goBack(),[f]),_=W.useRef(null),v=W.useRef(null),ge=W.useRef(null),_e=he(m.params.query??d.get(`q`)??d.get(`query`)??``).trim(),y=_e===``?void 0:_e,b=d.get(`documentId`)??d.get(`documentId.eq`)??void 0,x=d.get(`sort`)??``,S=d.get(`direction`)??``,C=b?t.get(b):void 0,w=Je(),[T,E]=W.useState(),[ve,D]=W.useState(),{isSearchable:O,visibleFilters:k,filterStates:A,filters:ye,titleFilter:j}=W.useMemo(()=>{let e=w.filter(e=>e.isAvailable?.({document:C})??!0),t=new Map(e.map(e=>[e.id,Ze(e,d)])),n=[...t.values()],r=n.map(e=>e.apiFilter).filter(e=>!!e);return b&&r.push({field:`documentId`,operator:`eq`,value:b}),{isSearchable:!!y||!!b||n.some(e=>e.isSet),visibleFilters:e,filterStates:t,filters:r.length>0?r:void 0,titleFilter:!!y&&!!t.get(`titleOnly`)?.isSet}},[w,d,y,C,b]),be=W.useMemo(()=>new Map([...A].map(([t,n])=>[t,n.range?et(n.range,e,l):void 0])),[A,e,l]),xe=!!A.get(`collectionId`)?.isSet,{shownFilters:M,addableFilters:N}=W.useMemo(()=>{let e=k.filter(e=>e.pinned||A.get(e.id)?.isSet||T===e.id||ve===e.id);return{shownFilters:e,addableFilters:k.filter(t=>!e.includes(t))}},[k,A,T,ve]),P=W.useMemo(()=>({query:y,titleFilter:j,sort:x,direction:S,filters:ye}),[y,j,x,S,ye]),[F,Se]=W.useState(),I=W.useRef(P);W.useEffect(()=>{I.current=P},[P]);let L=W.useMemo(()=>(y&&i.add({id:n(),query:y,createdAt:new Date().toISOString()}),O?async e=>{let n={offset:e?.offset,limit:e?.limit};if(j)return await t.searchTitles({...P,...n});let r=await t.search({...P,...n}),i=r[fe]?.total;return!e?.offset&&i!==void 0&&I.current===P&&Se({params:P,total:i}),r}:()=>Promise.resolve([])),[y,j,P,i,t,O]),{data:R,next:z,end:B,error:V,loading:H}=ce(L,{limit:ee.defaultLimit}),Ce=F?.params!==P,U=j||V?void 0:F?.total,G=O&&!j&&!V&&!F,q=W.useMemo(()=>R?.filter(e=>a.abilities(e.document.id).update).map(e=>e.document.id)??[],[R,a]),J=e=>{let t=m.params.query?me():f.location.pathname;f.replace({pathname:t,search:r.stringify({...r.parse(f.location.search),q:e},{skipEmptyString:!0})})},Y=W.useCallback(e=>{let{search:t}=f.location;f.replace({pathname:f.location.pathname,search:r.stringify({...r.parse(t),...e(new URLSearchParams(t))},{skipEmptyString:!0,arrayFormat:`comma`})})},[f]),X=W.useCallback((e,t)=>Y(n=>$e(e,t,n)),[Y]),we=W.useCallback(e=>{D(e.id),s.openModal({title:e.label,width:`600px`,onClose:()=>D(void 0),content:(0,K.jsx)(mt,{defaultRange:Qe(e,new URLSearchParams(f.location.search)),onSubmit:t=>{Y(n=>tt(e,t,n)),D(void 0),s.closeAllModals()}})})},[s,f,Y]),Te=W.useCallback(e=>{let t=w.find(t=>t.id===e);t?.type===`toggle`?X(t,[Ke]):E(e)},[w,X]),Ee=W.useCallback((e,t)=>{t||E(t=>t===e.id?void 0:t)},[]),De=W.useCallback((e,t)=>Y(()=>e===`relevance`?{sort:void 0,direction:void 0}:{sort:e,direction:t}),[Y]),Oe=e=>{if(!e.nativeEvent.isComposing){if(e.key===`Enter`)J(e.currentTarget.value);else{if(e.key===`Escape`)return e.preventDefault(),f.goBack();if(e.key===`ArrowUp`&&e.currentTarget.value){let t=e.currentTarget.value.length;(e.currentTarget.selectionEnd||0)===0&&(e.currentTarget.selectionStart=0,e.currentTarget.selectionEnd=t,e.preventDefault())}if(e.key===`ArrowDown`&&!e.shiftKey){if(e.preventDefault(),e.currentTarget.value){let t=e.currentTarget.value.length;if((e.currentTarget.selectionStart||0)<t){e.currentTarget.selectionStart=t,e.currentTarget.selectionEnd=t;return}}(v.current?.firstElementChild??ge.current?.firstElementChild)?.focus()}}}},ke=()=>_.current?.focus(),je=!H&&O&&R?.length===0,Ne=e=>(0,K.jsx)(ft,{filter:e,values:A.get(e.id)?.values??Ct,isSet:!!A.get(e.id)?.isSet,defaultOpen:T===e.id,onChange:X,onOpenChange:Ee,rangeLabel:be.get(e.id),onCustomRange:we},e.id),Z=O?(0,K.jsx)(He,{sort:x,direction:S,onSelect:De}):null;return(0,K.jsxs)(se,{textTitle:y?`${y} – ${e(`Search`)}`:e(`Search`),children:[(0,K.jsx)(oe,{trigger:`Escape`,handler:h}),H&&(0,K.jsx)(ie,{}),(0,K.jsxs)(_t,{column:!0,auto:!0,children:[(0,K.jsxs)(`form`,{method:`GET`,action:me(),onSubmit:pe,children:[(0,K.jsx)(ze,{name:`query`,ref:_,placeholder:`${e(b?`Search in document`:xe?`Search in collection`:`Search`)}…`,onKeyDown:Oe,defaultValue:y??``},y?`search`:`recent`),(0,K.jsxs)(bt,{align:`center`,gap:6,wrap:!0,children:[C&&(0,K.jsx)(Me,{document:C,onRemove:()=>Y(()=>({documentId:void 0,"documentId.eq":void 0}))}),M.map(Ne),N.length>0&&(0,K.jsx)(Ae,{filters:N,onSelect:Te})]}),Z&&(0,K.jsxs)(St,{as:`div`,type:`secondary`,size:`small`,"aria-busy":Ce,$disabled:Ce&&U!==void 0,children:[(U!==void 0||G)&&(0,K.jsxs)(xt,{$hidden:U===void 0,"aria-hidden":U===void 0,children:[(0,K.jsx)(`span`,{children:e(`{{ count }} result`,{count:U??0})}),(0,K.jsx)(`span`,{"aria-hidden":!0,children:`·`})]}),Z]})]}),O?(0,K.jsxs)(K.Fragment,{children:[V?(0,K.jsx)(p,{children:(0,K.jsxs)(gt,{column:!0,children:[(0,K.jsx)(g,{as:`h1`,children:e(`Something went wrong`)}),(0,K.jsxs)(g,{as:`p`,type:`secondary`,children:[e(`Please try again or contact support if the problem persists`),`.`]})]})}):je?(0,K.jsx)(p,{children:(0,K.jsx)(gt,{column:!0,children:(0,K.jsx)(g,{as:`p`,type:`secondary`,children:e(`No documents found for your search filters.`)})})}):null,(0,K.jsx)(ae,{items:q,toolbar:(0,K.jsx)(re,{}),children:(0,K.jsxs)(vt,{column:!0,children:[(0,K.jsx)(yt,{ref:v,onEscape:ke,"aria-label":e(`Search Results`),items:R??[],children:()=>R?.length&&!V?R.map(e=>(0,K.jsx)(ne,{document:e.document,highlight:y,context:e.context,showCollection:!0},e.document.id)):null}),(0,K.jsx)(te,{onEnter:B||H?void 0:z},R?.length)]})})]}):(0,K.jsx)(Re,{ref:ge,onEscape:ke})]})]})}var gt=a(h)`
  text-align: center;
  margin: 30vh auto 0;
  max-width: 380px;
  transform: translateY(-50%);
`,_t=a(h)`
  ${d(`tablet`)`
    margin-top: 40px;
  `};
`,vt=a(h)`
  margin-bottom: 150px;
`,yt=a(f)`
  display: flex;
  flex-direction: column;
  flex: 1;
`,bt=a(h)`
  row-gap: 8px;
  margin-bottom: 12px;
  padding-top: 4px;

  ${d(`mobile`,`tablet`)`
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    margin-inline: -16px;
    padding: 4px 16px 0;

    & > * {
      flex-shrink: 0;
    }
  `};
`,xt=a.span`
  display: flex;
  gap: 6px;
  font-variant-numeric: tabular-nums;
  visibility: ${e=>e.$hidden?`hidden`:`visible`};
`,St=a(g)`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  transition: opacity 100ms ease-out;

  ${e=>e.$disabled&&`
      opacity: 0.8;
      pointer-events: none;
    `}
`,Ct=[],wt=t(ht);export{wt as default};