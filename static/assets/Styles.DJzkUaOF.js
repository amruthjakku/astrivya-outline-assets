import{i as e,n as t,o as n,u as r}from"./breakpoint.B4tC4E7T.js";import{a as i,n as a,r as o}from"./vendor-styled.BwgTP6aH.js";import"./constants.DcFoqcYx.js";import{o as s}from"./styles.cFejLbLY.js";import{t as c,v as l}from"./color.DBnGW5WJ.js";import{t as u}from"./EditorStyleHelper.C6dsF8TS.js";import{a as d}from"./ProsemirrorHelper.BTcVvuHm.js";var f=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,p=a`
  from { transform: scale(0.98); }
  to { transform: scale(1); }
`,m=a`
  from { transform: translateY(0); }
  to { transform: translateY(var(--sticky-header-travel)); }
`,h=36,g=`.${u.imageWrapper}, .${u.videoWrapper}, .widget, .${u.pdfWrapper}`,_=[`.${u.imageWrapper} > a`,`.${u.imageWrapper} > img`,`.${u.imageWrapper} > .${u.imageHandle}`,`.${u.videoWrapper} > video`,`.widget > *`,`.${u.pdfWrapper} > :first-child`,`.${u.pdfWrapper} > embed`].join(`, `),v=e=>a`
  0% { box-shadow: 0 0 0 1px ${e} }
  50% { box-shadow: 0 0 0 4px ${e} }
  100% { box-shadow: 0 0 0 1px ${e} }
`,y=()=>i`
  /* Based on https://github.com/curvenote/editor/blob/main/packages/prosemirror-codemark/src/codemark.css */
  .no-cursor {
    caret-color: transparent;
  }

  div:focus .fake-cursor,
  span:focus .fake-cursor {
    margin-right: -1px;
    border-left-width: 1px;
    border-left-style: solid;
    animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
    position: relative;
    z-index: 1;
  }
`,b=e=>i`
  background: ${e.codeBackground};
  border: 1px solid ${e.codeBorder};
  --pele-bg: ${e.codeBackground};
  --pele-fg: ${e.text};
  --pele-muted: ${e.textSecondary};
  --pele-line: ${e.textSecondary};
  --pele-surface: ${e.background};
  --pele-surface-alt: ${e.backgroundSecondary};
  --pele-border: ${e.inputBorder};
  --pele-accent: ${e.accent};
  --pele-critical: ${e.danger};
  --pele-font: ${e.fontFamily};
  --pele-font-mono: ${e.fontFamilyMono};
`,x=(e,t,a)=>{let o=e.isDark?.15:.08,s=r(o,t,e.background),l=t=>c(t,s,e.isDark?`screen`:`multiply`),d=l(e.divider);return i`
    background: ${n(1-o,t)};
    border: 1px solid ${n(e.isDark?.6:.7,t)};
    color: ${a};

    --notice-background: ${s};
    --notice-divider: ${d};
    --notice-table-header: ${r(.25,d,s)};
    --notice-code-background: ${l(e.codeBackground)};
    --notice-code-border: ${l(e.codeBorder)};
    --table-grip: ${d};
    --table-grip-border: ${s};

    a,
    .${u.noticeIcon} {
      color: ${a};
    }
  `},S=o.div`
  ${r=>i`
--font-size-p: var(--font-size-body);
--font-size-h1: 28px;
--font-size-h2: 22px;
--font-size-h3: 18px;
--font-size-h4: 16px;
--font-size-h5: 15px;
--font-size-h6: 15px;

flex-grow: ${+!!r.grow};
justify-content: start;
color: ${r.theme.text};
font-family: ${r.theme.fontFamily};
font-weight: ${r.theme.fontWeightRegular};
font-size: 1em;
line-height: -0.011;
width: 100%;

.mention {
  background: ${r.theme.mentionBackground};
  color: ${r.theme.text};
  border-radius: 8px;
  padding-top: 1px;
  padding-bottom: 1px;
  padding-left: 4px;
  padding-right: 6px;
  font-weight: 500;
  font-size: 0.9em;
  cursor: default;
  text-decoration: none !important;

  display: inline-flex;
  align-items: center;
  gap: 4px;
  vertical-align: bottom;

  /* Keep icons at their intended size when the mention wraps. */
  &::before,
  svg,
  img {
    flex-shrink: 0;
  }

  /* External resource titles stay on one line, while internal mentions can
     wrap to fit constrained containers such as table cells. */
  &[data-type="issue"],
  &[data-type="pull_request"],
  &[data-type="project"],
  &[data-type="url"]:not([data-display="card"]) {
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;

    span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      /* Text sets white-space: normal, so nowrap cannot simply be inherited. */
      white-space: nowrap;
    }

    /* Only the label truncates; trailing identifiers stay whole. */
    span ~ span {
      flex-shrink: 0;
    }
  }

  &:${s},
  &[${u.mentionMenuTarget}] {
    cursor: default;
    background: ${r.theme.mentionHoverBackground};
  }

  /* Date mentions only open the picker when editable, so no hover affordance
     in read-only mode. */
  ${r.readOnly?`&[data-type="date"]:${s} {
    background: ${r.theme.mentionBackground};
  }`:``}

  &[data-type="user"],
  &[data-type="group"] {
    gap: 0;
  }

  /* Date mentions are plain text, so they inherit the surrounding font weight
     (e.g. bold when placed inside a heading). */
  &[data-type="date"] {
    font-weight: inherit;
  }

  &.mention-user::before {
    content: "@";
  }

  &.mention-document::before {
    content: "+";
  }

  &[data-display="card"] {
    display: flex;
    align-items: stretch;
    gap: 0;
    box-sizing: border-box;
    width: 100%;
    min-height: 88px;
    margin: 4px 0;
    padding: 0;
    overflow: hidden;
    white-space: normal;
    font-size: 15px;
    line-height: 1.4;
    border-radius: 8px;
    border: 1px solid ${r.theme.divider};
    background: ${r.theme.background};
    cursor: pointer;
    vertical-align: top;

    &:${s},
    &[${u.mentionMenuTarget}] {
      background: ${r.theme.backgroundSecondary};
    }

    &.ProseMirror-selectednode {
      outline: 2px solid ${r.theme.selected};
      outline-offset: -1px;
    }
  }
}

.component-mention:has([data-display="card"]) {
  display: block;
}

// Cards are inline nodes displayed as blocks, so hide the forced line below
.component-mention:has([data-display="card"]) + img.ProseMirror-separator,
.component-mention:has([data-display="card"])
  + img.ProseMirror-separator
  + br.ProseMirror-trailingBreak {
  display: none;
}

// Keep the cursor hack before cards but out of the flow, so it does not add a line above
img.ProseMirror-separator:has(+ .component-mention [data-display="card"]) {
  position: absolute;
}

.${u.suggestionTrigger} {
  background: ${r.theme.mentionBackground};
  border-radius: 4px;
  box-shadow: 0 0 0 2px ${r.theme.mentionBackground};
  box-decoration-break: clone;
}

> div {
  background: transparent;
}

& * {
  box-sizing: content-box;
}

& > .ProseMirror {
  position: relative;
  outline: none;
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  padding: ${r.editorStyle?.padding??`initial`};
  margin: ${r.editorStyle?.margin??`initial`};

  & > .${u.multiplayerCursor} {
    display: none;
  }

  & > * {
    margin-top: .5em;
    margin-bottom: .5em;

    &:last-child {
      margin-bottom: 0;
    }
  }

  & > :first-child,
  & > button:first-child + * {
    margin-top: 0 !important;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin-top: 1em;
    margin-bottom: 0.25em;
    line-height: inherit;
    font-weight: 600;
    cursor: text;
    clear: both;

    & + p,
    // accounts for block insert trigger and other widgets between heading and paragraph
    & + .ProseMirror-widget + p {
      margin-top: 0.25em;
    }

    &:not(.placeholder):not([data-heading-prefix]) {
      &::before {
        display: none;
        font-family: ${r.theme.fontFamilyMono};
        color: ${r.theme.textSecondary};
        font-size: 13px;
        font-weight: 500;
        line-height: 0;
        margin-left: -24px;
        opacity: 0;
        width: 24px;
      }

      &:dir(rtl)::before {
        margin-left: 0;
        margin-right: -24px;
      }
    }

    &:hover,
    &.${u.dragHandleTarget} {
      .heading-anchor {
        opacity: 1;
      }
    }
  }

  // all of heading sizes are stepped down one from global styles, except h1
  // which is between h1 and h2
  h1 { font-size: var(--font-size-h1); }
  h2 { font-size: var(--font-size-h2); }
  h3 { font-size: var(--font-size-h3); }
  h4 { font-size: var(--font-size-h4); }
  h5 { font-size: var(--font-size-h5); }
  h6 { font-size: var(--font-size-h6); }

  [data-heading-prefix]::before {
    content: attr(data-heading-prefix);
    color: ${r.theme.text};
    margin-inline-end: 0.25em;
  }

  .${u.multiplayerSelection} {
    transition: background-color 500ms ease-in-out;
  }

  .${u.multiplayerCursor} {
    position: relative;
    margin-left: -1px;
    margin-right: -1px;
    border-left: 1px solid black;
    border-right: 1px solid black;
    height: 1em;
    word-break: normal;
    user-select: none;

    &::after {
      content: "";
      display: block;
      position: absolute;
      left: -8px;
      right: -8px;
      top: 0;
      bottom: 0;
    }
    > div {
      opacity: 0;
      transition: opacity 100ms ease-in-out;
      position: absolute;
      top: -1.8em;
      font-size: 13px;
      background-color: rgb(250, 129, 0);
      font-style: normal;
      line-height: normal;
      user-select: none;
      white-space: nowrap;
      color: white;
      padding: 2px 6px;
      font-weight: 500;
      border-radius: 4px;
      pointer-events: none;
      left: -1px;
    }

    &:hover {
      > div {
        opacity: 1;
      }
    }
  }
}

