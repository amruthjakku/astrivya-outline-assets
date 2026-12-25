import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,o as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{t as s}from"./Trans.xJtaKMMA.js";import{p as c,t as l,u,w as d}from"./Button.CzFKK27X.js";import{t as f}from"./Icon.CXPqG3Ps.js";import{n as p,s as m}from"./styles.cFejLbLY.js";import{n as h,t as g}from"./integrations.Doh4UDve.js";import{n as _}from"./error.DaUZLXtX.js";import{t as v}from"./Avatar.tpqr4Si7.js";import{t as y}from"./Flex.Bv3wkDiz.js";import{t as b}from"./Heading.DKGYuHJ5.js";import{n as ee,t as te}from"./useMenuAction.CmbINmkM.js";import{t as x}from"./OverflowMenuButton.dKwt4zl6.js";import{t as S}from"./CollectionIcon.C1QlurGK.js";import{n as C,t as w}from"./List.DVWv7pHz.js";import{n as T}from"./Item.DHGMFh4R.js";import{t as E}from"./Text.Dss-IlXm.js";import{t as D}from"./Time.DQZ3w2c3.js";import{t as O}from"./env.DFiVzB6Q.js";import{t as k}from"./Avatar.lCo3UjQm.js";import{t as A}from"./useCurrentUser.P9oYdQB3.js";import{t as j}from"./useRequest.Bv5KRc36.js";import{t as M}from"./useStores.DXwAR4yJ.js";import{t as N}from"./IntegrationScene.BizESKvt.js";import{t as P}from"./ApiClient.DkHbZk_J.js";import{y as F}from"./sections.DkNQQkjl.js";import{t as I}from"./Icon.Dpsv_a3A.js";import{n as L}from"./index.esm.CywjexF_.js";import{n as R,t as z}from"./Input.7WNR2gBa.js";import{T as B}from"./vendor-react.Dqadvo43.js";import{t as V}from"./breakpoint.B4tC4E7T.js";import{r as H}from"./collections.DMyCOZwf.js";import{t as U}from"./DocumentExplorer.CgDGzfnO.js";import{n as W,t as G}from"./Components.BZC_Ahgs.js";import{t as K}from"./InputSelect.MC2far6H.js";import{t as q}from"./useCollectionTrees.BM4G88dF.js";var J=n(),Y=e(r()),X=B();function ne({onConnect:e}){let{t}=o(),{dialogs:n,integrations:r}=M(),{register:i,handleSubmit:a,formState:c}=L({defaultValues:{apiKey:``}}),u=Y.useCallback(async t=>{try{let i=await P.post(`/granola.connect`,{apiKey:t.apiKey.trim()});r.add(i.data),r.addPolicies(i.policies),n.closeAllModals(),await e()}catch(e){d.error(_(e))}},[n,r,e]);return(0,X.jsx)(`form`,{onSubmit:a(u),children:(0,X.jsxs)(y,{column:!0,gap:12,children:[(0,X.jsx)(E,{as:`p`,type:`secondary`,children:(0,X.jsx)(s,{children:`You can create a personal API key in Granola under Settings → Connectors → API keys. API keys are only available on Granola Business and Enterprise plans.`})}),(0,X.jsx)(z,{label:t(`API key`),type:`password`,placeholder:`grn_…`,autoComplete:`off`,...i(`apiKey`),required:!0,autoFocus:!0}),(0,X.jsx)(y,{justify:`flex-end`,children:(0,X.jsx)(l,{type:`submit`,disabled:c.isSubmitting,children:c.isSubmitting?`${t(`Connecting`)}…`:t(`Connect`)})})]})})}function Z({onConnect:e,...t}){let{t:n}=o(),{dialogs:r}=M();return(0,X.jsx)(l,{onClick:()=>{r.openModal({title:n(`Connect Granola`),content:(0,X.jsx)(ne,{onConnect:e})})},neutral:!0,...t,children:n(`Connect`)})}var Q=`*`;function re({integrationId:e,rule:t,usedFolderIds:n,onSubmit:r}){let{t:i}=o(),{policies:a}=M(),s=q(),[c,u]=(0,Y.useState)(t?t.folderId??Q:void 0),[d,f]=(0,Y.useState)(null),[p,m]=(0,Y.useState)(!1),h=(0,Y.useCallback)(async()=>(await P.post(`/granola.folders`,{id:e})).data,[e]),{data:g,loading:_}=j(h,!0),v=(0,Y.useMemo)(()=>{let e=e=>!n.includes(e);return[...e(null)?[{type:`item`,label:i(`All other notes`),value:Q}]:[],...(g??[]).filter(t=>e(t.id)).map(e=>({type:`item`,label:e.name,value:e.id}))]},[g,n,i]),y=(0,Y.useMemo)(()=>s.filter(e=>!e.collectionId||a.get(e.collectionId)?.abilities.createDocument),[a,s]);return(0,X.jsxs)(ie,{column:!0,children:[(0,X.jsx)(ae,{children:(0,X.jsx)(K,{label:i(`Granola folder`),options:v,value:c,onChange:u,displayValue:e=>e?.label??i(`Choose a folder`),disabled:_})}),(0,X.jsx)(oe,{children:i(`Location`)}),(0,X.jsx)(se,{children:(0,X.jsx)(U,{items:y,defaultValue:t?.documentId??t?.collectionId,onSelect:f,onSubmit:f})}),(0,X.jsxs)(W,{justify:`space-between`,align:`center`,gap:8,children:[(0,X.jsx)(E,{ellipsis:!0,type:`secondary`,children:d?d.title||i(`Untitled`):i(`Choose where these notes are saved`)}),(0,X.jsx)(l,{disabled:!c||!d||p,onClick:async()=>{if(c&&d){m(!0);try{await r({folderId:c===Q?null:c,folderName:g?.find(e=>e.id===c)?.name,...d.type===H.Collection?{collectionId:d.id}:{documentId:d.id},locationName:d.title})}finally{m(!1)}}},children:p?`${i(`Saving`)}…`:i(`Save`)})]})]})}var ie=a(G)`
  height: calc(65vh + 76px);

  ${V(`tablet`)`
    height: max(calc(40vh + 76px), 340px);
  `}
`,ae=a.div`
  flex-shrink: 0;
  padding: 0 24px 12px;
`,oe=a(R)`
  flex-shrink: 0;
  padding: 0 24px 4px;
`,se=a.div`
  display: flex;
  flex: 1;
  min-height: 0;

  > div {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }

  > div > :first-child {
    flex: none;
  }

  > div > div:last-child {
    flex: 1;
    height: auto;
    min-height: 0;
  }
`,ce=t(re);function le(){let{integrations:e,users:t}=M(),n=A(),{t:r}=o(),i=O.APP_NAME,a=e.find({type:h.LinkedAccount,service:g.Granola,userId:n.id}),c=a?.settings?.granola,l=(0,Y.useCallback)(async()=>{let r=await P.post(`/granola.list`);return r.users.forEach(e=>t.add(e)),r.data.filter(e=>e.userId===n.id).forEach(t=>e.add(t)),e.addPolicies(r.policies),r.data},[t,e,n.id]),{data:u,request:d}=j(l,!0),f=(0,Y.useCallback)(async t=>{await P.post(`/integrations.delete`,{id:t}),e.get(t)&&e.remove(t),await d()},[e,d]);return(0,X.jsxs)(N,{title:`Granola`,icon:(0,X.jsx)(I,{}),children:[(0,X.jsx)(b,{children:`Granola`}),(0,X.jsx)(E,{as:`p`,children:(0,X.jsxs)(s,{children:[`Link your Granola account to `,{appName:i},` and your meeting notes will show up as documents as soon as they’re ready. Everyone connects their own account and chooses where their notes go.`]})}),u&&(u.length?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(b,{as:`h2`,children:(0,X.jsxs)(y,{justify:`space-between`,auto:!0,children:[r(`Connected`),!a&&(0,X.jsx)(Z,{icon:(0,X.jsx)(J.PlusIcon,{}),onConnect:d})]})}),(0,X.jsx)(w,{children:u.map(e=>(0,X.jsx)(ue,{connection:e,onDisconnect:f},e.id))})]}):(0,X.jsx)(`p`,{children:(0,X.jsx)(Z,{icon:(0,X.jsx)(I,{}),onConnect:d})})),a&&c?(0,X.jsx)(de,{integration:a,rules:c.rules}):null]})}var ue=t(function({connection:e,onDisconnect:t}){let{t:n}=o(),{users:r,policies:i}=M(),a=A(),c=r.get(e.userId),l=i.abilities(e.id).delete,u=e.userId===a.id;return(0,X.jsx)(T,{small:!0,title:u?n(`{{ userName }} (you)`,{userName:c?.name}):c?.name??n(`Unknown user`),subtitle:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(s,{children:`Connected on`}),` `,(0,X.jsx)(D,{dateTime:e.createdAt,relative:!1,format:{en_US:`MMMM d, y`}})]}),image:c?(0,X.jsx)(v,{model:c,size:k.Large}):null,actions:l?(0,X.jsx)(C,{onClick:()=>t(e.id),confirmationMessage:u?n(`Disconnecting will stop creating documents from your new meeting notes. Are you sure?`):n(`Disconnecting will stop creating documents from new meeting notes by {{ userName }}. Are you sure?`,{userName:c?.name})}):null})}),de=t(function({integration:e,rules:t}){let{t:n}=o(),{collections:r,documents:a,dialogs:c,integrations:u}=M(),p=i(),m=(0,Y.useCallback)(async t=>{try{let n=await P.post(`/granola.update`,{id:e.id,rules:t});u.add(n.data)}catch(e){throw d.error(_(e)),e}},[e.id,u]),h=r=>{let i=r===void 0?void 0:t[r];c.openModal({title:n(i?`Edit rule`:`Add rule`),content:(0,X.jsx)(ce,{integrationId:e.id,rule:i,usedFolderIds:t.filter((e,t)=>t!==r).map(e=>e.folderId),onSubmit:async e=>{await m(r===void 0?[...t,e]:t.map((t,n)=>n===r?e:t)),c.closeAllModals()}})})},g=e=>e.documentId&&a.get(e.documentId)?.title||e.collectionId&&r.get(e.collectionId)?.name||e.locationName||n(`Unknown location`),v=e=>{let t=e.documentId?a.get(e.documentId):void 0;if(t?.icon)return(0,X.jsx)(f,{value:t.icon,initial:t.initial,color:t.color??void 0});if(e.documentId)return(0,X.jsx)(J.DocumentIcon,{color:p.textSecondary});let n=e.collectionId?r.get(e.collectionId):void 0;return n?(0,X.jsx)(S,{collection:n}):null};return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(b,{as:`h2`,children:(0,X.jsxs)(y,{justify:`space-between`,auto:!0,children:[n(`Rules`),(0,X.jsx)(l,{icon:(0,X.jsx)(J.PlusIcon,{}),onClick:()=>h(),neutral:!0,children:n(`Add rule`)})]})}),t.length?(0,X.jsx)(w,{children:t.map((e,r)=>(0,X.jsx)(T,{small:!0,title:(0,X.jsxs)(y,{align:`center`,gap:4,children:[(0,X.jsx)($,{children:e.folderId===null?n(`All other notes`):e.folderName??e.folderId}),(0,X.jsx)(me,{size:18}),(0,X.jsx)(pe,{children:v(e)}),(0,X.jsx)($,{children:g(e)})]}),actions:(0,X.jsx)(fe,{onEdit:()=>h(r),onDelete:()=>m(t.filter((e,t)=>t!==r)).catch(()=>void 0)})},e.folderId??`*`))}):(0,X.jsx)(E,{as:`p`,type:`secondary`,children:(0,X.jsx)(s,{children:`Add a rule to choose where your notes are saved. Notes that don’t match a rule won’t be added.`})})]})}),$=a.span`
  ${p()}
  min-width: 0;
  max-width: 50%;
`;function fe({onEdit:e,onDelete:t}){let{t:n}=o(),r=(0,Y.useMemo)(()=>[c({name:`${n(`Edit`)}…`,section:F,perform:e}),u,c({name:n(`Delete`),section:F,dangerous:!0,perform:t})],[n,e,t]),i=te(r);return(0,X.jsx)(ee,{action:i,align:`end`,ariaLabel:n(`Rule`),children:(0,X.jsx)(x,{})})}var pe=a.span`
  display: flex;
  flex-shrink: 0;

  &:empty {
    display: none;
  }
`,me=a(J.ArrowIcon)`
  flex-shrink: 0;
  color: ${m(`textTertiary`)};

  [dir="rtl"] & {
    transform: rotate(180deg);
  }
`,he=t(le);export{he as default};