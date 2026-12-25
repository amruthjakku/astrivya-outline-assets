import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{t as r}from"./useTranslation.BGtxQGIs.js";import{s as i}from"./styles.cFejLbLY.js";import{a}from"./browser.swcEsiSU.js";import{t as o}from"./Flex.Bv3wkDiz.js";import{t as s}from"./InputSearch.B_YZqrPv.js";import{i as c,t as l}from"./keyboard.jKaqvvxi.js";import{T as u}from"./vendor-react.Dqadvo43.js";var d=e(t()),f=n.kbd`
  display: inline-block;
  padding: 4px 6px;
  font-size: 11px;
  font-family: ${e=>e.symbol?e.theme.fontFamily:e.theme.fontFamilyMono};
  /* Disambiguation for "I" and slashed zero so "0" doesn't read as "O" */
  font-feature-settings: "cv08", "zero";
  line-height: 10px;
  color: ${e=>e.theme.almostBlack};
  vertical-align: middle;
  background-color: ${e=>e.theme.smokeLight};
  border: solid 1px ${e=>e.theme.slateLight};
  border-bottom-color: ${e=>e.theme.slate};
  border-radius: 3px;
`,p=u(),m={meta:{display:c,label:a?`Command`:`Control`,symbol:!0},ctrl:{display:`Ctrl`,label:`Control`,symbol:!1},alt:{display:l,label:a?`Option`:`Alt`,symbol:!0},shift:{display:`⇧`,label:`Shift`,symbol:!0},enter:a?{display:`Return`,label:`Return`,symbol:!1}:{display:`Enter`,label:`Enter`,symbol:!1},tab:{display:`Tab`,label:`Tab`,symbol:!1},space:{display:`Space`,label:`Space`,symbol:!1},esc:{display:`Esc`,label:`Escape`,symbol:!1},up:{display:`↑`,label:`Up arrow`,symbol:!0},down:{display:`↓`,label:`Down arrow`,symbol:!0}};function h({keys:e,combination:t=`hold`}){let{t:n}=r(),i=e.map(e=>typeof e==`string`?m[e]??{display:e,label:e.length===1?e.toLocaleUpperCase():e,symbol:!1}:{display:e.display,label:e.label??e.display,symbol:e.symbol??!1}),a=t===`hold`?`+`:t===`alternative`?n(`or`):``,o=n(t===`hold`?`plus`:t===`alternative`?`or`:`then`);return(0,p.jsx)(`span`,{role:`img`,"aria-label":i.map(e=>e.label).join(` ${o} `),children:i.map((e,t)=>(0,p.jsxs)(d.Fragment,{children:[t>0&&(a?` ${a} `:` `),(0,p.jsx)(f,{symbol:e.symbol,children:e.display})]},t))})}function g({defaultQuery:e=``}){let{t}=r(),n=(0,d.useMemo)(()=>[{title:t(`Navigation`),items:[{shortcut:(0,p.jsx)(h,{keys:[`meta`,`k`]}),label:t(`Open command menu`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,{display:`[`,symbol:!0}]}),label:t(`Back`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,{display:`]`,symbol:!0}]}),label:t(`Forward`)},{shortcut:(0,p.jsx)(h,{keys:[`alt`,`up`]}),label:t(`Previous document in sidebar`)},{shortcut:(0,p.jsx)(h,{keys:[`alt`,`down`]}),label:t(`Next document in sidebar`)},{shortcut:(0,p.jsx)(h,{keys:[`n`]}),label:t(`New document`)},{shortcut:(0,p.jsx)(h,{keys:[`e`]}),label:t(`Edit current document`)},{shortcut:(0,p.jsx)(h,{keys:[`m`]}),label:t(`Move current document`)},{shortcut:(0,p.jsx)(h,{keys:[`h`]}),label:t(`Open document history`)},{shortcut:(0,p.jsx)(h,{keys:[`/`,`t`],combination:`alternative`}),label:t(`Jump to search`)},{shortcut:(0,p.jsx)(h,{keys:[`d`]}),label:t(`Jump to home`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`alt`,`h`]}),label:t(`Table of contents`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`.`]}),label:t(`Toggle sidebar`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`shift`,`l`]}),label:t(`Toggle theme`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`shift`,`g`]}),label:t(`Toggle statistics`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`f`]}),label:t(`Focus search input`)},{shortcut:(0,p.jsx)(h,{keys:[`?`]}),label:t(`Open this guide`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`enter`]}),label:t(`Go to link`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`alt`,`p`]}),label:t(`Present document`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`shift`,`p`]}),label:t(`Publish document and exit`)},{shortcut:(0,p.jsx)(h,{keys:[a?`meta`:`shift`,`esc`]}),label:t(`Cancel editing`)}]},{title:t(`Collaboration`),items:[{shortcut:(0,p.jsx)(h,{keys:[`meta`,`alt`,`m`]}),label:t(`Comment`)}]},{title:t(`Formatting`),items:[{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`0`]}),label:t(`Paragraph`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`1`]}),label:t(`Big heading`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`2`]}),label:t(`Medium heading`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`3`]}),label:t(`Small heading`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`\\`]}),label:t(`Code block`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`b`]}),label:t(`Bold`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`shift`,`c`]}),label:t(`Code`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`shift`,`h`]}),label:t(`Highlight`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`i`]}),label:t(`Italic`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`k`]}),label:t(`Link`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`d`]}),label:t(`Strikethrough`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`u`]}),label:t(`Underline`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`z`]}),label:t(`Undo`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`shift`,`z`]}),label:t(`Redo`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`alt`,`up`]}),label:t(`Move block up`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`alt`,`down`]}),label:t(`Move block down`)}]},{title:t(`Lists`),items:[{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`7`]}),label:t(`Todo list`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`8`]}),label:t(`Bulleted list`)},{shortcut:(0,p.jsx)(h,{keys:[`ctrl`,`shift`,`9`]}),label:t(`Ordered list`)},{shortcut:(0,p.jsx)(h,{keys:[`meta`,`enter`]}),label:t(`Toggle task list item`)},{shortcut:(0,p.jsx)(h,{keys:[`tab`]}),label:t(`Indent list item`)},{shortcut:(0,p.jsx)(h,{keys:[`shift`,`tab`]}),label:t(`Outdent list item`)},{shortcut:(0,p.jsx)(h,{keys:[`alt`,`up`]}),label:t(`Move list item up`)},{shortcut:(0,p.jsx)(h,{keys:[`alt`,`down`]}),label:t(`Move list item down`)}]},{title:t(`Toggle blocks`),items:[{shortcut:(0,p.jsx)(h,{keys:[`meta`,`enter`]}),label:t(`Open / close`)},{shortcut:(0,p.jsx)(h,{keys:[`tab`]}),label:t(`Indent item`)},{shortcut:(0,p.jsx)(h,{keys:[`shift`,`tab`]}),label:t(`Outdent item`)}]},{title:t(`Tables`),items:[{shortcut:(0,p.jsx)(h,{keys:[`meta`,`enter`]}),label:t(`Insert row`)},{shortcut:(0,p.jsx)(h,{keys:[`tab`]}),label:t(`Next cell`)},{shortcut:(0,p.jsx)(h,{keys:[`shift`,`tab`]}),label:t(`Previous cell`)}]},{title:t(`Markdown`),items:[{shortcut:(0,p.jsx)(h,{keys:[`#`,`space`],combination:`sequence`}),label:t(`Big heading`)},{shortcut:(0,p.jsx)(h,{keys:[`##`,`space`],combination:`sequence`}),label:t(`Medium heading`)},{shortcut:(0,p.jsx)(h,{keys:[`###`,`space`],combination:`sequence`}),label:t(`Small heading`)},{shortcut:(0,p.jsx)(h,{keys:[`1.`,`space`],combination:`sequence`}),label:t(`Numbered list`)},{shortcut:(0,p.jsx)(h,{keys:[`-`,`space`],combination:`sequence`}),label:t(`Bulleted list`)},{shortcut:(0,p.jsx)(h,{keys:[`[ ]`,`space`],combination:`sequence`}),label:t(`Todo list`)},{shortcut:(0,p.jsx)(h,{keys:[`>`,`space`],combination:`sequence`}),label:t(`Blockquote`)},{shortcut:(0,p.jsx)(h,{keys:[`---`]}),label:t(`Horizontal divider`)},{shortcut:(0,p.jsx)(h,{keys:[`|--`]}),label:t(`Table`)},{shortcut:(0,p.jsx)(h,{keys:["```",`space`],combination:`sequence`}),label:t(`Code block`)},{shortcut:(0,p.jsx)(h,{keys:[`$$$`,`space`],combination:`sequence`}),label:t(`LaTeX block`)},{shortcut:(0,p.jsx)(h,{keys:[`+++`,`space`],combination:`sequence`}),label:t(`Toggle block`)},{shortcut:(0,p.jsx)(h,{keys:[`:::`]}),label:t(`Info notice`)},{shortcut:`_italic_`,label:t(`Italic`)},{shortcut:`**bold**`,label:t(`Bold`)},{shortcut:`~~strikethrough~~`,label:t(`Strikethrough`)},{shortcut:"`code`",label:t(`Inline code`)},{shortcut:`$$latex$$`,label:t(`Inline LaTeX`)},{shortcut:`==highlight==`,label:t(`Highlight`)}]},{title:t(`Triggers`),items:[{shortcut:`@`,label:t(`Mention users and more`)},{shortcut:`:`,label:t(`Emoji`)},{shortcut:`/`,label:t(`Insert block`)}]}],[t]),[i,c]=(0,d.useState)(e),l=(0,d.useDeferredValue)(i),u=l.toLocaleLowerCase(),f=(0,d.useCallback)(e=>{c(e.target.value)},[]),m=(0,d.useCallback)(e=>{e.currentTarget.value&&e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),c(``))},[]);return(0,p.jsxs)(o,{column:!0,children:[(0,p.jsx)(_,{children:(0,p.jsx)(s,{round:!0,onChange:f,onKeyDown:m,value:i})}),n.map((e,t)=>{let n=e.title.toLocaleLowerCase().includes(u),r=l?n?e.items:e.items.filter(e=>e.label.toLocaleLowerCase().includes(u)):e.items;return r.length?(0,p.jsxs)(d.Fragment,{children:[(0,p.jsx)(v,{children:e.title}),(0,p.jsx)(y,{children:r.map(e=>(0,p.jsxs)(d.Fragment,{children:[(0,p.jsx)(b,{children:(0,p.jsx)(`span`,{children:e.shortcut})}),(0,p.jsx)(x,{children:e.label})]},e.label))})]},t):null})]})}var _=n.div`
  position: sticky;
  top: -16px;
  z-index: 1;
  padding: 16px;
  margin: -16px;
  background: ${i(`background`)};
  border-radius: 8px;
`,v=n.h2`
  font-size: 15px;
  font-weight: 500;
  margin-top: 2em;
`,y=n.dl`
  font-size: 14px;
  width: 100%;
  overflow: hidden;
  padding: 0;
  margin: 0;
  user-select: none;
`,b=n.dt`
  float: inline-end;
  width: 45%;
  margin: 0 0 10px;
  clear: inline-start;
  text-align: end;
  font-size: 12px;
  color: ${i(`textSecondary`)};
  display: flex;
  align-items: center;
  justify-content: flex-end;
`,x=n.dd`
  float: inline-start;
  width: 55%;
  margin: 0 0 10px;
  display: flex;
  align-items: center;
  color: ${i(`textSecondary`)};
`,S=(0,d.memo)(g);export{f as n,S as t};