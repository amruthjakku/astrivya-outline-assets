import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{t as r}from"./useTranslation.BGtxQGIs.js";import{t as i}from"./breakpoint.B4tC4E7T.js";import{t as a}from"./Button.CzFKK27X.js";import{t as o}from"./Flex.Bv3wkDiz.js";import{t as s}from"./InputSelectPermission.Ba47Ik9Q.js";import"./types.DPenDmzg.js";import{r as c}from"./mobxreact.esm.DU7OAG4b.js";import{r as l}from"./collections.DMyCOZwf.js";import"./Avatar.tpqr4Si7.js";import{t as u}from"./DocumentExplorer.CgDGzfnO.js";import{t as d}from"./Text.Dss-IlXm.js";import{t as f}from"./Avatar.lCo3UjQm.js";import{t as p}from"./TeamLogo.BWpEgVzF.js";import{t as m}from"./useCollectionTrees.BM4G88dF.js";import{t as h}from"./useCurrentTeam.BM_k9PWe.js";import{t as g}from"./useStores.DXwAR4yJ.js";import{T as _}from"./vendor-react.Dqadvo43.js";var v=e(t()),y=_(),b=`new-collections`;function x({defaultValue:e,onChange:t}){let{t:n}=r(),{policies:i}=g(),a=h(),o=m(),[s]=(0,v.useState)(()=>e===`new-collections`?b:e?.collectionId??e?.documentId),c=(0,v.useMemo)(()=>[{id:b,title:a.name,url:``,type:l.Document,depth:0,parent:null,children:[]},...o.filter(e=>!e.collectionId||i.get(e.collectionId)?.abilities.createDocument)],[a.name,i,o]),_=(0,v.useCallback)(e=>{e?e.id===`new-collections`?t(b):t(e.type===l.Collection?{collectionId:e.id}:{documentId:e.id}):t(null)},[t]),x=(0,v.useCallback)(e=>e.id===`new-collections`?(0,y.jsx)(S,{align:`center`,justify:`center`,children:(0,y.jsx)(p,{model:a,size:f.Toast})}):void 0,[a]);return(0,y.jsxs)(C,{column:!0,children:[(0,y.jsx)(d,{as:`p`,children:n(`Choose an existing location to import into, or new collections will be created.`)}),(0,y.jsx)(w,{children:(0,y.jsx)(u,{items:c,defaultValue:s,onSelect:_,onSubmit:_,renderIcon:x})})]})}var S=n(o)`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`,C=n(o)`
  flex: 1;
  min-height: 0;
`,w=n.div`
  display: flex;
  flex: 1;
  min-height: 0;
  margin-left: -24px;
  margin-right: -24px;

  // The explorer sizes its list to the viewport, here it fills the space left.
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
`,T=c(x);function E({upload:e,canContinue:t=!0,defaultPermission:n,isSubmitting:i,submittingLabel:o,onStart:c}){let{t:l}=r(),[u,d]=(0,v.useState)(e?`upload`:`location`),[f,p]=(0,v.useState)(b),[m,h]=(0,v.useState)(n),g=f===b,_=u===`upload`?t:!!f;return(0,y.jsxs)(D,{column:!0,gap:12,$fixedHeight:u===`location`,children:[u===`upload`&&e,u===`location`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(T,{defaultValue:f,onChange:p}),(0,y.jsx)(`div`,{children:g?(0,y.jsx)(s,{value:m,onChange:e=>{h(e===`__empty__`?void 0:e)},disabled:i||!g,help:l(`Set the default permission level for collections created from the import`)}):null})]}),(0,y.jsxs)(O,{justify:`flex-end`,gap:8,children:[e&&u===`location`&&(0,y.jsx)(a,{neutral:!0,disabled:i,onClick:()=>{d(`upload`)},children:l(`Back`)}),(0,y.jsx)(a,{disabled:!_||i,onClick:()=>{u===`upload`?d(`location`):f&&c(f===`new-collections`?{destination:null,permission:m}:{destination:f})},children:i?o:l(u===`upload`?`Continue`:`Import`)})]})]})}var D=n(o)`
  --import-steps-height: calc(65vh + 76px);
  min-height: var(--import-steps-height);
  height: ${e=>e.$fixedHeight?`var(--import-steps-height)`:`auto`};

  ${i(`tablet`)`
    --import-steps-height: max(calc(40vh + 76px), 340px);
  `}
`,O=n(o)`
  flex-shrink: 0;
  margin-top: auto;
`;export{E as t};