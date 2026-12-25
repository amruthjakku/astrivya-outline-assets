import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{t as o}from"./Trans.xJtaKMMA.js";import{T as s,u as c}from"./vendor-react.Dqadvo43.js";import"./constants.DcFoqcYx.js";import{t as l,w as u}from"./Button.CzFKK27X.js";import{t as d}from"./Actions.C3xWEYZ_.js";import{t as f}from"./Fade.CP0-Qlju.js";import{t as p}from"./Heading.DKGYuHJ5.js";import{t as m}from"./InputSearch.B_YZqrPv.js";import{t as h}from"./Scene.IRW3Wk77.js";import{t as g}from"./Text.Dss-IlXm.js";import{t as _}from"./env.DFiVzB6Q.js";import{t as v}from"./useCurrentTeam.BM_k9PWe.js";import{t as y}from"./usePolicy.DQ9nYoUS.js";import{t as b}from"./useQuery.Du3BYflk.js";import{t as x}from"./useStores.DXwAR4yJ.js";import{n as S,t as C}from"./SortableTable.C1BGhPsu.js";import{t as ee}from"./StickyFilters.Cx2c7nHa.js";import{t as w}from"./stores.COc80eYJ.js";import{t as T}from"./common.Djewtak-.js";import{y as E}from"./sections.DkNQQkjl.js";import{t as D}from"./ConfirmationDialog.C4G0l4cg.js";import{n as O}from"./error.DaUZLXtX.js";import{G as k,L as A,g as j}from"./vendor-es-toolkit.Cx1pY10s.js";import{n as M}from"./index.esm.CywjexF_.js";import{r as N}from"./random.B7x_19QE.js";import{f as P}from"./validations.Bh5AmdVV.js";import{t as F}from"./Input.7WNR2gBa.js";import{r as te,t as I}from"./Tooltip.Cokrmf9l.js";import{t as L}from"./isCloudHosted.B1QgjRS0.js";import{t as R}from"./Flex.6xf0Rwri.js";import{n as ne}from"./events.Br63k2Vy.js";import"./Header.eOyoHrkm.js";import{n as re,r as ie,t as ae}from"./dist.BcoqX8QG.js";import{t as oe}from"./ContextMenu.3JJ-21gc.js";import{t as se}from"./UserLabel.Di-H1pL6.js";import{n as ce}from"./styles.cFejLbLY.js";import{t as le}from"./Time.DQZ3w2c3.js";import{t as ue}from"./HStack.DE7_MFnG.js";import{t as z}from"./Status.C_gRg-OJ.js";import{n as B,t as V}from"./useMenuAction.CmbINmkM.js";import{t as H}from"./OverflowMenuButton.dKwt4zl6.js";var U=n(),W=e(r()),G=s();function de({webhook:e,onSubmit:t}){let{t:n}=a();return(0,G.jsx)(D,{onSubmit:async()=>{await e.delete(),t()},submitText:n(`Delete`),savingText:`${n(`Deleting`)}…`,danger:!0,children:n(`Are you sure you want to delete the {{ name }} webhook?`,{name:e.name})})}var K={attachments:[`attachments.create`,`attachments.update`,`attachments.delete`],users:[`users.create`,`users.signin`,`users.update`,`users.suspend`,`users.activate`,`users.delete`,`users.invite`,`users.promote`,`users.demote`],documents:[`documents.create`,`documents.publish`,`documents.unpublish`,`documents.delete`,`documents.permanent_delete`,`documents.archive`,`documents.unarchive`,`documents.restore`,`documents.move`,`documents.update`,`documents.title_change`,`documents.add_user`,`documents.remove_user`,`documents.add_group`,`documents.remove_group`],collections:[`collections.create`,`collections.update`,`collections.delete`,`collections.add_user`,`collections.remove_user`,`collections.add_group`,`collections.remove_group`,`collections.move`,`collections.permission_changed`],comments:[`comments.create`,`comments.update`,`comments.delete`],revisions:[`revisions.create`],fileOperations:[`fileOperations.create`,`fileOperations.update`,`fileOperations.delete`],groups:[`groups.create`,`groups.update`,`groups.delete`,`groups.add_user`,`groups.remove_user`],integrations:[`integrations.create`,`integrations.update`],shares:[`shares.create`,`shares.update`,`shares.revoke`],teams:[`teams.update`],pins:[`pins.create`,`pins.update`,`pins.delete`],webhookSubscriptions:[`webhookSubscriptions.create`,`webhookSubscriptions.delete`,`webhookSubscriptions.update`],views:[`views.create`]};function fe(){return`ol_whs_${N(32)}`}function q({label:e,value:t,register:n,...r}){let i=(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`input`,{type:`checkbox`,defaultValue:t,...n(`events`,{})}),(0,G.jsx)(g,{children:e})]});return t===`*`?(0,G.jsx)(X,{...r,children:i}):(0,G.jsx)(pe,{...r,children:i})}function J({handleSubmit:e,webhookSubscription:t}){let{t:n}=a(),r=v(),{register:i,handleSubmit:s,formState:c,watch:u,setValue:d}=M({mode:`all`,defaultValues:{events:t?[...t.events]:[],name:t?.name,url:t?.url,secret:t?t?.secret:fe()}}),f=u(`events`),p=u(`url`),m=!L&&typeof p==`string`&&p.startsWith(`http://`),h=k(f,e=>!e.includes(`.`)),_=A(f,`*`),y=k(f,e=>{let[t]=e.split(`.`);return h.length===0||e===t||!h.includes(t)}),b=te(),x=(0,W.useRef)({});(0,W.useEffect)(()=>{_&&d(`events`,[`*`])},[_,d]),(0,W.useEffect)(()=>{j(f,y)||d(`events`,y)},[f,y,d]),(0,W.useEffect)(()=>{Object.entries(K).forEach(([e,t])=>{let n=x.current[e];if(n){let r=h.includes(e),i=t.filter(e=>f.includes(e));n.indeterminate=!r&&i.length>0&&i.length<t.length}})},[f,h]);let S=n(t?`Update`:`Create`),C=n(t?`Updating`:`Creating`);return(0,G.jsxs)(`form`,{onSubmit:s(e),children:[(0,G.jsx)(g,{as:`p`,type:`secondary`,children:(0,G.jsx)(o,{children:`Provide a descriptive name for this webhook and the URL we should send a POST request to when matching events are created.`})}),(0,G.jsxs)(ge,{children:[(0,G.jsx)(F,{required:!0,autoFocus:!t,flex:!0,label:n(`Name`),placeholder:n(`A memorable identifier`),...i(`name`,{required:!0})}),(0,G.jsx)(F,{required:!0,flex:!0,pattern:L?`https://.*`:`https?://.*`,maxLength:P.maxUrlLength,placeholder:`https://…`,label:n(`URL`),error:m?n(`Webhook delivery over http is insecure – use https if possible`):void 0,...i(`url`,{required:!0,maxLength:P.maxUrlLength})}),(0,G.jsx)(F,{flex:!0,spellCheck:!1,label:n(`Signing secret`),...i(`secret`,{required:!1})})]}),(0,G.jsx)(g,{as:`p`,type:`secondary`,children:(0,G.jsx)(o,{children:`Subscribe to all events, groups, or individual events. We recommend only subscribing to the minimum number of events that your application needs to function.`})}),(0,G.jsx)(q,{label:n(`All events`),value:`*`,style:{marginLeft:24},register:i}),(0,G.jsx)(Z,{disabled:_,children:(0,G.jsx)(R,{column:!0,children:Object.entries(K).filter(([e])=>e!==`comment`||r.commentingEnabled).map(([e,t],r)=>{let{ref:a,...o}=i(`events`,{});return(0,G.jsx)(me,{isMobile:b,children:(0,G.jsxs)(ae,{defaultOpen:!1,children:[(0,G.jsx)(ie,{asChild:!0,children:(0,G.jsxs)(X,{children:[(0,G.jsx)(Y,{"aria-hidden":`true`}),(0,G.jsx)(`input`,{type:`checkbox`,defaultValue:e,...o,onClick:ne,ref:t=>{x.current[e]=t,a(t)}}),(0,G.jsx)(g,{children:n(`All {{ groupName }} events`,{groupName:e.replace(/s$/,``)})})]})}),(0,G.jsx)(he,{children:(0,G.jsx)(Z,{disabled:h.includes(e),children:t.map(e=>(0,G.jsx)(q,{label:e,value:e,register:i},e))})})]})},r)})})}),(0,G.jsx)(R,{justify:`flex-end`,children:(0,G.jsx)(l,{type:`submit`,disabled:c.isSubmitting||!c.isValid,children:c.isSubmitting?`${C}…`:S})})]})}var pe=i.label`
  display: flex;
  align-items: center;
  padding: 0.5em 0;
  color: ${e=>e.theme.textSecondary};
  font-size: 13px;
  font-family: ${e=>e.theme.fontFamilyMono};
  gap: 8px;
`,Y=i(U.DisclosureIcon)`
  transition: transform 250ms ease-out;
  flex-shrink: 0;
  margin-right: -4px;
`,X=i.button.attrs({type:`button`})`
  display: flex;
  align-items: center;
  font-weight: 500;
  background: none;
  border: none;
  padding: 0.2em 0;
  cursor: var(--pointer);
  width: 100%;
  text-align: left;
  color: inherit;
  gap: 8px;

  &[aria-expanded="false"] {
    ${Y} {
      transform: rotate(-90deg);
    }
  }
`,Z=i.fieldset`
  padding: 0;
  margin: 0;
  border: none;
  margin-bottom: 1em;

  ${({disabled:e})=>e&&`
    opacity: 0.75;
    `}
`,me=i.div`
  margin-left: -4px;
`,he=i(re)`
  overflow: hidden;
  padding-left: 48px;

  &[data-state="open"] {
    animation: slideDown 250ms ease-out;
  }

  &[data-state="closed"] {
    animation: slideUp 250ms ease-out;
  }

  @keyframes slideDown {
    from {
      height: 0;
      opacity: 0;
    }
    to {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
  }

  @keyframes slideUp {
    from {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
    to {
      height: 0;
      opacity: 0;
    }
  }
`,ge=i.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1em;
`;function _e({onSubmit:e,webhookSubscription:t}){let{t:n}=a(),r=W.useCallback(async r=>{try{let i=Array.isArray(r.events)?r.events:[r.events],a={...r,events:i};await t.save(a),u.success(n(`Webhook updated`)),e()}catch(e){u.error(O(e))}},[n,e,t]);return(0,G.jsx)(J,{handleSubmit:r,webhookSubscription:t})}function ve({onSubmit:e}){let{webhookSubscriptions:t}=x(),{t:n}=a(),r=W.useCallback(async r=>{try{let i=Array.isArray(r.events)?r.events:[r.events],a={...r,events:i};await t.create(a),u.success(n(`Webhook created`)),e()}catch(e){u.error(O(e))}},[n,e,t]);return(0,G.jsx)(J,{handleSubmit:r})}var ye=T({analyticsName:`New webhook`,section:E,name:e=>e(`New webhook`),title:e=>e(`New webhook`),content:e=>(0,G.jsx)(ve,{onSubmit:e}),icon:(0,G.jsx)(U.PlusIcon,{}),keywords:`create`,stopEvent:!0,visible:()=>w.policies.abilities(w.auth.team?.id||``).createWebhookSubscription}),be=({webhook:e})=>T({analyticsName:`Edit webhook`,section:E,name:e=>`${e(`Edit`)}…`,title:e=>e(`Edit webhook`),content:t=>(0,G.jsx)(_e,{onSubmit:t,webhookSubscription:e}),icon:(0,G.jsx)(U.EditIcon,{}),stopEvent:!0}),xe=({webhook:e})=>T({analyticsName:`Delete webhook`,section:E,name:e=>`${e(`Delete`)}…`,title:e=>e(`Delete webhook`),content:t=>(0,G.jsx)(de,{onSubmit:t,webhook:e}),icon:(0,G.jsx)(U.TrashIcon,{}),keywords:`delete remove`,dangerous:!0,stopEvent:!0});function Q(e){let t=(0,W.useMemo)(()=>[be({webhook:e}),xe({webhook:e})],[e]);return V(t)}function Se({webhook:e}){let{t}=a(),n=Q(e);return(0,G.jsx)(B,{action:n,align:`end`,ariaLabel:t(`Webhook`),children:(0,G.jsx)(H,{})})}var Ce=t(Se),$=50,we=96,Te=t(function({webhook:e,menuLabel:t,children:n}){let r=Q(e);return(0,G.jsx)(oe,{action:r,ariaLabel:t,children:n})}),Ee=t(function(e){let{t}=a(),n=(0,W.useCallback)((e,n)=>(0,G.jsx)(Te,{webhook:e,menuLabel:t(`Webhook`),children:n}),[t]),r=(0,W.useMemo)(()=>[{type:`data`,id:`name`,header:t(`Name`),accessor:e=>e.name,component:e=>(0,G.jsxs)(ue,{spacing:4,wrap:!0,children:[(0,G.jsx)(I,{content:e.enabled?t(`Active`):t(`Disabled`),children:(0,G.jsx)(z,{$color:e.enabled?`success`:`textTertiary`})}),(0,G.jsx)(g,{selectable:!0,children:e.name})]}),width:`2fr`},{type:`data`,id:`url`,header:t(`URL`),accessor:e=>e.url,component:e=>(0,G.jsx)(De,{type:`tertiary`,monospace:!0,selectable:!0,title:e.url,children:e.url}),width:`3fr`},{type:`data`,id:`createdById`,header:t(`Created by`),accessor:e=>e.createdBy?.name,component:e=>(0,G.jsx)(se,{user:e.createdBy}),width:`2fr`},{type:`data`,id:`updatedAt`,header:t(`Last updated`),accessor:e=>e.updatedAt,component:e=>e.updatedAt?(0,G.jsx)(le,{dateTime:e.updatedAt,addSuffix:!0,shorten:!0}):null,width:`1.5fr`},{type:`action`,id:`action`,component:e=>(0,G.jsx)(Ce,{webhook:e}),width:`50px`}],[t]);return(0,G.jsx)(C,{id:`webhooks`,columns:r,rowHeight:$,stickyOffset:we,decorateRow:n,...e})}),De=i(g)`
  ${ce()}
  max-width: 100%;
