import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{a as t,l as n,r}from"./vendor-styled.BwgTP6aH.js";import{t as i}from"./useTranslation.BGtxQGIs.js";import{s as a}from"./styles.cFejLbLY.js";import{i as o,n as s}from"./types.DPenDmzg.js";import{t as c}from"./InputSelect.MC2far6H.js";import{T as l}from"./vendor-react.Dqadvo43.js";var u=e(n()),d=l();function f(e){let{ref:t,value:n,onChange:r,shrink:a,...c}=e,{t:l}=i(),f=u.useMemo(()=>[{type:`item`,label:l(`View only`),value:o.Read},{type:`item`,label:l(`Can edit`),value:o.ReadWrite},{type:`separator`},{type:`item`,label:l(`No access`),value:s}],[l]);return(0,d.jsx)(p,{ref:t,options:f,value:n||`__empty__`,onChange:r,label:l(`Permission`),$shrink:a,...c})}var p=r(c)`
  ${({nude:e})=>e&&t`
      color: ${a(`textSecondary`)};
    `}
  ${({$shrink:e})=>!e&&`margin-bottom: 16px;`}
`;export{f as t};