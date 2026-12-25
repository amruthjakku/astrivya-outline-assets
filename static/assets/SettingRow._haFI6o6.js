import"./rolldown-runtime.9C0vUP4u.js";import{r as e}from"./mobxreact.esm.DU7OAG4b.js";import{t}from"./lib.D-LW0i8N.js";import{o as n,t as r}from"./breakpoint.B4tC4E7T.js";import{l as i,r as a}from"./vendor-styled.BwgTP6aH.js";import{t as o}from"./useTranslation.BGtxQGIs.js";import{t as s}from"./plans.D5E1ysN2.js";import{s as c}from"./styles.cFejLbLY.js";import{n as l,t as u}from"./usePlanName.B60Y5bJx.js";import{t as d}from"./Flex.Bv3wkDiz.js";import{t as f}from"./Text.Dss-IlXm.js";import{t as p}from"./Tooltip.Cokrmf9l.js";import{t as m}from"./useCurrentTeam.BM_k9PWe.js";import{T as h}from"./vendor-react.Dqadvo43.js";var g=t();i();var _=h(),v=a(d)`
  padding: ${e=>e.$compact?`12px 0`:`22px 0`};
  align-items: ${e=>e.$compact?`center`:`initial`};
  border-bottom: 1px solid
    ${e=>e.$border===!1?`transparent`:n(.5,e.theme.divider)};

  &:last-child {
    border-bottom: 0;
  }

  /* Center switches, unless the text column also holds a field. */
  &:has(> :last-child > [role="switch"]):not(
      :has(> :first-child :is(input, textarea))
    ) {
    align-items: center;
  }

  /* A switch column is only as wide as the switch. */
  &:has(> :last-child > [role="switch"]) > :last-child {
    flex: 0 0 auto;
  }

  ${r(`mobile`,`tablet`)`
    &:has([role="switch"]) {
      gap: 16px;

      > :first-child {
        min-width: 0;
      }

      > :last-child {
        flex: 0 0 auto;
      }
    }

    &:not(:has([role="switch"])) {
      flex-direction: column;
      gap: 12px;

      > :last-child > * {
        align-self: stretch;
      }
    }
  `};
`,y=a.div`
  display: flex;
  flex-direction: column;
  flex-basis: 100%;
  flex: 1;

  &:first-child {
    min-width: 50%;

    ${r(`tablet`)`
      min-width: 65%;
    `}
  }

  &:last-child {
    min-width: 0;

    > * {
      align-self: flex-end;
    }

    /* Text fields and selects fill the column. */
    > :has(input:not([type="file"]), textarea, [role="combobox"]) {
      align-self: stretch;
    }
  }

  ${r(`tablet`)`
    p {
      margin-bottom: 0;
    }
  `};
`,b=a(f)`
  margin-bottom: 4px;
`,x=({visible:e,description:t,compact:n,name:r,label:i,border:a,entitlement:o,children:s})=>e===!1?null:(0,_.jsxs)(v,{gap:32,$border:a,$compact:n,children:[(0,_.jsxs)(y,{children:[(0,_.jsxs)(b,{as:`h3`,children:[(0,_.jsx)(`label`,{htmlFor:r,children:i}),o&&(0,_.jsx)(S,{feature:o})]}),t&&(0,_.jsx)(f,{as:`p`,type:`secondary`,children:t})]}),(0,_.jsx)(y,{children:s})]}),S=e(function({feature:e}){let{t}=o(),n=m(),r=l.getMinimumPlan(e)??s.Enterprise,i=u(r);if(n.hasEntitlement(e))return null;let a=t(`Available on {{ planName }}`,{planName:i});return(0,_.jsx)(p,{content:a,children:(0,_.jsx)(C,{role:`img`,"aria-label":a,children:(0,_.jsx)(g.PadlockIcon,{size:18})})})}),C=a.span`
  display: inline-flex;
  vertical-align: text-bottom;
  margin-inline-start: 4px;
  color: ${c(`textTertiary`)};
`;export{x as t};