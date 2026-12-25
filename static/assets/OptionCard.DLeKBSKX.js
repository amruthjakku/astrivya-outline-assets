import{T as e,t}from"./vendor-react.Dqadvo43.js";import{a as n,r}from"./vendor-styled.BwgTP6aH.js";import{n as i,o as a,s as o}from"./styles.cFejLbLY.js";import{t as s}from"./Flex.Bv3wkDiz.js";import{t as c}from"./VStack.CFNKNw_z.js";import{t as l}from"./Text.Dss-IlXm.js";var u=e();function d({title:e,subtitle:n,icon:r,actions:i,children:a,disabled:o,to:l,onClick:d}){let f=(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(s,{justify:`space-between`,align:`flex-start`,children:[(0,u.jsxs)(c,{align:`flex-start`,children:[(0,u.jsx)(p,{children:r}),(0,u.jsxs)(c,{spacing:2,align:`flex-start`,children:[(0,u.jsx)(h,{children:e}),a]})]}),i]}),n&&(0,u.jsx)(g,{children:n})]});return l?(0,u.jsx)(m,{as:t,to:l,children:f}):o?(0,u.jsx)(m,{$disabled:!0,children:f}):(0,u.jsx)(m,{as:`button`,type:`button`,onClick:d,children:f})}var f=r.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
  margin: 20px 0;
`,p=r.span`
  display: flex;

  svg,
  img {
    width: 32px;
    height: 32px;
  }
`,m=r.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  background: ${o(`background`)};
  border: 1px solid ${o(`inputBorder`)};
  color: ${o(`text`)};
  border-radius: 8px;
  font: inherit;
  text-align: start;
  transition: box-shadow 200ms ease;

  &:focus-visible {
    outline: 2px solid ${o(`accent`)};
    outline-offset: 2px;
  }

  ${e=>e.$disabled?n`
          order: 1;

          ${p} {
            opacity: 0.5;
          }
        `:n`
          cursor: var(--pointer);

          &:${a} {
            box-shadow:
              rgba(0, 0, 0, 0.08) 0px 2px 4px,
              rgba(0, 0, 0, 0.06) 0px 4px 8px;
          }
        `}
`,h=r(l)`
  margin: 0 0 -4px;
  font-size: 16px;
  font-weight: 600;
  color: ${o(`text`)};
  ${i()}
`,g=r(l)`
  margin: 12px 0 0;
  font-size: 15px;
  max-width: 100%;
  color: ${o(`textTertiary`)};
`;export{f as n,d as t};