&.show-cursor-names .${u.multiplayerCursor} > div {
  opacity: 1;
}

pre {
  white-space: pre-wrap;
}

li {
  position: relative;
}

iframe.embed {
  width: 100%;
  height: 400px;
  border: 1px solid ${r.theme.embedBorder};
  border-radius: ${u.blockRadius};
}

.image,
.video {
  line-height: 0;
  text-align: center;
  max-width: 100%;
  clear: both;
  position: relative;
  z-index: 1;

  img,
  video {
    pointer-events: ${r.readOnly?`initial`:`none`};
    display: inline-block;
    max-width: 100%;
  }

  video {
    pointer-events: initial;
    ${d}
  }

  .ProseMirror-selectednode img {
    pointer-events: initial;
  }
}

.image .${u.imageWrapper},
.image .${u.imageWrapper} img {
  width: var(--image-width, auto);
}

.image .${u.imageWrapper},
.image .${u.imageWrapper} img {
  border-radius: ${u.mediaRadius};
}

.image .${u.imageWrapper}.ProseMirror-selectednode,
.image .${u.imageWrapper}.ProseMirror-selectednode img {
  border-radius: ${u.mediaSelectedRadius};
}

/* Inside auto-layout table cells the plain pixel width would expand the cell  */
td .image .${u.imageWrapper},
th .image .${u.imageWrapper},
td .image .${u.imageWrapper} img,
th .image .${u.imageWrapper} img {
  width: min(var(--image-width), 100%);
}

.${u.uploadPlaceholder} {
  pointer-events: none;
  user-select: none;

  /* The content of the file is faded but not its frame, so that the progress bar on the frame is not faded */
  ${_} {
    opacity: 0.5;
  }

  /* Progress of the upload along the bottom of the file, after a delay so that quick uploads do not show it */
  ${g} {
    position: relative;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: 0;
      z-index: 1;
      height: 3px;
      width: calc(var(--upload-progress, 0) * 100%);
      background: ${r.theme.accent};
      opacity: 0;
      transition: width 200ms ease-out;
      animation: ${f} 200ms ease-in-out 2s forwards;
    }
  }
}

.${u.uploadEnter} {
  animation: ${p} 150ms ease-out;
}

.${u.uploadComplete} {
  ${_} {
    /* Starts halfway through, from the opacity of the placeholder */
    animation: ${f} 500ms linear -250ms;
  }
}

.${u.uploadStatus} {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.${u.uploadReplaced} {
  display: none !important;
}

.image-icon {
  display: inline-block;
  text-align: initial;
  clear: initial;
  vertical-align: text-bottom;

  .${u.imageWrapper} {
    margin: 0;
  }
}

.image-right-50 {
  float: right;
  margin-left: 2em;
  margin-bottom: 1em;
  clear: initial;
}

.image-left-50 {
  float: left;
  margin-right: 2em;
  margin-bottom: 1em;
  clear: initial;
}

// Text beside a floated image on a narrow screen wraps too much, so stack it
@media (max-width: ${t.tablet-1}px) {
  .image-left-50,
  .image-right-50 {
    float: none;
    margin: 0 0 1em;
    clear: both;
  }
}

.image-full-width {
  width: initial;
  max-width: 100vw;
  clear: both;
  position: initial;
  transform: translateX(calc(50% + var(--container-width) * -0.5 + var(--full-width-transform-offset, 0px)));

  img {
    max-width: 100vw;
    max-height: min(450px, 50vh);
    object-fit: cover;
    object-position: center;
  }
}

.${u.tableFullWidth} {
  transform: translateX(calc(50% + ${u.padding}px + var(--container-width) * -0.5 + var(--full-width-transform-offset, 0px)));

  .${u.tableScrollable},
  table {
    width: calc(var(--container-width) - ${u.padding*2}px);
  }

  &.${u.tableShadowRight}::after {
    left: calc(var(--container-width) - ${u.padding*3}px);
  }
}

.column-resize-handle {
  ${r.readOnly?`display: none;`:``}
  position: absolute;
  right: -1px;
  top: 0;
  bottom: -1px;
  width: 2px;
  z-index: 20;
  background-color: ${r.theme.text};
  pointer-events: none;
}

.resize-cursor {
  ${r.readOnly?`pointer-events: none;`:``}
  cursor: ew-resize;
  cursor: col-resize;
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}
.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}
.ProseMirror-hideselection {
  caret-color: transparent;
}

/* Text blocks selected with the drag handle do not get an outline. Chained
   :not() as the email CSS inliner does not support selector lists in :not(). */
.ProseMirror-selectednode:not(p):not(h1):not(h2):not(h3):not(h4):not(h5):not(h6):not(ul):not(ol):not(li):not(blockquote):not(hr) {
  outline: 2px solid ${r.readOnly?`transparent`:r.theme.selected};

  @media print {
    outline: none;
  }
}

.ProseMirror.dragging .ProseMirror-selectednode,
.ProseMirror .${u.draggingSource} {
  opacity: 0.25;
}

.ProseMirror.dragging *::selection {
  background: transparent;
}
.ProseMirror.dragging *::-moz-selection {
  background: transparent;
}
.ProseMirror.dragging .selectedCell::after {
  display: none;
}

img.ProseMirror-separator {
  display: inline;
  border: none !important;
  margin: 0 !important;
}

.component-image {
  display: block;
}

.component-image:has(.image-icon) {
  display: inline-block;
  vertical-align: text-bottom;
}

.image-commented .${u.imageWrapper} {
  outline: ${r.theme.commentedImageOutlineLight} solid 2px;
}

// Removes forced paragraph spaces below images, this is needed to images
// being inline nodes that are displayed like blocks
.component-image + img.ProseMirror-separator,
.component-image + img.ProseMirror-separator + br.ProseMirror-trailingBreak {
  display: none;
}

// Keep the cursor hack before images but out of the flow, so it does not add a line above
img.ProseMirror-separator:has(+ .component-image) {
  position: absolute;
}

// Let paragraphs of floated images collapse so consecutive floats line up
p:has(> .component-image > .image-left-50, > .component-image > .image-right-50) {
  min-height: 0;
}

// In static HTML the parser lifts floats out of their paragraph, leaving empty ones
p:empty:has(+ .image-left-50, + .image-right-50),
&:is(.image-left-50, .image-right-50) + br.ProseMirror-trailingBreak + p:empty {
  min-height: 0;
}

&:is(.image-left-50, .image-right-50) + br.ProseMirror-trailingBreak {
  display: none;
}

.${u.imageCaption} {
  border: 0;
  display: block;
  font-style: italic;
  font-weight: normal;
  font-size: 13px;
  color: ${r.theme.textSecondary};
  padding: 8px 0 4px;
  line-height: 16px;
  text-align: center;
  min-height: 1em;
  outline: none;
  background: none;
  resize: none;
  user-select: text;
  margin: 0 auto !important;
  width: 100%;
  max-width: 100vw;
}

.ProseMirror[contenteditable="false"] {
  .${u.imageCaption} {
    pointer-events: none;
  }
  .${u.imageCaption}:empty {
    visibility: hidden;
  }
}

.${u.headingPositionAnchor}, .${u.imagePositionAnchor} {
  color: ${r.theme.text};
  pointer-events: none;
  display: block;
  position: relative;
  top: -60px;
  visibility: hidden;

  &:hover {
    text-decoration: none;
  }
}

.${u.headingPositionAnchor}:first-child,
// Edge case where multiplayer cursor is between start of cell and heading
.${u.headingPositionAnchor}:first-child + .${u.multiplayerCursor},
// Edge case where table grips are between start of cell and heading
.${u.headingPositionAnchor}:first-child + [role=button] + [role=button] {
  & + h1,
  & + h2,
  & + h3,
  & + h4 {
    margin-top: 0;
  }
}

a:first-child {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin-top: 0;
  }
}

h1:not(.placeholder):not([data-heading-prefix])::before {
  content: "H1";
}
h2:not(.placeholder):not([data-heading-prefix])::before {
  content: "H2";
}
h3:not(.placeholder):not([data-heading-prefix])::before {
  content: "H3";
}
h4:not(.placeholder):not([data-heading-prefix])::before {
  content: "H4";
}
h5:not(.placeholder):not([data-heading-prefix])::before {
  content: "H5";
}
h6:not(.placeholder):not([data-heading-prefix])::before {
  content: "H6";
}

.ProseMirror[contenteditable="true"]:focus-within,
.ProseMirror-focused {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    &:not(.placeholder):not([data-heading-prefix])::before {
      opacity: 1;
    }
    &:hover:not(.placeholder):not([data-heading-prefix])::before,
    &.${u.dragHandleTarget}:not(.placeholder):not([data-heading-prefix])::before {
      opacity: 0;
    }
    &[data-heading-prefix]::before {
      opacity: ${r.readOnly?1:.75};
    }
  }
}

.ProseMirror[contenteditable="true"] {
  & .${u.imageWrapper}.ProseMirror-selectednode > a {
    /* force zoom-in cursor if image node is selected */
    cursor: zoom-in !important;
  }
  &.ProseMirror-focused {
    .${u.imageWrapper}:not(.ProseMirror-selectednode) > a {
      /* prevents cursor from turning to pointer on pointer down */
      pointer-events: none;
    }
  }
  &:not(.ProseMirror-focused) {
    .${u.imageWrapper}  {
      & > a[href] {
        cursor: pointer;
      }
      & > a:not([href]) {
        /* prevents cursor from turning to pointer on pointer down */
        pointer-events: none;
      }
    }
  }
}

