import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{l as t,r as n}from"./vendor-styled.BwgTP6aH.js";import{n as r}from"./dist.CfawVbht.js";import{s as i}from"./styles.cFejLbLY.js";import{r as a}from"./keyboard.jKaqvvxi.js";import{t as o}from"./TextHelper.CN3JTURO.js";import{T as s}from"./vendor-react.Dqadvo43.js";var c=e(t()),l=`IntersectionObserver`in window;function u(e){if(!e)return[0,0,0,0];let[t=0,n=t,r=t,i=n]=e.split(/\s+/).map(e=>e.endsWith(`px`)?parseFloat(e):0);return[t,n,r,i]}function d(e){let t=e?.root,n=e?.rootMargin,r=Array.isArray(e?.threshold)?e?.threshold.join(`,`):e?.threshold,[i,a]=c.useState(!l);return[c.useCallback(r=>{if(!r)return;let[i,o,s,c]=u(n),d=r.getBoundingClientRect(),f=t instanceof Element?t.getBoundingClientRect():{top:0,left:0,bottom:window.innerHeight,right:window.innerWidth},p=d.bottom>=f.top-i&&d.top<=f.bottom+s&&d.right>=f.left-c&&d.left<=f.right+o;if(a(p),!l)return;let m=new IntersectionObserver(([e])=>{a(e.isIntersecting)},e);return m.observe(r),()=>m.disconnect()},[t,n,r]),i]}var f=s();function p({disabled:e,onChange:t,onInput:n,onFocus:i,onBlur:s,onKeyDown:l,onCompositionEnd:u,value:p,children:v,className:y,maxLength:b,autoFocus:x,placeholder:S,readOnly:C,dir:w,onClick:T,ref:E,...D}){let O=c.useRef(null),[k,A]=c.useState(p),[j,M]=c.useState(p.length===0),N=c.useRef(p);c.useImperativeHandle(E,()=>({focus:()=>{O.current&&(O.current.focus(),O.current.innerText||g(O.current,!0))},focusAtStart:()=>{O.current&&(O.current.focus(),g(O.current,!0))},focusAtEnd:()=>{O.current&&(O.current.focus(),g(O.current,!1))},getComputedDirection:()=>O.current?window.getComputedStyle(O.current).direction:`ltr`}));let P=e=>n=>{if(C)return;let r=n.currentTarget.textContent||``;M(r.length===0);let i=!!b&&o.codePointLength(r)>b;if(b&&n.nativeEvent instanceof KeyboardEvent&&a(n.nativeEvent)&&o.codePointLength(r)>=b)n.preventDefault();else{if(i&&b){if(m(n)){e?.(n);return}r=h(n.currentTarget,b)}r!==N.current&&(N.current=r,t?.(r)),e?.(n)}},[F,I]=d(),L=r([O,F]);c.useEffect(()=>{x&&I&&!e&&!C&&O.current?.focus()},[x,e,I,C,O]),c.useEffect(()=>{if(!O.current)return;let e=document.activeElement===O.current;M(e?!O.current.textContent:p.length===0),p!==O.current.textContent&&(e?N.current=p:A(p))},[p,O]);let R=c.useCallback(e=>{e.preventDefault();let t=e.clipboardData.getData(`text/plain`);if(b){let n=e.currentTarget.textContent||``,r=window.getSelection()?.toString()||``,i=b-(o.codePointLength(n)-o.codePointLength(r));t=o.truncate(t,i)}window.document.execCommand(`insertText`,!1,t)},[b]),z=!e&&!C;return(0,f.jsxs)(`div`,{className:y,dir:w,onClick:T,tabIndex:-1,children:[v,(0,f.jsx)(_,{ref:L,contentEditable:z,onInput:P(n),onFocus:P(i),onBlur:P(s),onKeyDown:P(l),onCompositionEnd:P(u),onPaste:R,"data-placeholder":S,"data-empty":j,suppressContentEditableWarning:!0,role:z?`textbox`:void 0,...D,children:k})]})}function m(e){let t=e.nativeEvent;return(t instanceof InputEvent||t instanceof KeyboardEvent)&&t.isComposing}function h(e,t){let n=window.getSelection(),r=n?.rangeCount?n.getRangeAt(0):void 0,i=2**53-1;if(r&&e.contains(r.startContainer)){let t=r.cloneRange();t.selectNodeContents(e),t.setEnd(r.startContainer,r.startOffset),i=t.toString().length}let a=o.truncate(e.textContent||``,t);e.textContent=a;let s=e.firstChild;if(s&&n){let e=document.createRange();e.setStart(s,Math.min(i,a.length)),e.collapse(!0),n.removeAllRanges(),n.addRange(e)}return a}function g(e,t){if(window.getSelection!==void 0&&document.createRange!==void 0){let n=document.createRange();n.selectNodeContents(e),n.collapse(t);let r=window.getSelection();r?.removeAllRanges(),r?.addRange(n)}}var _=n.span`
  background: ${i(`background`)};
  color: ${i(`text`)};
  -webkit-text-fill-color: ${i(`text`)};
  outline: none;
  resize: none;
  cursor: text;
  word-break: anywhere;

  /* Browsers can leave line breaks behind after all text is deleted. */
  &[data-empty="true"] {
    display: inline-block;
  }

  &[data-empty="true"]::before {
    display: inline-block;
    float: inline-start;
    color: ${i(`placeholder`)};
    -webkit-text-fill-color: ${i(`placeholder`)};
    content: attr(data-placeholder);
    pointer-events: none;
    height: 0;
  }
`;export{p as t};