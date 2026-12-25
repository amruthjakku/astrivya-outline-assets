import{r as e}from"./vendor-styled.BwgTP6aH.js";import{t}from"./breakpoint.B4tC4E7T.js";import{n}from"./Icon.CXPqG3Ps.js";var r=e.h1`
  display: flex;
  align-items: center;
  user-select: none;
  ${e=>e.as?``:`margin-top: 16px; font-weight: 600;`}
  ${e=>e.centered?`text-align: center;`:``}

  /* On mobile the title icon sits above the title, so leave room for it. */
  ${t(`mobile`,`tablet`)`
    &:has(> ${n}) {
      margin-top: 60px;
    }
  `};

  ${t(`tablet`)`
    ${e=>e.as?``:`margin-top: 6vh;`}
  `};
`;export{r as t};