.ProseMirror[contenteditable="false"] {
  .${u.imageWrapper}  {
    & > a[href] {
      cursor: pointer;
    }
    & > a:not([href]) {
      cursor: zoom-in;
    }
  }
}

.with-emoji {
  margin-${r.$rtl?`right`:`left`}: -1em;
}

.emoji img {
  width: 1em;
  height: 1em;
  vertical-align: middle;
  position: relative;
  top: -0.1em;
}

.heading-anchor {
  display: none;
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;

  /* Sit left of the block drag handle, or in its place when read-only. */
  margin-left: ${r.readOnly?-26:-38}px;
  width: ${r.readOnly?26:18}px;
  align-items: center;
  justify-content: center;
  opacity: 0;
  user-select: none;
  color: ${r.theme.textTertiary};
  transition: color 150ms ease-in-out;
  cursor: var(--pointer);
  background: none;
  outline: none;
  border: 0;
  padding: 0;
  font-weight: 500;
  font-family: ${r.theme.fontFamilyMono};
  font-size: 16px;
  line-height: 1;
  box-sizing: border-box;

  &:hover {
    opacity: 1;
    color: ${r.theme.text};
  }

  &:dir(rtl) {
    margin-left: 0;
    margin-right: ${r.readOnly?-26:-38}px;
  }
}

.ProseMirror > {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    .heading-anchor {
      display: inline-flex;
    }
    &:not(.placeholder):not([data-heading-prefix])::before {
      display: ${r.readOnly?`none`:`inline-block`};
    }
  }
}

.placeholder::before {
  display: block;
  opacity: 0;
  transition: opacity 150ms ease-in-out;
  content: ${r.readOnly?``:`attr(data-empty-text)`};
  pointer-events: none;
  height: 0;
  color: ${r.theme.placeholder};
}

/** Show the placeholder if focused or the first visible item nth(2) accounts for block insert trigger */
.ProseMirror-focused .placeholder::before,
.placeholder:nth-child(1)::before,
.placeholder:nth-child(2)::before {
  opacity: 1;
}

/** An empty paragraph that holds an uploading image is not empty to the user */
.placeholder:has(> .${u.uploadPlaceholder})::before {
  content: none;
}

${r.commenting?`
.${u.comment} {
  &:not([data-resolved]):not([data-draft]), &[data-draft][data-user-id="${r.userId??``}"]  {
    text-decoration: underline 2px ${r.theme.commentMarkBackground};
    transition: background 100ms ease-in-out;

    &:hover {
      ${r.readOnly?`cursor: var(--pointer);`:``}
      background: ${r.theme.commentMarkBackground};

      * {
        background: transparent !important;
      }
    }
  }
}
`:`
.${u.comment} {
  background: transparent !important;
  border: none !important;
}
`}

.${u.notice} {
  display: flex;
  align-items: center;
  position: relative;
  ${x(r.theme,r.theme.noticeInfoBackground,r.theme.noticeInfoText)}
  border-radius: ${u.blockRadius};
  padding: 8px 10px 8px 8px;
  margin: .5em 0;

  a {
    text-decoration: underline;
  }

  p:first-child {
    margin-top: 0;
  }

  p:last-child {
    margin-bottom: 0;
  }
}

.${u.notice} .${u.noticeContent} {
  flex-grow: 1;
  min-width: 0;
}

.${u.notice} {
  .${u.noticeIcon} {
    width: 24px;
    height: 24px;
    align-self: flex-start;
    margin-right: 4px;
  }

  &:dir(rtl) .${u.noticeIcon} {
    margin-right: 0;
    margin-left: 4px;
  }
}

.${u.notice}.tip {
  ${x(r.theme,r.theme.noticeTipBackground,r.theme.noticeTipText)}
}

.${u.notice}.warning {
  ${x(r.theme,r.theme.noticeWarningBackground,r.theme.noticeWarningText)}
}

.${u.notice}.success {
  ${x(r.theme,r.theme.noticeSuccessBackground,r.theme.noticeSuccessText)}
}

blockquote {
  margin: 0;
  padding: 8px 10px 8px 1.5em;
  overflow: hidden;
  position: relative;

  &::before {
    content: "";
    display: inline-block;
    width: 2px;
    border-radius: 1px;
    position: absolute;
    margin-left: -1.5em;
    top: 0;
    bottom: 0;
    background: ${r.theme.quote};
  }

  &:dir(rtl)::before {
    margin-left: 0;
    margin-right: -1.5em;
  }
}

b,
strong {
  font-weight: 600;
}

.template-placeholder {
  color: ${r.theme.placeholder};
  border-bottom: 1px dotted ${r.theme.placeholder};
  border-radius: 2px;
  cursor: text;

  &:hover {
    border-bottom: 1px dotted
      ${r.readOnly?r.theme.placeholder:r.theme.textSecondary};
  }
}

p {
  margin: 0;
  min-height: 1.6em;
}

/* Make top-level paragraphs a positioning context so the comment gutter anchors
   to them (flush with the content column) */
.ProseMirror > p {
  position: relative;
}

.heading-content {
  position: relative;
}

/* The heading is taller than the line, so pin the gutter vertically to center
   its indicators against the text. Horizontal alignment is handled by the
   gutter's own rule. */
.heading-content .${u.commentGutter} {
  top: 0;
  bottom: 0;
  justify-content: center;
}

.heading-content a,
p a {
  color: ${r.theme.text};
  text-decoration: underline;
  text-decoration-color: ${e(.5,r.theme.text)};
  text-decoration-thickness: 1px;
  text-underline-offset: .15em;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
    text-decoration-color: ${r.theme.text};
    text-decoration-thickness: 1px;
  }
}

.heading-content a {
  font-weight: inherit;
}

a {
  color: ${r.theme.link};
  cursor: pointer;
}

.ProseMirror-focused {
  a {
    cursor: text;
  }
}

a:hover {
  text-decoration: ${r.readOnly?`underline`:`none`};
}

ul,
ol {
  margin: 0 0.1em 0 ${r.staticHTML?`0`:`-26px`};
  padding: 0 0 0 48px;

  &:has(p:dir(rtl)) {
    direction: rtl;
  }

  &:has(p:dir(rtl)),
  &:dir(rtl) {
    margin: 0 ${r.staticHTML?`0`:`-26px`} 0 0.1em;
    padding: 0 48px 0 0;
  }
}

ol ol {
  list-style: lower-alpha;
}

ol ol ol {
  list-style: lower-roman;
}

ul li,
ol li {
  position: relative;
  white-space: initial;
  text-align: start;
  margin-top: .25em;

  p {
    white-space: pre-wrap;
  }

  > div {
    width: 100%;
  }
}

.${u.checklistWrapper} {
  position: relative;
  margin: 1em 0;
}

li .${u.checklistWrapper} {
  position: static;
  margin: 0;
}

.${u.checklistCompletedToggle} {
  position: absolute;
  top: -8px;
  right: 0;
  padding: 4px 8px;
  font-size: 12px;
  background: ${r.theme.background};
  border: 1px solid ${r.theme.buttonNeutralBorder};
  border-radius: 6px;
  color: ${r.theme.textSecondary};
  cursor: var(--pointer);
  user-select: none;
  z-index: 1;
  opacity: 0;
  transition: all 100ms ease-in-out;

  &:${s} {
    background: ${r.theme.buttonNeutralBackground};
    color: ${r.theme.text};
  }

  &:active {
    transform: scale(0.98);
  }
}

.${u.checklistWrapper}:${s} .${u.checklistCompletedToggle},
.${u.checklistWrapper}:focus-within .${u.checklistCompletedToggle} {
  opacity: 1;
}

.${u.checklistWrapper}.${u.checklistCompletedHidden} .${u.checklistCompletedToggle} {
  opacity: 1;
}

td .${u.checklistCompletedToggle},
th .${u.checklistCompletedToggle} {
  top: -32px;
}

.${u.checklistWrapper}.${u.checklistCompletedHidden} ul.checkbox_list > li.checked {
  display: none;
}

ul.checkbox_list {
  padding: 0;
  margin-left: -24px;
  margin-right: 0;

  & > li {
    display: flex;
    list-style: none;
    padding-left: 24px;
    padding-right: 0;
  }

  &:has(p:dir(rtl)) {
    margin-left: 0;
    margin-right: -24px;

    & > li {
      padding-left: 0;
      padding-right: 24px;
    }
  }
}

ul.checkbox_list > li.checked > div > p {
  color: ${r.theme.textTertiary};
}

