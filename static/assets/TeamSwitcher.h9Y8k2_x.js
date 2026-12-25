import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./lib.D-LW0i8N.js";import{l as n,r}from"./vendor-styled.BwgTP6aH.js";import{t as i}from"./useTranslation.BGtxQGIs.js";import{t as a}from"./Text.CLlrr2w2.js";import{s as o}from"./styles.cFejLbLY.js";import{r as s}from"./sessions.DIBF9DLY.js";import{f as c}from"./urls.DfrqE72K.js";import"./Avatar.tpqr4Si7.js";import{n as l,r as u,t as d}from"./Avatar.lCo3UjQm.js";import{i as f,n as p,t as m}from"./Centered.B29_SRxf.js";import{t as h}from"./Heading.DKGYuHJ5.js";import{t as g}from"./OutlineIcon.B6cQWj-s.js";import{t as _}from"./env.DFiVzB6Q.js";import{n as v}from"./language.C06_UJEr.js";import{t as y}from"./Login.BL-GakBY.js";import{T as b}from"./vendor-react.Dqadvo43.js";var x=t(),S=e(n()),C=b();function w({sessions:e,description:t}){let{t:n}=i(),[r,o]=(0,S.useState)(!1),{pathname:h,search:b}=window.location;return r?(0,C.jsx)(y,{onBack:()=>o(!1)}):(0,C.jsxs)(p,{children:[(0,C.jsx)(f,{locale:v()}),(0,C.jsxs)(m,{children:[(0,C.jsx)(g,{size:d.XXLarge}),(0,C.jsx)(O,{children:n(`Choose a workspace`)}),(0,C.jsxs)(a,{type:`tertiary`,as:`p`,children:[t??n(`Choose an {{ appName }} workspace or log in to continue`,{appName:_.APP_NAME}),`.`]}),Object.keys(e).map(t=>{let r=e[t],i=c(r.url+h+b);return(0,C.jsxs)(D,{href:i,children:[(0,C.jsx)(u,{variant:l.Square,model:{avatarUrl:r.logoUrl,initial:r.name[0]},size:d.Large,alt:r.name}),(0,C.jsxs)(E,{children:[r.name,!s(r)&&(0,C.jsx)(a,{type:`tertiary`,size:`xsmall`,weight:`normal`,children:n(`Logged out`)})]}),(0,C.jsx)(T,{})]},t)}),(0,C.jsxs)(D,{onClick:()=>o(!0),children:[(0,C.jsx)(x.ArrowIcon,{size:d.Large}),n(`Log in to workspace`)]})]})]})}var T=r(x.ArrowIcon)`
  position: absolute;
  transition: all 0.2s ease-in-out;
  opacity: 0;
  right: 12px;
`,E=r.span`
  display: flex;
  flex-direction: column;
`,D=r.a`
  position: relative;
  left: -8px;
  right: -8px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  margin: 4px;
  border-radius: 8px;
  width: 100%;
  color: ${o(`text`)};
  font-weight: ${o(`fontWeightMedium`)};

  &:hover {
    background: ${o(`listItemHoverBackground`)};

    ${T} {
      opacity: 1;
      right: 8px;
    }
  }
`,O=r(h).attrs({as:`h2`,centered:!0})`
  margin-top: 0;
`;export{w as TeamSwitcher};