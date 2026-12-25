import{r as e}from"./mobxreact.esm.DU7OAG4b.js";import{t}from"./lib.D-LW0i8N.js";import{r as n}from"./vendor-styled.BwgTP6aH.js";import{i as r,t as i}from"./Icon.CXPqG3Ps.js";import{c as a}from"./constants.DcFoqcYx.js";import{r as o}from"./Avatar.lCo3UjQm.js";import{t as s}from"./useStores.DXwAR4yJ.js";import{T as c}from"./vendor-react.Dqadvo43.js";var l=t(),u=c();function d({owner:e,size:t=24,className:n}){return(0,u.jsx)(p,{$size:t,className:n,children:(0,u.jsx)(o,{model:e,size:Math.round(t*2/3)})})}function f({collection:e,color:t,expanded:n,size:o,className:c}){let f=r(),{users:p}=s(),m=e.ownerId?p.get(e.ownerId):void 0;if(m)return(0,u.jsx)(d,{owner:m,size:o,className:c});if(!e.icon||e.icon===`collection`){let r=t||f(e.color??a[0]),i=e.isPrivate?l.PrivateCollectionIcon:l.CollectionIcon;return(0,u.jsx)(i,{color:r,expanded:n,size:o,className:c})}return(0,u.jsx)(i,{value:e.icon,color:t??e.color??void 0,size:o,initial:e.initial,className:c,forceColor:!!t})}var p=n.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
`,m=e(f);export{d as n,m as t};