import{r as e}from"./vendor-styled.BwgTP6aH.js";import"./constants.DcFoqcYx.js";import{t}from"./breakpoint.B4tC4E7T.js";import{t as n}from"./depths.BSzLF5GV.js";import{s as r}from"./styles.cFejLbLY.js";import"./Header.eOyoHrkm.js";import{a as i}from"./Input.7WNR2gBa.js";import{t as a}from"./HStack.DE7_MFnG.js";var o=e(a)`
  height: ${40}px;
  position: sticky;
  top: ${56}px;
  z-index: ${n.header};
  background: ${r(`background`)};

  ${t(`mobile`,`tablet`)`
    position: static;
    height: auto;
    flex-wrap: wrap;
    justify-content: flex-start;
    padding-block: 8px;

    ${i} {
      flex: 1 1 100%;
      max-width: none;
    }
  `};
`;export{o as t};