`;function Oe(){let e=v(),{t}=a(),{webhookSubscriptions:n}=x(),r=y(e),i=_.APP_NAME,s=b(),C=c(),[w,T]=(0,W.useState)(s.get(`query`)||``),E=(0,W.useMemo)(()=>({query:s.get(`query`)||void 0,sort:s.get(`sort`)||`createdAt`,direction:(s.get(`direction`)||`desc`).toUpperCase()}),[s]),D=(0,W.useMemo)(()=>({id:E.sort,desc:E.direction===`DESC`}),[E.sort,E.direction]),O=n.orderedData,k=(0,W.useMemo)(()=>E.query?n.findByQuery(E.query):O,[n,O,E.query]),{data:A,error:j,loading:M,next:N}=S({data:k,sort:D,reqFn:n.fetchPage,reqParams:E}),P=(0,W.useCallback)((e,t)=>{t?s.set(e,t):s.delete(e),C.replace({pathname:C.location.pathname,search:s.toString()})},[s,C]),F=(0,W.useCallback)(e=>{T(e.target.value)},[]);return(0,W.useEffect)(()=>{j&&u.error(t(`Could not load webhooks`))},[t,j]),(0,W.useEffect)(()=>{let e=setTimeout(()=>P(`query`,w),250);return()=>clearTimeout(e)},[w,P]),(0,G.jsxs)(h,{title:t(`Webhooks`),icon:(0,G.jsx)(U.WebhooksIcon,{}),actions:(0,G.jsx)(G.Fragment,{children:r.createWebhookSubscription&&(0,G.jsx)(d,{children:(0,G.jsx)(l,{type:`button`,action:ye,icon:(0,G.jsx)(U.PlusIcon,{}),children:`${t(`New webhook`)}…`})})}),wide:!0,children:[(0,G.jsx)(p,{children:t(`Webhooks`)}),(0,G.jsx)(g,{as:`p`,type:`secondary`,children:(0,G.jsxs)(o,{children:[`Webhooks can be used to notify your application when events happen in`,` `,{appName:i},`. Events are sent as an HTTPS request with a JSON payload in near real-time.`]})}),(0,G.jsx)(ee,{children:(0,G.jsx)(m,{short:!0,value:w,placeholder:`${t(`Filter`)}…`,onChange:F})}),(0,G.jsx)(f,{animate:!A,children:(0,G.jsx)(Ee,{data:A??[],sort:D,loading:M,page:{hasNext:!!N,fetchNext:N}})})]})}var ke=t(Oe);export{ke as default};