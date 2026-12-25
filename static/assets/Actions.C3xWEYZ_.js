import{r as e}from"./vendor-styled.BwgTP6aH.js";import{t}from"./breakpoint.B4tC4E7T.js";import"./constants.DcFoqcYx.js";import{s as n}from"./styles.cFejLbLY.js";import{t as r}from"./Flex.Bv3wkDiz.js";var i=e(r)`
  justify-content: center;
  align-items: center;
  height: 32px;
  font-size: 15px;
  flex-shrink: 0;

  ${t(`mobile`,`tablet`)`
    height: ${44}px;
  `};

  &:empty {
    display: none;
  }
`,a=e.div`
  flex-shrink: 0;
  width: 1px;
  height: 28px;
  background: ${n(`divider`)};
`;e(r)`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  border-radius: 3px;
  background: ${n(`background`)};
  padding: 12px;
  backdrop-filter: blur(20px);
  gap: 8px;

  @media print {
    display: none;
  }

  ${t(`tablet`)`
    left: auto;
    padding: 24px;
  `};
`;export{a as n,i as t};