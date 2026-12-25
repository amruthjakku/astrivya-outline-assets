import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./lib.D-LW0i8N.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{t as a}from"./useTranslation.BGtxQGIs.js";import{n as o}from"./fileOperations.BtU5ND9t.js";import{n as s}from"./notifications.q6iOTYTm.js";import{t as c}from"./ConfirmationDialog.C4G0l4cg.js";import{t as l}from"./Flex.Bv3wkDiz.js";import{o as u,s as d}from"./styles.cFejLbLY.js";import{t as f}from"./Text.Dss-IlXm.js";import{T as p}from"./vendor-react.Dqadvo43.js";import{t as m}from"./MarkdownIcon.C-iWGBBW.js";import{t as h}from"./OutlineIcon.B6cQWj-s.js";import{t as g}from"./useCurrentUser.P9oYdQB3.js";import{t as _}from"./useStores.DXwAR4yJ.js";var v=n(),y=e(r()),b=p();function x({formats:e,value:t,onChange:n}){let r=(0,y.useCallback)(e=>{n(e.target.value)},[n]);return(0,b.jsx)(l,{gap:8,column:!0,children:e.map(e=>(0,b.jsxs)(w,{children:[(0,b.jsx)(S,{type:`radio`,name:`format`,value:e.value,checked:t===e.value,onChange:r}),(0,b.jsxs)(l,{align:`center`,gap:6,children:[(0,b.jsx)(C,{children:e.icon}),(0,b.jsx)(f,{size:`small`,weight:`xbold`,children:e.title})]}),(0,b.jsx)(f,{size:`small`,type:`tertiary`,children:e.extension})]},e.value))})}var S=i.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`,C=i.span`
  display: flex;
  flex-shrink: 0;
  color: ${d(`textSecondary`)};
  transition: color 100ms ease-in-out;
`,w=i.label`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 8px;
  cursor: var(--pointer);
  background: ${d(`backgroundSecondary`)};
  box-shadow: inset 0 0 0 2px transparent;
  transition: box-shadow 100ms ease-in-out;

  &: ${u} {
    background: ${d(`backgroundTertiary`)};
  }

  &:has(input:checked) {
    box-shadow: inset 0 0 0 2px ${d(`accent`)};

    ${C} {
      color: ${d(`text`)};
    }
  }

  &:has(input:focus-visible) {
    outline: 2px solid ${d(`accent`)};
    outline-offset: 2px;
  }
`,T=[{title:`Markdown`,extension:`.markdown.zip`,value:o.MarkdownZip,icon:(0,b.jsx)(m,{})},{title:`Open Knowledge Format`,extension:`.okf.zip`,value:o.OKFZip,icon:(0,b.jsx)(v.GlobeIcon,{})},{title:`HTML`,extension:`.html.zip`,value:o.HTMLZip,icon:(0,b.jsx)(v.CodeIcon,{})},{title:`TextBundle`,extension:`.textbundle.zip`,value:o.TextBundleZip,icon:(0,b.jsx)(v.ArchiveIcon,{})},{title:`JSON`,extension:`.json.zip`,value:o.JSON,icon:(0,b.jsx)(h,{})}],E=t(e=>{let{collection:t,onSubmit:n}=e,[r,i]=y.useState(e.format??o.MarkdownZip),[u,d]=y.useState(!0),[p,m]=y.useState(!0),h=g(),{collections:v,ui:S}=_(),{t:C}=a(),w=y.useCallback(e=>{d(e.target.checked)},[]),E=y.useCallback(e=>{m(e.target.checked)},[]);return(0,b.jsxs)(c,{onSubmit:async()=>{let e;e=t?await t.export(r,u):await v.export({format:r,includeAttachments:u,includePrivate:p}),e?.data?.fileOperation&&S.showExportToast(e.data.fileOperation.id),n()},submitText:C(`Export`),children:[t&&(0,b.jsxs)(f,{as:`p`,children:[C(`Exporting the collection may take some time.`),` `,h.subscribedToEventType(s.ExportCompleted)&&C(`You will receive an email when it’s complete.`)]}),!e.format&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(x,{formats:T,value:r,onChange:i}),(0,b.jsx)(D,{})]}),(0,b.jsxs)(l,{gap:12,column:!0,children:[(0,b.jsxs)(O,{children:[(0,b.jsx)(`input`,{type:`checkbox`,name:`includeAttachments`,checked:u,onChange:w}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(f,{as:`p`,size:`small`,weight:`bold`,children:C(`Include attachments`)}),(0,b.jsxs)(f,{size:`small`,type:`secondary`,children:[C(`Include uploaded images and files in the exported data`),`.`]})]})]}),!t&&(0,b.jsxs)(O,{children:[(0,b.jsx)(`input`,{type:`checkbox`,name:`includePrivate`,checked:p,onChange:E}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(f,{as:`p`,size:`small`,weight:`bold`,children:C(`Include private collections`)}),(0,b.jsxs)(f,{size:`small`,type:`secondary`,children:[C(`As an admin, you can export collections you are not currently a member of`),`.`]})]})]})]})]})}),D=i.hr`
  margin: 16px 0;
`,O=i.label`
  display: flex;
  align-items: start;
  gap: 16px;

  input {
    margin-top: 4px;
  }

  p {
    margin: 0;
  }
`;export{T as n,E as t};