ul.checkbox_list {
  & > li > span[contenteditable="false"] {
    cursor: text;
  }

  .checkbox {
    display: inline-block;
    cursor: var(--pointer);
    pointer-events: ${r.readOnly&&!r.readOnlyWriteCheckboxes?`none`:`initial`};
    width: 14px;
    height: 14px;
    position: relative;
    top: 1px;
    transition: transform 100ms ease-in-out;
    opacity: .8;
    margin: 0 0.5em 0 0;

    &[aria-checked=true] {
      opacity: 1;
    }

    &:active {
      transform: scale(0.9);
    }

    svg {
      display: block;
      width: 14px;
      height: 14px;
      overflow: visible;
    }

    .checkbox-box {
      fill: ${r.theme.accent};
      fill-opacity: 0;
      stroke: ${r.theme.text};
      stroke-width: 2;
      transition: fill-opacity 100ms ease-in-out, stroke 100ms ease-in-out;
    }

    .checkbox-tick {
      fill: none;
      stroke: ${r.theme.accentText};
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-dasharray: 14;
      stroke-dashoffset: 14;
      transition: stroke-dashoffset 200ms ease-in-out;
    }

    &[aria-checked=true] {
      .checkbox-box {
        fill-opacity: 1;
        stroke: ${r.theme.accent};
      }
      .checkbox-tick {
        stroke-dashoffset: 0;
      }
    }

    /* Static fallback for environments without inline SVG (e.g. SSR) */
    &:not(:has(svg)) {
      background-image: ${`url("data:image/svg+xml,%3Csvg width='14' height='14' viewBox='0 0 14 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M3 0C1.34315 0 0 1.34315 0 3V11C0 12.6569 1.34315 14 3 14H11C12.6569 14 14 12.6569 14 11V3C14 1.34315 12.6569 0 11 0H3ZM3 2C2.44772 2 2 2.44772 2 3V11C2 11.5523 2.44772 12 3 12H11C11.5523 12 12 11.5523 12 11V3C12 2.44772 11.5523 2 11 2H3Z' fill='${r.theme.text.replace(/#/g,`%23`)}' /%3E%3C/svg%3E%0A");`}

      &[aria-checked=true] {
        background-image: ${`url(
            "data:image/svg+xml,%3Csvg width='14' height='14' viewBox='0 0 14 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M3 0C1.34315 0 0 1.34315 0 3V11C0 12.6569 1.34315 14 3 14H11C12.6569 14 14 12.6569 14 11V3C14 1.34315 12.6569 0 11 0H3ZM4.26825 5.85982L5.95873 7.88839L9.70003 2.9C10.0314 2.45817 10.6582 2.36863 11.1 2.7C11.5419 3.03137 11.6314 3.65817 11.3 4.1L6.80002 10.1C6.41275 10.6164 5.64501 10.636 5.2318 10.1402L2.7318 7.14018C2.37824 6.71591 2.43556 6.08534 2.85984 5.73178C3.28412 5.37821 3.91468 5.43554 4.26825 5.85982Z' fill='${r.theme.accent.replace(/#/g,`%23`)}' /%3E%3C/svg%3E%0A"
        )`};
      }
    }
  }

  &:has(p:dir(rtl)) {
    .checkbox {
      margin: 0 0 0 0.5em;
    }
  }
}

li p:first-child {
  margin: 0;
  word-break: break-word;
}

/* Space block images in list items like top-level blocks */
li .component-image:has(> .image:not(.image-icon, .image-left-50, .image-right-50)) {
  margin: .5em 0;
}

hr {
  position: relative;
  height: 1em;
  border: 0;
  clear: both;
}

hr::before {
  content: "";
  display: block;
  position: absolute;
  border-top: 1px solid ${r.theme.divider};
  top: 0.5em;
  left: 0;
  right: 0;
}

hr.page-break {
  page-break-after: always;
}

hr.page-break::before {
  border-top: 1px dashed ${r.theme.divider};
}

hr.ProseMirror-selectednode::before {
  border-top-color: ${r.theme.text};
}

.math-inline .math-src .ProseMirror,
code {
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;

  border-radius: 4px;
  border: 1px solid ${r.theme.codeBorder};
  background: ${r.theme.codeBackground};
  padding: 3px 4px;
  color: ${r.theme.code};
  font-family: ${r.theme.fontFamilyMono};
  font-size: 90%;

  &.inline {
    color: ${r.theme.codeKeyword};
  }

  .${u.codeWord} {
    @media (min-width: ${t.tablet}px) {
      white-space: nowrap;
    }
  }
}

mark {
  border-radius: 1px;
  padding: 2px 0;
  color: ${r.theme.text};

  a {
    color: ${r.theme.text};
  }
}

.external-link {
  cursor: pointer;
  display: inline-block;
  position: relative;
  top: 2px;
  width: 16px;
  height: 16px;
}

.${u.codeBlock} {
  position: relative;
  font-size: 90%;
  border-radius: ${u.blockRadius};

  &:hover .${u.codeBlockToggle} button,
  &:focus-within .${u.codeBlockToggle} button {
    opacity: 1;
  }
}

.${u.codeBlock}[data-language=none],
.${u.codeBlock}[data-language=markdown] {
  pre code {
    color: ${r.theme.text};
  }
}

.${u.codeBlock}[data-language=mermaid],
.${u.codeBlock}[data-language=mermaidjs] {
  ${!r.staticHTML&&i`
      pre {
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
        margin-bottom: -20px;
        overflow: hidden;
      }
    `}

  &:is(.code-active)
    + .${u.mermaidDiagram}:not(.parse-error):not(.empty) {
    cursor: zoom-in;
  }

  // Hide code without display none so toolbar can still be positioned against it
  &:not(.code-active) {
    height: ${r.staticHTML||r.readOnly?`auto`:`0`};
    margin: 0.5em 0 -0.75em 0px;
    overflow: hidden;
    position: relative;
  }

  &.ProseMirror-selectednode {
    outline: none;

    & + .${u.mermaidDiagram} {
      &:not(.parse-error):not(.empty) {
        cursor: zoom-in;
      }
      outline: 2px solid ${r.theme.selected};
    }
  }
}

.ProseMirror[contenteditable="false"] .${u.codeBlock}[data-language=mermaid],
.ProseMirror[contenteditable="false"] .${u.codeBlock}[data-language=mermaidjs] {
    height: 0;
    overflow: hidden;

    & + .${u.mermaidDiagram}:not(.parse-error):not(.empty) {
      cursor: zoom-in;
    }
}

.ProseMirror.exported {
    .${u.codeBlock}[data-language=mermaid],
    .${u.codeBlock}[data-language=mermaidjs] {
        height: auto;
        overflow: visible;

        .${u.codeBlockLineNumber} {
          display: none;
        }
    }

    .${u.mermaidDiagram} {
        display: none;
    }
}

.${u.codeBlock}.with-line-wrap {
  pre {
    white-space: pre-wrap;
    word-break: break-all;
  }
}

.${u.codeBlock}.with-line-numbers {
  pre {
    // Position line numbers against the block, so they stay in place when
    // the code scrolls horizontally.
    position: static;
    padding-left: calc(var(--line-number-gutter-width, 0) * 1em + 1.5em);
  }

  code {
    counter-reset: line;
  }

  .${u.codeBlockLineNumber} {
    position: absolute;
    left: 1px;
    box-sizing: content-box;
    width: calc(var(--line-number-gutter-width, 0) * 1em + .25em);
    padding: 0 0.75em 0 0.5em;
    color: ${r.theme.textTertiary};
    background: ${r.theme.codeBackground};
    text-align: right;
    font-variant-numeric: tabular-nums;
    user-select: none;
    pointer-events: none;

    &::before {
      counter-increment: line;
      content: counter(line);
    }
  }
}

.${u.codeBlock}.collapsed {
  overflow: clip;

  pre {
    pointer-events: none;
    max-height: calc(10 * 1.4em + 0.75em);
    overflow: hidden;
  }

  &::before {
    content: "";
    position: absolute;
    bottom: 1px;
    left: 1px;
    right: 1px;
    height: 120px;
    z-index: 1;
    pointer-events: none;
    border-radius: 0 0 4px 4px;
    background: linear-gradient(
      to bottom,
      ${n(1,r.theme.codeBackground)} 0%,
      ${n(.2,r.theme.codeBackground)} 70%,
      ${r.theme.codeBackground} 100%
    );
  }

  @media print {
    overflow: visible;

    pre {
      max-height: none;
      overflow: visible;
    }

    &::before {
      display: none;
    }
  }
}

// Covers the block so the button can stick to the bottom of the viewport
// while the block is in view.
.${u.codeBlockToggle} {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  pointer-events: none;
  user-select: none;

  @media print {
    display: none !important;
  }
}

.${u.codeBlockToggle} button {
  display: inline-flex;
  align-items: center;
  position: sticky;
  bottom: 16px;
  margin: 0 0 16px;
  padding: 0 8px;
  border: 0;
  border-radius: 100px;
  background: ${r.theme.background};
  color: ${r.theme.buttonNeutralText};
  box-shadow: rgba(0, 0, 0, 0.07) 0px 1px 2px, ${r.theme.buttonNeutralBorder} 0 0 0 1px inset;
  font-size: 13px;
  font-weight: 500;
  height: 24px;
  cursor: var(--pointer);
  user-select: none;
  appearance: none !important;
  opacity: 0;
  transition: opacity 150ms ease;
  pointer-events: auto;

  &:hover {
    background: ${r.theme.backgroundSecondary};
  }
}

.${u.mermaidDiagram} {
  ${b(r.theme)}
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0.75em 0;
  min-height: 1.6em;
  border-radius: ${u.blockRadius};
  padding: 8px;
  user-select: none;
  cursor: default;

  @media print {
    ${b(l)}
  }

  &.empty {
    font-family: ${r.theme.fontFamilyMono};
    font-size: 14px;
    color: ${r.theme.placeholder};
  }

  &.parse-error {
    font-family: ${r.theme.fontFamilyMono};
    font-size: 14px;
    color: ${r.theme.brand.red};
  }
}

pre {
  display: block;
  overflow-x: auto;
  padding: 0.75em 1em;
  line-height: 1.4em;
  position: relative;
  background: ${r.theme.codeBackground};
  border-radius: 4px;
  border: 1px solid ${r.theme.codeBorder};
  margin: .5em 0;

  -webkit-font-smoothing: initial;
  font-family: ${r.theme.fontFamilyMono};
  direction: ltr;
  text-align: left;
  white-space: pre;
  word-spacing: normal;
  word-break: normal;
  -moz-tab-size: 4;
  -o-tab-size: 4;
  tab-size: 4;
  -webkit-hyphens: none;
  -moz-hyphens: none;
  -ms-hyphens: none;
  hyphens: none;
  color: ${r.theme.code};

  code {
    font-size: inherit;
    background: none;
    padding: 0;
    border: 0;
  }
}

