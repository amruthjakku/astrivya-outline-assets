import"./rolldown-runtime.9C0vUP4u.js";import{r as e,t}from"./Avatar.lCo3UjQm.js";import{r as n}from"./mobxreact.esm.DU7OAG4b.js";import{t as r}from"./UserHoverCard.CSDdvz5s.js";import{t as i}from"./User.Cd6r9-dQ.js";import{T as a}from"./vendor-react.Dqadvo43.js";import{t as o}from"./lib.D-LW0i8N.js";import{a as s,l as c,o as l,r as u}from"./vendor-styled.BwgTP6aH.js";import{t as d}from"./useTranslation.BGtxQGIs.js";import{s as f}from"./styles.cFejLbLY.js";import{t as p}from"./Tooltip.Cokrmf9l.js";import{i as m,r as h,t as g}from"./Icon.CXPqG3Ps.js";import{h as _,o as v}from"./CustomEmoji.D1t5IEP4.js";var y=a();function b({showTooltip:t,showHoverCard:n=!0,ref:a,...o}){let{model:s}=o;return!n||!(s instanceof i)?(0,y.jsx)(e,{ref:a,showTooltip:t,...o}):(0,y.jsx)(r,{user:s,children:(0,y.jsx)(e,{ref:a,...o})})}var x=n(b),S=o();c();function C({onClick:n,user:a,isPresent:o,isEditing:s,isObserving:c,isCurrentUser:l,size:u=t.Large,style:f,alt:m}){let{t:h}=d(),{name:g}=a,_=h(o?s?`currently editing`:`currently viewing`:`previously edited`),v=(0,y.jsx)(T,{$isPresent:o,$isObserving:c,$color:a.color,style:f,children:(0,y.jsx)(e,{model:a,onClick:n,size:u,alt:m})});return a instanceof i?(0,y.jsx)(r,{user:a,side:`bottom`,info:(0,y.jsxs)(y.Fragment,{children:[o&&!s?(0,y.jsx)(S.EyeIcon,{size:18}):(0,y.jsx)(S.EditIcon,{size:18}),(0,y.jsxs)(`span`,{children:[_,l&&` (${h(`You`)})`]})]}),children:v}):(0,y.jsx)(p,{content:(0,y.jsx)(w,{children:g}),side:`bottom`,children:v})}var w=u.div`
  text-align: center;
`,T=u.div`
  opacity: ${e=>e.$isPresent?1:.5};
  transition: opacity 250ms ease-in-out;
  border-radius: 50%;
  position: relative;

  ${e=>e.$isPresent&&s`
      &:after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 50%;
        transition: border-color 100ms ease-in-out;
        border: 2px solid transparent;
        pointer-events: none;

        ${e=>e.$isObserving&&s`
            border: 2px solid ${e.$color};
            box-shadow: inset 0 0 0 2px ${e.theme.background};

            &:hover {
              top: -1px;
              left: -1px;
              right: -1px;
              bottom: -1px;
            }
          `}
      }

      &:hover:after {
        border: 2px solid ${e=>e.$color};
        box-shadow: inset 0 0 0 2px ${f(`background`)};
      }
    `}
`,E=n(C),D=n(function({group:e,color:n,backgroundColor:r,size:i=t.Medium,className:a}){let o=l(),s=m(),c=h(e.icon),u=i*.75;if(e.icon&&c!==_.SVG)return(0,y.jsx)(v,{color:n??o.backgroundSecondary,size:i,className:a,children:(0,y.jsx)(g,{value:e.icon,size:u,initial:e.initial})});let d=s(e.color,o.text),f=r??o.background;return(0,y.jsx)(v,{color:n??d,size:i,className:a,children:e.icon?(0,y.jsx)(g,{value:e.icon,color:f,size:u,initial:e.initial,forceColor:!0}):(0,y.jsx)(S.GroupIcon,{"data-fixed-color":!0,color:f,size:u})})}),O=x;export{D as n,E as r,O as t};