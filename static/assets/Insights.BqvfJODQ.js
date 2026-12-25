import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{r as t}from"./mobxreact.esm.DU7OAG4b.js";import{t as n}from"./useTranslation.BGtxQGIs.js";import{l as r,r as i}from"./vendor-styled.BwgTP6aH.js";import{s as a}from"./styles.cFejLbLY.js";import{u as o}from"./color.DBnGW5WJ.js";import{f as s}from"./urls.DfrqE72K.js";import{t as c}from"./Avatar.tpqr4Si7.js";import{t as l}from"./Flex.Bv3wkDiz.js";import{n as u}from"./Item.DHGMFh4R.js";import{t as d}from"./Avatar.lCo3UjQm.js";import{t as f}from"./PaginatedList.B-XTgK6A.js";import{t as p}from"./Text.Dss-IlXm.js";import{t as m}from"./Time.DQZ3w2c3.js";import{T as h}from"./vendor-react.Dqadvo43.js";var g=e(r()),_=h();function v({document:e}){let{t}=n(),r=(0,g.useRef)(null),i=s(e?.sourceMetadata?.externalUrl);return(0,g.useLayoutEffect)(()=>{r.current?.focus()},[]),(0,_.jsx)(`div`,{ref:r,tabIndex:-1,children:e?(0,_.jsx)(l,{column:!0,shrink:!1,style:{minHeight:`100%`},justify:`space-between`,children:(0,_.jsxs)(`div`,{children:[(0,_.jsxs)(l,{column:!0,children:[(0,_.jsx)(p,{as:`h2`,size:`large`,children:t(`Source`)}),(0,_.jsx)(p,{as:`p`,type:`secondary`,size:`small`,children:(0,_.jsxs)(b,{children:[(0,_.jsxs)(`li`,{children:[t(`Created`),` `,(0,_.jsx)(m,{dateTime:e.createdAt,addSuffix:!0})]}),(0,_.jsxs)(`li`,{children:[t(`Last updated`),` `,(0,_.jsx)(m,{dateTime:e.updatedAt,addSuffix:!0})]}),(e.sourceName||e.sourceMetadata?.fileName)&&(0,_.jsx)(`li`,{children:t(`Imported from {{ source }}`,{source:e.sourceName??`“${e.sourceMetadata?.fileName}”`})}),i&&(0,_.jsx)(`li`,{children:(0,_.jsx)(`a`,{href:i,target:`_blank`,rel:`noopener noreferrer`,children:t(`View original`)})})]})})]}),(0,_.jsxs)(l,{column:!0,children:[(0,_.jsx)(p,{as:`h2`,size:`large`,children:t(`Contributors`)}),(0,_.jsxs)(y,{children:[e.sourceMetadata?.createdByName&&(0,_.jsx)(u,{title:e.sourceMetadata?.createdByName,image:(0,_.jsx)(c,{model:{color:o(e.sourceMetadata.createdByName),avatarUrl:null,initial:e.sourceMetadata.createdByName[0]},size:d.Large}),subtitle:t(`Creator`),border:!1,small:!0}),(0,_.jsx)(f,{"aria-label":t(`Contributors`),items:e.collaborators,renderItem:n=>(0,_.jsx)(u,{title:n.name,image:(0,_.jsx)(c,{model:n,size:d.Large}),subtitle:n.id===e.createdBy?.id?e.sourceMetadata?.createdByName?t(`Imported`):t(`Creator`):n.id===e.updatedBy?.id?t(`Last edited`):t(`Previously edited`),border:!1,small:!0},n.id)})]})]})]})}):null})}var y=i(`div`)`
  margin-top: -0.5em;
  margin-bottom: 0.5em;
`,b=i(`ul`)`
  margin: 0 0 1em;
  padding: 0;
  list-style: none;

  li:before {
    content: "·";
    display: inline-block;
    font-weight: 600;
    color: ${a(`textTertiary`)};
    width: 10px;
  }
`,x=t(v);export{x as default};