table {
  width: 100%;
  border-collapse: separate;
  border-radius: ${u.blockRadius};
  box-sizing: border-box;
  border: 1px solid ${r.theme.divider};
  border-left: 0;
  border-spacing: 0;

  * {
    box-sizing: border-box;
  }

  tr {
    position: relative;
    border-bottom: 1px solid ${r.theme.divider};
    border-color: inherit;
  }

  td,
  th {
    position: relative;
    vertical-align: top;
    position: relative;
    padding: 4px 8px;
    text-align: start;
    font-weight: normal;
    border-left: 1px solid ${r.theme.divider};
    border-top: 1px solid ${r.theme.divider};
  }

  th {
    background: ${r.theme.background};
    background-image: linear-gradient(
      ${n(.75,r.theme.divider)},
      ${n(.75,r.theme.divider)}
    );
    color: ${r.theme.textSecondary};
    font-weight: 500;
  }

  tr:first-child th,
  tr:first-child td {
    border-top: 0;
  }
  tr:first-child th[data-first-column],
  tr:first-child td[data-first-column] {
    border-top-left-radius: ${u.blockRadius};
  }
  th[data-first-column][data-last-row],
  td[data-first-column][data-last-row] {
    border-bottom-left-radius: ${u.blockRadius};
  }
  tr:first-child th[data-last-column],
  tr:first-child td[data-last-column] {
    border-top-right-radius: ${u.blockRadius};
  }
  th[data-last-column][data-last-row],
  td[data-last-column][data-last-row] {
    border-bottom-right-radius: ${u.blockRadius};
  }

  // When filters hide the last row, the last visible row rounds the corners.
  tr:not(.${u.tableRowFiltered}):not(:has(~ tr:not(.${u.tableRowFiltered}))) {
    > [data-first-column] {
      border-bottom-left-radius: ${u.blockRadius};
    }
    > [data-last-column] {
      border-bottom-right-radius: ${u.blockRadius};
    }
  }

  /* keeps the insert button above the grips of neighboring cells */
  td:has(.${u.tableAddRow}:hover, .${u.tableAddColumn}:hover),
  th:has(.${u.tableAddRow}:hover, .${u.tableAddColumn}:hover) {
    z-index: 11;
  }

  td .component-embed {
    padding: 4px 0;
  }

  ${!r.staticHTML&&i`
      @media screen {
        [data-narrow]:not(.${u.tableCellActive}) > p {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
          overflow: hidden;
        }
      }
    `}

  td[data-bgcolor],
  th[data-bgcolor] {
    color: var(--cell-text-color, ${r.theme.text});
    background: linear-gradient(var(--cell-bg-color), var(--cell-bg-color)), linear-gradient(${r.theme.background}, ${r.theme.background});

    p, a, p a {
      color: var(--cell-text-color, inherit);
    }

    a, p a {
      text-decoration: underline;
      text-decoration-color: var(--cell-text-color, inherit);
    }
  }

  .selectedCell {
    /* Using box-shadow inset instead of background to allow overlay on cell background colors */
    box-shadow: inset 0 0 0 9999px ${r.theme.tableSelectedBackground};

    /* fixes Firefox background color painting over border:
      * https://bugzilla.mozilla.org/show_bug.cgi?id=688556 */
    background-clip: padding-box;

    @media print {
      box-shadow: none;
    }
  }

  .${u.tableAddRow},
  .${u.tableAddColumn} {
    display: block;
    position: absolute;
    background: ${r.theme.accent};
    cursor: var(--pointer);

    /* above the grips while the insert line is shown */
    &:hover {
      z-index: 11;
    }

    &:hover::after {
      width: 16px;
      height: 16px;
      z-index: 20;
      background-color: ${r.theme.accent};
      background-size: 16px 16px;
      background-position: 50% 50%;
      background-image: url("data:image/svg+xml;base64,${btoa(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 5C11.4477 5 11 5.44772 11 6V11H6C5.44772 11 5 11.4477 5 12C5 12.5523 5.44772 13 6 13H11V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V13H18C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11H13V6C13 5.44772 12.5523 5 12 5Z" fill="white"/></svg>`)}")
    }

    // extra clickable area
    &::before {
      content: "";
      display: block;
      cursor: var(--pointer);
      position: absolute;
      width: 24px;
      height: 24px;
    }
  }

  .${u.tableAddRow} {
    bottom: calc(var(--span-end, 0%) - 1px);
    left: -10px;
    width: 0;
    height: 2px;
    z-index: 1;

    &::after {
      content: "";
      position: absolute;
      bottom: -1px;
      left: -10px;
      width: 4px;
      height: 4px;
      display: ${r.readOnly?`none`:`block`};
      border-radius: 100%;
      background-color: var(--table-grip, ${r.theme.divider});
    }

    &:hover {
      width: calc(var(--table-width) - ${u.padding*1.5}px - 6px);
    }

    &:hover::after {
      bottom: -7.5px;
      left: -16px;
    }

    // extra clickable area
    &::before {
      bottom: -12px;
      left: -18px;
    }

    &.first {
      bottom: auto;
      top: -1px;

      &::before {
        bottom: auto;
        top: -12px;
      }
    }
  }

  .${u.tableAddColumn} {
    top: -10px;
    right: calc(var(--span-end, 0%) - 1px);
    width: 2px;
    height: 0;
    /* above the column grips, the clickable area is only the gap above them */
    z-index: 3;

    &::after {
      content: "";
      position: absolute;
      top: -10px;
      right: -1px;
      width: 4px;
      height: 4px;
      display: ${r.readOnly?`none`:`block`};
      border-radius: 100%;
      background-color: var(--table-grip, ${r.theme.divider});
    }

    &:hover {
      height: calc(var(--table-height) - ${u.padding}px);
    }

    &:hover::after {
      top: -16px;
      right: -7px;
    }

    // extra clickable area
    &::before {
      top: -12px;
      right: -7px;
      width: 16px;
      height: 8px;
    }

    &.first {
      right: auto;
      left: -1px;

      &::before {
        right: auto;
        left: -7px;
      }
    }
  }

  .${u.tableGripColumn} {
    /* usage of ::after for all of the table grips works around a bug in
     * prosemirror-tables that causes Safari to hang when selecting a cell
     * in an empty table:
     * https://github.com/ProseMirror/prosemirror/issues/947 */
    &::after {
      content: "";
      cursor: grab;
      position: absolute;
      top: -14px;
      left: var(--span-start, 0);
      width: var(--span-size, 100%);
      height: 6px;
      /* transparent border increases the clickable area */
      border: solid transparent;
      border-width: 4px 0;
      background-clip: padding-box;
      background-color: var(--table-grip, ${r.theme.divider});
      display: ${r.readOnly?`none`:`block`};
      /* above the add column controls so narrow columns stay draggable */
      z-index: 2;
    }

    &:hover::after {
      background-color: ${r.theme.text};
    }

    body.${u.tableDragging} &:hover::after {
      background-color: var(--table-grip, ${r.theme.divider});
    }
    &.first::after {
      border-top-left-radius: 3px 7px;
      border-bottom-left-radius: 3px 7px;
    }
    &.last::after {
      border-top-right-radius: 3px 7px;
      border-bottom-right-radius: 3px 7px;
    }
    &.selected::after {
      background-color: ${r.theme.tableSelected};
    }
  }

  .${u.tableGripRow} {
    &::after {
      content: "";
      cursor: grab;
      position: absolute;
      left: -14px;
      top: var(--span-start, 0);
      height: var(--span-size, 100%);
      width: 6px;
      /* transparent border increases the clickable area */
      border: solid transparent;
      border-width: 0 4px;
      background-clip: padding-box;
      background-color: var(--table-grip, ${r.theme.divider});
      display: ${r.readOnly?`none`:`block`};
      /* above the add row controls so short rows stay draggable */
      z-index: 2;
    }

    &:hover::after {
      background-color: ${r.theme.text};
    }

    body.${u.tableDragging} &:hover::after {
      background-color: var(--table-grip, ${r.theme.divider});
    }
    &.first::after {
      border-top-left-radius: 7px 3px;
      border-top-right-radius: 7px 3px;
    }
    &.last::after {
      border-bottom-left-radius: 7px 3px;
      border-bottom-right-radius: 7px 3px;
    }
    &.selected::after {
      background-color: ${r.theme.tableSelected};
    }
  }

  .${u.tableGrip} {
    &::after {
      content: "";
      cursor: var(--pointer);
      width: 12px;
      height: 12px;
      border-radius: 50%;
      /* transparent border increases the clickable area */
      border: 4px solid transparent;
      background-clip: padding-box;
      background-color: var(--table-grip, ${r.theme.divider});
      box-shadow: inset 0 0 0 2px var(--table-grip-border, ${r.theme.background});
      position: absolute;
      top: -17px;
      left: -17px;
      display: ${r.readOnly?`none`:`block`};
      z-index: 10;
    }

    &:hover::after {
      background-color: ${r.theme.text};
    }
    &.selected::after {
      background-color: ${r.theme.tableSelected};
    }
    &.dragging::after {
      background-color: ${r.theme.accent};
      opacity: 0.5;
    }
  }

  .${u.tableAddRow},
  .${u.tableAddColumn},
  .${u.tableGrip},
  .${u.tableGripColumn},
  .${u.tableGripRow} {
    @media print {
      display: none;
    }
  }
}

.${u.tableDragDropIndicator} {
  position: absolute;
  background: ${r.theme.accent};
  pointer-events: none;
  z-index: 100;
  opacity: 0;
  transition: opacity 100ms ease-in-out;

  &.active {
    opacity: 1;
  }

  &[data-type="row"] {
    height: 2px;
    border-radius: 1px;
  }

  &[data-type="column"] {
    width: 2px;
    border-radius: 1px;
  }
}

.${u.tableGripRow},
.${u.tableGripColumn} {
  &.dragging::after {
    cursor: grabbing;
    background-color: ${r.theme.accent};
    opacity: 0.5;
  }
}

.${u.tableDragIndicatorLeft},
.${u.tableDragIndicatorRight} {
  position: absolute;
  top: 0;
  width: 2px;
  height: calc(var(--table-height) - ${u.padding}px - 10px);
  background: ${r.theme.accent};
  z-index: 100;
  pointer-events: none;
}

.${u.tableDragIndicatorLeft} {
  left: -1px;
}

.${u.tableDragIndicatorRight} {
  right: -1px;
}

.${u.tableDragIndicatorTop},
.${u.tableDragIndicatorBottom} {
  position: absolute;
  left: 0;
  height: 2px;
  width: calc(var(--table-width) - ${u.padding*2}px - 2px);
  background: ${r.theme.accent};
  z-index: 100;
  pointer-events: none;
}

.${u.tableDragIndicatorTop} {
  top: -1px;
}

.${u.tableDragIndicatorBottom} {
  bottom: -1px;
}

.${u.table} {
  position: relative;
  /* stops the negative margin of the scroll area from moving the wrapper over the block above */
  display: flow-root;

  // The browser moves the header row in the same frame as the scroll, a scroll
  // listener is always one frame behind.
  @supports (animation-timeline: view()) {
    view-timeline: --sticky-table-header block;
    view-timeline-inset: var(--header-offset, ${56}px) 0px;

    > .${u.tableScrollable} > table > tbody > tr:first-child > th {
      animation: ${m} linear both;
      animation-timeline: --sticky-table-header;
      animation-range:
        exit-crossing var(--sticky-header-start, 0px)
        exit-crossing calc(var(--sticky-header-start, 0px) + var(--sticky-header-travel, 0px));
    }
  }
}

table .${u.table} > .${u.tableScrollable} > table > tbody > tr:first-child > th {
  animation: none;
}

.${u.tableRowFiltered} {
  display: none;
}

// Buttons without a filter are transparent rather than hidden, so that they
// stay in the tab order and are announced by screen readers.
.${u.tableFilterButton} {
  display: block;
  opacity: 0;
  pointer-events: none;
  position: absolute;
  top: 50%;
  inset-inline-end: 4px;
  translate: 0 -50%;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: ${r.theme.backgroundSecondary};
  color: inherit;
  cursor: var(--pointer);
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    inset: 2px;
    background-color: currentColor;
    mask: url("data:image/svg+xml;base64,${btoa(`<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="7" width="14" height="2" rx="1"/><rect x="7.5" y="11" width="9" height="2" rx="1"/><rect x="10" y="15" width="4" height="2" rx="1"/></svg>`)}") center / contain no-repeat;
  }

  &.active::before {
    background-color: ${r.theme.text};
  }

  &.active,
  &.expanded,
  &:focus-visible {
    opacity: 1;
    pointer-events: auto;
  }

  @media print {
    display: none !important;
  }
}

th:hover > .${u.tableFilterButton} {
  opacity: 1;
  pointer-events: auto;
}

// Without hover, readers have no column menu to filter from.
${r.readOnly?`
@media (hover: none) {
  .${u.tableFilterButton} {
    opacity: 1;
    pointer-events: auto;
  }
}
`:``}

th:has(> .${u.tableFilterButton}.active) {
  padding-inline-end: 28px;
}

.${u.tableFilterBar} {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-top: 4px;
  font-size: 14px;
  color: ${r.theme.textTertiary};
  user-select: none;

  button {
    padding: 0 4px;
    border: 0;
    border-radius: 4px;
    background: none;
    font: inherit;
    color: ${r.theme.textSecondary};
    cursor: var(--pointer);

    &:hover,
    &:focus-visible {
      color: ${r.theme.text};
      background: ${r.theme.backgroundSecondary};
    }
  }

  ${r.readOnly?`
  &.inactive,
  .save {
    display: none;
  }
  `:``}

  @media print {
    display: none;
  }
}

.${u.tableStickyHeader} {
  > .${u.tableScrollable} > table > tbody > tr:first-child {
    position: relative;
    z-index: 2;

    > th {
      // Safari requires the header cell to have raised z-index too
      z-index: 2;
    }
  }

  > .${u.tableScrollable} > table > tbody > tr:first-child > th {
    @supports not (animation-timeline: view()) {
      transform: translateY(calc(var(--header-offset, ${56}px) + var(--sticky-scroll-offset, 0px)));
    }

    // Mask content scrolling past the top of the header (first shadow) and draw
    // the divider below it (second shadow). Using box-shadow rather than a real
    // border avoids changing the row height when the sticky class toggles, which
    // otherwise causes a flicker loop at the bottom of the table via scroll anchoring.
    box-shadow: 0 -1px 0 ${r.theme.divider}, 0 1px 0 ${r.theme.divider};
    border-radius: 0 !important;

    .${u.tableGripColumn},
    .${u.tableAddColumn},
    .${u.tableAddRow},
    .${u.tableGrip} {
      display: none;
    }
  }

  > .${u.tableGrip} {
    display: none;
  }
}

.${u.tableStickyColumn} {
  // The padding of the scroll container also holds the column back, so the
  // column stops at the same place it sits when the table is not scrolled.
  > .${u.tableScrollable} > table > tbody > tr > th[data-first-column] {
    position: sticky;
    left: 0;
    z-index: 1;
  }

  // The first cell is part of both the sticky row and column, so it goes above both.
  &.${u.tableStickyHeader} > .${u.tableScrollable} > table > tbody > tr:first-child > th[data-first-column] {
    z-index: 3;
  }

  // Move the scroll shadow from the edge of the table to the edge of the column.
  &.${u.tableShadowLeft} {
    &::before {
      box-shadow: none;
    }

    > .${u.tableScrollable} > table > tbody > tr > th[data-first-column]::after {
      content: "";
      position: absolute;
      top: -1px;
      bottom: -1px;
      right: -${u.padding}px;
      width: ${u.padding}px;
      pointer-events: none;
      box-shadow: 16px 0 16px -16px inset rgba(0, 0, 0, ${r.theme.isDark?1:.25});
    }
  }
}

.${u.tableScrollable} {
  position: relative;
  margin: ${r.readOnly?`-.5em`:`-${h}px`} ${-u.padding}px -0.5em;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
  overflow-y: hidden;
  overflow-x: auto;
  overflow-anchor: none;
  padding-top: ${r.readOnly?`.5em`:`${h}px`};
  padding-bottom: .5em;
  padding-left: ${u.padding}px;
  padding-right: ${u.padding}px;
  transition: border 250ms ease-in-out 0s;

  ${r.readOnly?``:`
  /* the padding overlaps the block above, which must stay clickable */
  pointer-events: none;

  /* fades the block above behind the controls, it does not scroll with the table */
  &:has(.${u.tableGripColumn}) {
    background: linear-gradient(${n(1,r.theme.background)}, ${n(.15,r.theme.background)} 50%) 0 0 / 100% ${h}px no-repeat;
  }

  > table {
    pointer-events: auto;
  }
  `}

  &:hover {
    scrollbar-color: ${r.theme.scrollbarThumb} ${r.theme.scrollbarBackground};
  }

  & ::-webkit-scrollbar {
    height: 14px;
    background-color: transparent;
  }

  &:hover ::-webkit-scrollbar {
    background-color: ${r.theme.scrollbarBackground};
  }

  & ::-webkit-scrollbar-thumb {
    background-color: transparent;
    border: 3px solid transparent;
    border-radius: 7px;
  }

  &:hover ::-webkit-scrollbar-thumb {
    background-color: ${r.theme.scrollbarThumb};
    border-color: ${r.theme.scrollbarBackground};
  }
}

.${u.tableShadowLeft}::before,
.${u.tableShadowRight}::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: -1em;
  width: 32px;
  z-index: 20;
  transition: box-shadow 250ms ease-in-out;
  border: 0px solid transparent;
  pointer-events: none;
}

/* also covers the column grips above the table */
.${u.tableShadowLeft}:has(.${u.tableGripColumn})::before,
.${u.tableShadowRight}:has(.${u.tableGripColumn})::after {
  top: -10px;
}

.${u.tableShadowLeft}::before {
  left: -${u.padding}px;
  right: auto;
  box-shadow: 16px 0 16px -16px inset rgba(0, 0, 0, ${r.theme.isDark?1:.25});
  border-left: ${u.padding}px solid ${r.theme.background};
}

.${u.tableShadowRight}::after {
  right: -${u.padding}px;
  left: auto;
  box-shadow: -16px 0 16px -16px inset rgba(0, 0, 0, ${r.theme.isDark?1:.25});
  border-right: ${u.padding}px solid ${r.theme.background};
}

.block-menu-trigger {
  opacity: 0;
  pointer-events: none;
  display: ${r.readOnly?`none`:`inline`};
  width: 24px;
  height: 24px;
  color: ${r.theme.textSecondary};
  background: none;
  position: absolute;
  transition: color 150ms cubic-bezier(0.175, 0.885, 0.32, 1.275),
    opacity 150ms ease-in-out;
  outline: none;
  border: 0;
  padding: 0;
  margin-top: 1px;
  margin-${r.$rtl?`right`:`left`}: -28px;
  border-radius: 4px;

  &:hover,
  &:focus {
    cursor: var(--pointer);
    color: ${r.theme.text};
    background: ${r.theme.backgroundSecondary};
  }
}

.ProseMirror[contenteditable="true"]:focus-within,
.ProseMirror-focused .block-menu-trigger,
.block-menu-trigger:active,
.block-menu-trigger:focus {
  opacity: 1;
  pointer-events: initial;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
}

.ProseMirror-gapcursor::after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  height: 2px;
  background: ${r.theme.accent};
  border-radius: 1px;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}

del {
  color: ${r.theme.slate};
  text-decoration: strikethrough;
}

@media print {
  // The heading level labels are an editing affordance, but the same pseudo
  // element carries the heading prefix, which is content and must be printed.
  .placeholder::before,
  .block-menu-trigger,
  .heading-anchor,
  button.show-source-button,
  h1:not(.placeholder):not([data-heading-prefix])::before,
  h2:not(.placeholder):not([data-heading-prefix])::before,
  h3:not(.placeholder):not([data-heading-prefix])::before,
  h4:not(.placeholder):not([data-heading-prefix])::before,
  h5:not(.placeholder):not([data-heading-prefix])::before,
  h6:not(.placeholder):not([data-heading-prefix])::before {
    display: none;
  }

  .image {
    page-break-inside: avoid;
  }

  .${u.comment} {
    border: 0;
    background: none;
  }

  .page-break {
    opacity: 0;
  }

  pre {
    overflow-x: hidden;
    white-space: pre-wrap;
  }

  // A page cannot scroll, so wide tables drop their column widths and wrap
  // their content to fit the page instead of being cut off at the edge.
  .${u.tableScrollable} {
    overflow: visible;
  }

  table {
    width: 100% !important;
    min-width: 0 !important;
  }

  col {
    width: auto !important;
  }

  td,
  th {
    min-width: 0 !important;
    overflow-wrap: anywhere;

    .${u.codeWord} {
      white-space: normal;
    }
  }

  em,
  blockquote {
    font-family: "SF Pro Text", ${r.theme.fontFamily};
  }
}

li > .${u.toggleBlock} {
  position: relative;
  /* Nudge the toggle to visually align with the first line of list-item text.
     Keep this in em so it scales with the current font size. */
  top: 0.4em;
}

.${u.toggleBlock} {
  display: flex;
  /* Establish a positioning context so comment gutters on nested content anchor
     here (flush with the content column) rather than the padded .ProseMirror. */
  position: relative;

  &:focus-within {
    transition-delay: 0.1s;
  }

  &.${u.toggleBlockFolded} {
    &:dir(rtl) {
      --rotate-by: 90deg;
    }
    &:dir(ltr) {
      --rotate-by: -90deg;
    }
    /* Folded content is always included when printing */
    @media not print {
      > .${u.toggleBlockContent} > :is(:not(.${u.toggleBlockHead})) {
        display: none;
      }
      > .${u.toggleBlockContent} > :is(a.heading-name) {
        display: unset;
      }
      > .${u.toggleBlockButton} svg {
        transform: rotate(var(--rotate-by));
      }
    }
    > .${u.toggleBlockButton} {
      svg {
        pointer-events: none;
      }
      opacity: 1;
    }
  }

  > .${u.toggleBlockButton} {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    --line-height: var(--line-height-p);
    --font-size: var(--font-size-p);

    &:has(+ .${u.toggleBlockContent} > .${u.toggleBlockHead} > h1) {
      --line-height: calc(var(--line-height-h) + 0.2);
      --font-size: var(--font-size-h1);
    }

    &:has(+ .${u.toggleBlockContent} > .${u.toggleBlockHead} > h2) {
      --line-height: calc(var(--line-height-h) + 0.2);
      --font-size: var(--font-size-h2);
    }

    &:has(+ .${u.toggleBlockContent} > .${u.toggleBlockHead} > h3) {
      --line-height: calc(var(--line-height-h) + 0.2);
      --font-size: var(--font-size-h3);
    }

    &:has(+ .${u.toggleBlockContent} > .${u.toggleBlockHead} > h4) {
      --line-height: calc(var(--line-height-h) + 0.2);
      --font-size: var(--font-size-h4);
    }

    color: ${r.theme.text};
    opacity: 0.75;
    cursor: var(--pointer);
    background: none;
    outline: none;
    border: 0;
    margin: 0;
    padding: 0;
    height: calc(var(--line-height) * var(--font-size));
    width: 20px;
    overflow: unset;

    &:focus,
    &:hover {
      opacity: 1;
    }

    > svg {
      transition: transform 200ms ease-out;
      flex-shrink: 0;
    }
  }

  > .${u.toggleBlockContent} {
    > :is(:not(.${u.toggleBlockHead})) {
      margin-top: 0.5em;
    }
    > :is(:first-child) {
      margin-top: 0;
    }
    > .${u.toggleBlockHead} {
      /* The title acts as a fold/unfold control when the document is read-only */
      ${r.readOnly?`cursor: var(--pointer);`:``}

      > * {
        margin-top: 0;
      }

      /* When the title is a heading, match the placeholder text to its size */
      &.placeholder:has(> :is(h1, h2, h3, h4))::before {
        font-weight: 600;
      }
      &.placeholder:has(> h1)::before {
        font-size: var(--font-size-h1);
      }
      &.placeholder:has(> h2)::before {
        font-size: var(--font-size-h2);
      }
      &.placeholder:has(> h3)::before {
        font-size: var(--font-size-h3);
      }
      &.placeholder:has(> h4)::before {
        font-size: var(--font-size-h4);
      }
    }
    flex-grow: 1;
    overflow: unset;
    min-width: 0;
  }
}
`}
  ${()=>i`
  .${u.notice} {
    hr:not(.ProseMirror-selectednode)::before {
      border-top-color: var(--notice-divider);
    }

    code,
    pre {
      background: var(--notice-code-background);
      border-color: var(--notice-code-border);
    }

    pre code {
      background: none;
    }

    .${u.codeBlock}.with-line-numbers::after {
      background: var(--notice-code-background);
    }

    .${u.codeBlock}.collapsed::before {
      background: linear-gradient(
        to bottom,
        transparent 0%,
        var(--notice-code-background) 70%,
        var(--notice-code-background) 100%
      );
    }

    @media not print {
      .${u.mermaidDiagram} {
        background: var(--notice-code-background);
        border-color: var(--notice-code-border);
        --pele-bg: var(--notice-code-background);
      }
    }

    /* above the scroll shadow of a table that follows it */
    .${u.noticeIcon} {
      position: relative;
      z-index: 21;
    }

    /* the scroll area fills the notice padding and icon gutter, which leaves
       room for the row controls */
    .${u.tableScrollable} {
      margin-left: -36px;
      margin-right: -10px;
      padding-left: 36px;
      padding-right: 10px;
    }

    /* keep the click area inside the scroll area so that it does not scroll */
    .${u.tableAddColumn}:not(.first)::before {
      right: -10px;
    }

    .${u.tableShadowLeft}::before {
      left: -36px;
      border-left: 36px solid var(--notice-background);
    }

    .${u.tableShadowRight}::after {
      right: -10px;
      border-right: 10px solid var(--notice-background);
    }

    &:dir(rtl) {
      .${u.tableScrollable} {
        margin-left: -8px;
        margin-right: -38px;
        padding-left: 8px;
        padding-right: 38px;
      }

      .${u.tableShadowLeft}::before {
        left: -8px;
        border-left-width: 8px;
      }

      .${u.tableShadowRight}::after {
        right: -38px;
        border-right-width: 38px;
      }
    }

    .${u.tableFullWidth} {
      transform: none;

      .${u.tableScrollable} {
        width: auto;
      }

      table {
        width: 100%;
      }

      &.${u.tableShadowRight}::after {
        left: auto;
      }
    }

    table,
    tr,
    td,
    th {
      border-color: var(--notice-divider);
    }

    th {
      background: var(--notice-table-header);
    }

    .${u.tableStickyHeader} > .${u.tableScrollable} > table > tbody > tr:first-child > th {
      box-shadow:
        0 -1px 0 var(--notice-divider),
        0 1px 0 var(--notice-divider);
    }

    td[data-bgcolor],
    th[data-bgcolor] {
      background:
        linear-gradient(var(--cell-bg-color), var(--cell-bg-color)),
        linear-gradient(var(--notice-background), var(--notice-background));
    }
  }
`}
  ${e=>i`
  /* Based on https://github.com/benrbray/prosemirror-math/blob/master/style/math.css */

  .math-node {
    min-width: 1em;
    min-height: 1em;
    font-family: ${e.theme.fontFamilyMono};
    cursor: auto;
    white-space: pre-wrap;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .math-node.empty-math .math-render::before {
    content: "Empty math";
    color: ${e.theme.placeholder};
    font-size: 14px;
  }

  .math-node .math-render.parse-error::before {
    content: "(math error)";
    color: ${e.theme.brand.red};
    cursor: help;
  }

  .math-node.ProseMirror-selectednode {
    outline: none;
  }

  .math-node .math-src {
    display: none;
    color: ${e.theme.codeStatement};
    tab-size: 4;

    .ProseMirror-focused {
      border-radius: 2px;
      outline: none;
    }
  }

  .math-node.ProseMirror-selectednode .math-src {
    display: inline;
  }

  .math-node.ProseMirror-selectednode .math-render {
    display: none;
  }

  math-inline {
    display: inline;
    white-space: nowrap;
  }

  math-inline .math-render {
    display: inline-block;
  }

  math-inline .math-src .ProseMirror {
    display: inline;
    margin: 0px 3px;
  }

  math-block {
    display: block;
  }

  math-block .math-render {
    display: block;
  }

  math-block.ProseMirror-selectednode,
  math-block.empty-math {
    border-radius: 4px;
    border: 1px solid ${e.theme.codeBorder};
    background: ${e.theme.codeBackground};
    padding: 0.75em 1em;
    font-family: ${e.theme.fontFamilyMono};
    font-size: 90%;
  }

  math-block.empty-math {
    text-align: center;
  }

  math-block .math-src .ProseMirror {
    width: 100%;
    display: block;
    outline: none;
  }

  math-block .katex-display {
    margin: 0;
  }

  .katex-html *::selection {
    background-color: none !important;
  }

  .math-node.math-select .math-render {
    background-color: #c0c0c0ff;
  }

  math-inline.math-select .math-render {
    padding-top: 2px;
  }
`}
  ${y}
  ${e=>i`
  .token.comment,
  .token.prolog,
  .token.doctype,
  .token.cdata {
    color: ${e.theme.codeComment};
  }

  .token.punctuation {
    color: ${e.theme.codePunctuation};
  }

  .token.namespace {
    opacity: 0.7;
  }

  .token.boolean,
  .token.number {
    color: ${e.theme.codeNumber};
  }

  .token.property,
  .token.variable {
    color: ${e.theme.codeProperty};
  }

  .token.tag {
    color: ${e.theme.codeTag};
  }

  .token.char,
  .token.builtin,
  .token.string {
    color: ${e.theme.codeString};
  }

  .token.selector {
    color: ${e.theme.codeSelector};
  }

  .token.attr-name {
    color: ${e.theme.codeAttrName};
  }

  .token.attr-value,
  .token.attr-value .token.punctuation {
    color: ${e.theme.codeAttrValue};
  }

  .token.operator {
    color: ${e.theme.codeOperator};
  }

  .token.namespace {
    opacity: 0.8;
  }

  .token.entity,
  .token.url,
  .language-css .token.string,
  .style .token.string {
    color: ${e.theme.codeEntity};
  }

  .token.attr-value,
  .token.keyword,
  .token.control,
  .token.directive,
  .token.unit {
    color: ${e.theme.codeKeyword};
  }

  .token.function,
  .token.class-name-definition {
    color: ${e.theme.codeFunction};
  }

  .token.class-name {
    color: ${e.theme.codeClassName};
  }

  .token.statement,
  .token.regex,
  .token.atrule {
    color: ${e.theme.codeStatement};
  }

  .token.placeholder,
  .token.variable {
    color: ${e.theme.codePlaceholder};
  }

  .token.deleted {
    color: ${e.theme.textDiffDeleted};
    background-color: ${e.theme.textDiffDeletedBackground};
  }

  .token.inserted {
    color: ${e.theme.textDiffInserted};
    background-color: ${e.theme.textDiffInsertedBackground};
    text-decoration: none;
  }

  .token.italic {
    font-style: italic;
  }

  .token.important,
  .token.bold {
    font-weight: bold;
  }

  .token.constant {
    color: ${e.theme.codeConstant};
  }

  .token.parameter {
    color: ${e.theme.codeParameter};
  }

  .token.important {
    color: ${e.theme.codeImportant};
  }

  .token.entity {
    cursor: help;
  }
`}
  ${t=>i`
  .${u.diffNodeInsertion},
  .${u.diffInsertion}:not([class^="component-"]),
  .${u.diffInsertion} > * {
    color: ${t.theme.textDiffInserted};
    background-color: ${t.theme.textDiffInsertedBackground};
    text-decoration: none;

    &.${u.diffCurrentChange} {
      outline-color: ${e(.2,t.theme.textDiffInserted)};
      background-color: ${e(.2,t.theme.textDiffInsertedBackground)};
      animation: ${v(e(.2,t.theme.textDiffInsertedBackground))}
        150ms 1;
    }
  }

  .${u.diffNodeInsertion} {
    &[class*="component-"] {
      outline: 4px solid ${t.theme.textDiffInsertedBackground};
    }

    td,
    th {
      border-color: ${t.theme.textDiffInsertedBackground};
    }
  }

  .${u.diffNodeInsertion}[class*="component-"],
  .${u.diffNodeInsertion}.math-node,
  ul.${u.diffNodeInsertion},
  li.${u.diffNodeInsertion} {
    border-radius: ${u.blockRadius};
  }

  td.${u.diffNodeInsertion},
  th.${u.diffNodeInsertion} {
    border-color: ${t.theme.textDiffInsertedBackground};
  }

  .${u.diffNodeDeletion},
  .${u.diffDeletion}:not([class^="component-"]),
  .${u.diffDeletion} > * {
    color: ${t.theme.textDiffDeleted};
    background-color: ${t.theme.textDiffDeletedBackground};
    text-decoration: line-through;

    &.${u.diffCurrentChange} {
      outline-color: ${e(.2,t.theme.textDiffDeletedBackground)};
      background-color: ${e(.2,t.theme.textDiffDeletedBackground)};
      animation: ${v(e(.2,t.theme.textDiffDeletedBackground))}
        150ms 1;
    }
  }

  .${u.diffNodeDeletion} {
    &[class*="component-"] {
      outline: 4px solid ${t.theme.textDiffDeletedBackground};
    }

    .mention {
      background-color: ${t.theme.textDiffDeletedBackground};
    }

    td,
    th {
      border-color: ${t.theme.textDiffDeletedBackground};
    }
  }

  .${u.diffNodeDeletion}[class*="component-"],
  .${u.diffNodeDeletion}.math-node,
  ul.${u.diffNodeDeletion},
  li.${u.diffNodeDeletion} {
    border-radius: ${u.blockRadius};
  }

  td.${u.diffNodeDeletion},
  th.${u.diffNodeDeletion} {
    border-color: ${t.theme.textDiffDeletedBackground};
  }

  .${u.diffNodeModification},
  .${u.diffModification}:not([class^="component-"]),
  .${u.diffModification} > * {
    color: ${t.theme.text};
    background-color: ${n(.7,`#FFA500`)};
    text-decoration: none;

    &.${u.diffCurrentChange} {
      outline-color: ${e(.1,`#FFA500`)};
      background-color: ${n(.5,`#FFA500`)};
      animation: ${v(n(.5,`#FFA500`))} 150ms 1;
    }
  }

  .${u.diffNodeModification} {
    background-color: ${n(.7,`#FFA500`)};

    &[class*="component-"] {
      outline: 4px solid ${n(.5,`#FFA500`)};
    }

    td,
    th {
      border-color: ${n(.5,`#FFA500`)};
    }
  }

  .${u.diffNodeModification}[class*="component-"],
  .${u.diffNodeModification}.math-node,
  ul.${u.diffNodeModification},
  li.${u.diffNodeModification} {
    border-radius: ${u.blockRadius};
  }

  td.${u.diffNodeModification},
  th.${u.diffNodeModification} {
    border-color: ${n(.5,`#FFA500`)};
  }
`}
  ${e=>i`
  & ::highlight(search-results) {
    background-color: rgba(255, 213, 0, 0.25);
  }

  & ::highlight(search-results-current) {
    background-color: rgba(255, 213, 0, 0.75);
    color: ${e.theme.textHighlightForeground};
  }

  .find-result:not(:has(.mention)),
  .find-result .mention {
    background: rgba(255, 213, 0, 0.25);
  }

  .find-result.current-result:not(:has(.mention)),
  .find-result.current-result .mention {
    background: rgba(255, 213, 0, 0.75);
    animation: ${v(`rgba(255, 213, 0, 0.75)`)} 150ms 1;
    color: ${e.theme.textHighlightForeground};
  }
`}
  ${e=>i`
  .attachment {
    display: block;
    color: ${e.theme.text} !important;
    box-shadow: 0 0 0 1px ${e.theme.divider};
    white-space: nowrap;
    border-radius: 8px;
    padding: 6px 8px;
  }
  .image:not(.image-icon) > img {
    width: auto;
    height: auto;
  }
`}
  ${()=>i`
  /* Southeast Asian scripts */
  &:lang(th),  /* Thai */
    &:lang(lo),  /* Lao */
    &:lang(km),  /* Khmer */
    &:lang(my) {
    /* Burmese */
    p {
      line-height: 1.7;
    }

    .ProseMirror > p {
      margin-top: 0.8em;
      margin-bottom: 0.8em;
    }
  }

  /* South Asian scripts */
  &:lang(hi),  /* Hindi */
    &:lang(mr),  /* Marathi */
    &:lang(ne),  /* Nepali */
    &:lang(bn),  /* Bengali */
    &:lang(gu),  /* Gujarati */
    &:lang(pa),  /* Punjabi */
    &:lang(te),  /* Telugu */
    &:lang(ta),  /* Tamil */
    &:lang(ml),  /* Malayalam */
    &:lang(si) {
    /* Sinhala */
    p {
      line-height: 1.7;
    }

    .ProseMirror > p {
      margin-top: 0.8em;
      margin-bottom: 0.8em;
    }
  }

  /* Tibetan and related scripts */
  &:lang(bo) {
    p {
      line-height: 1.8;
    }

    .ProseMirror > p {
      margin-top: 0.8em;
      margin-bottom: 0.8em;
    }
  }

  /* Middle Eastern scripts */
  &:lang(ar),  /* Arabic */
    &:lang(fa),  /* Persian */
    &:lang(ur),  /* Urdu */
    &:lang(he) {
    /* Hebrew */
    p {
      line-height: 1.6;
    }
  }

  /* Ethiopic and other complex scripts */
  &:lang(am),  /* Amharic */
    &:lang(mn) {
    /* Mongolian */
    p {
      line-height: 1.7;
    }

    .ProseMirror > p {
      margin-top: 0.8em;
      margin-bottom: 0.8em;
    }
  }

  /* East Asian scripts */
  &:lang(zh),  /* Chinese */
    &:lang(ja),  /* Japanese */
    &:lang(ko) {
    /* Korean */
    p {
      line-height: 1.8;
    }

    .ProseMirror > p {
      margin-top: 0.8em;
      margin-bottom: 0.8em;
    }
  }
`}
`;export{S as t};