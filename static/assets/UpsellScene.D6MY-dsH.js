import{t as e}from"./lib.D-LW0i8N.js";import{t}from"./Trans.xJtaKMMA.js";import{t as n}from"./useTranslation.BGtxQGIs.js";import{T as r,t as i}from"./vendor-react.Dqadvo43.js";import{r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./plans.D5E1ysN2.js";import{s}from"./styles.cFejLbLY.js";import{t as c}from"./breakpoint.B4tC4E7T.js";import{n as l,t as u}from"./usePlanName.B60Y5bJx.js";import{t as d}from"./UrlHelper.CAHge4D2.js";import{t as f}from"./Button.CzFKK27X.js";import{t as p}from"./Flex.Bv3wkDiz.js";import{t as m}from"./Heading.DKGYuHJ5.js";import{t as h}from"./Scene.IRW3Wk77.js";import{t as g}from"./Text.Dss-IlXm.js";import{t as _}from"./isCloudHosted.B1QgjRS0.js";var v=e(),y=r();function b({title:e,icon:r,description:a,feature:s}){let{t:c}=n(),p=l.getMinimumPlan(s)??o.Enterprise,m=u(p);return(0,y.jsxs)(h,{title:e,textTitle:e,icon:r,children:[(0,y.jsx)(x,{children:e}),a&&(0,y.jsx)(g,{as:`p`,type:`secondary`,children:a}),(0,y.jsxs)(S,{align:`center`,gap:12,children:[(0,y.jsx)(v.StarredIcon,{}),(0,y.jsxs)(C,{column:!0,gap:4,auto:!0,children:[(0,y.jsx)(g,{as:`span`,weight:`bold`,children:c(`Available on {{ planName }}`,{planName:m})}),(0,y.jsx)(g,{as:`span`,type:`secondary`,children:(0,y.jsxs)(t,{children:[`This feature is included in `,{planName:m},` and above. Upgrade your workspace to unlock it for your team.`]})})]}),_?(0,y.jsx)(f,{as:i,to:`/settings/billing`,children:c(`View plans`)}):(0,y.jsx)(f,{as:`a`,href:d.pricing,target:`_blank`,rel:`noopener noreferrer`,children:c(`View plans`)})]})]})}var x=a(m)`
  gap: 12px;
`,S=a(p)`
  margin: 24px 0 8px;
  padding: 20px 24px 20px 20px;
  border-radius: 8px;
  border: 1px solid ${s(`divider`)};
  background: ${s(`backgroundSecondary`)};

  > svg {
    flex-shrink: 0;
    align-self: flex-start;
    color: ${s(`accent`)};
  }

  > a {
    flex-shrink: 0;
  }

  /* On small screens the button moves below the text, aligned with it. */
  ${c(`mobile`,`tablet`)`
    flex-wrap: wrap;

    > a {
      margin-left: 36px;
    }
  `};
`,C=a(p)`
  ${c(`mobile`,`tablet`)`
    flex-basis: calc(100% - 36px);
  `};
`;export{b as t};