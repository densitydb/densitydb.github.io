(self.webpackChunkassets=self.webpackChunkassets||[]).push([["1761"],{90858:function(e,t,n){"use strict";n.d(t,{Z:()=>l});var r=n(29742),i=n.n(r),o=n(38280),a=n.n(o)()(i());a.push([e.id,`.quiz_clickable {
  display: block;
  border-radius: 1em;
  background-color: var(--quiz-plain-bg);
  margin: 0.25em;
  height: 100%;
}

@media (hover: hover) and (pointer: fine) {
  .quiz_clickable:hover {
    background-color: var(--quiz-selected-bg);
    color: var(--text-main-opposite);
  }
}

.quiz_correct {
  background-color: var(--quiz-correct);
  color: #000;
}

.quiz_correct:hover {
  background-color: var(--quiz-correct);
  color: #000;
}

.quiz_incorrect {
  background-color: var(--quiz-incorrect);
  color: #000;
}

.quiz_incorrect:hover {
  background-color: var(--quiz-incorrect);
  color: #000;
}

/* One grid for every question, so that the columns line up down the whole list */
.quiz_results {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto auto minmax(0, 1fr);
  row-gap: 0.15em;
  margin: 0 auto;
  font-size: min(1.25em, 3vw);
}

.quiz_results > a {
  display: contents;
}

.quiz_results_question {
  grid-column: 1 / -1;
  margin-top: 0.6em;
  text-align: center;
}

.quiz_result_cell {
  display: flex;
  align-items: center;
  padding: 0.4em min(0.75em, 2vw);
  min-width: 0;
}

/* Without this the inner div shrinks to its text and text-align does nothing */
.quiz_result_cell > div {
  width: 100%;
}

.quiz_result_name_left {
  padding-left: min(1em, 2.7vw);
  border-radius: 0.5em 0 0 0.5em;
  text-align: right;
  overflow-wrap: break-word;
}

.quiz_result_name_right {
  padding-right: min(1em, 2.7vw);
  border-radius: 0 0.5em 0.5em 0;
  text-align: left;
  overflow-wrap: break-word;
}

/* Nowrap keeps a number and its unit on the same line */
.quiz_result_value_left {
  padding-right: 0;
  text-align: right;
  white-space: nowrap;
}

.quiz_result_value_right {
  padding-left: 0;
  text-align: left;
  white-space: nowrap;
}

/* Tight against the numbers, so the row's width goes to the names instead */
.quiz_result_symbol {
  padding-right: 0.4em;
  padding-left: 0.4em;
  text-align: center;
  font-weight: 500;
  white-space: nowrap;
}

.quiz_summary {
  text-align: center;
  font-size: 2em;
  display: table;
  margin: 0 auto;
}

.quiz_footer {
  table-layout: fixed;
  width: 40%;
  margin-left: 30%;
  margin-right: 30%;
  height: 3em;
}

.quiz_barchart {
  margin: 0 auto;
}

.quiz_bar_td {
  height: 1.5em;
  vertical-align: middle;
  font-size: 1em;
}

.quiz_bar {
  padding-left: 0.5em;
  float: left;
  vertical-align: middle;
  height: 1.5em;
  font-size: 1em;
}

.quiz_stat {
  padding-left: 0.5em;
  float: left;
  vertical-align: middle;
  height: 1.5em;
  line-height: 1.5em;
  font-size: 1em;
}

.non-interactive-quiz-map .maplibregl-ctrl-attrib {
  display: none;
}

.non-interactive-quiz-map .maplibregl-ctrl-top-left .maplibregl-ctrl.maplibregl-ctrl-group:has(.maplibregl-ctrl-fullscreen) {
  margin: 3px;
  padding: 0;
  transform: scale(0.75);
  transform-origin: top left;
}
`,"",{version:3,sources:["webpack://./src/components/quiz.css"],names:[],mappings:"AAAA;EACE,cAAc;EACd,kBAAkB;EAClB,sCAAsC;EACtC,cAAc;EACd,YAAY;AACd;;AAEA;EACE;IACE,yCAAyC;IACzC,gCAAgC;EAClC;AACF;;AAEA;EACE,qCAAqC;EACrC,WAAW;AACb;;AAEA;EACE,qCAAqC;EACrC,WAAW;AACb;;AAEA;EACE,uCAAuC;EACvC,WAAW;AACb;;AAEA;EACE,uCAAuC;EACvC,WAAW;AACb;;AAEA,iFAAiF;AACjF;EACE,aAAa;EACb,mEAAmE;EACnE,eAAe;EACf,cAAc;EACd,2BAA2B;AAC7B;;AAEA;EACE,iBAAiB;AACnB;;AAEA;EACE,mBAAmB;EACnB,iBAAiB;EACjB,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,+BAA+B;EAC/B,YAAY;AACd;;AAEA,+EAA+E;AAC/E;EACE,WAAW;AACb;;AAEA;EACE,6BAA6B;EAC7B,8BAA8B;EAC9B,iBAAiB;EACjB,yBAAyB;AAC3B;;AAEA;EACE,8BAA8B;EAC9B,8BAA8B;EAC9B,gBAAgB;EAChB,yBAAyB;AAC3B;;AAEA,wDAAwD;AACxD;EACE,gBAAgB;EAChB,iBAAiB;EACjB,mBAAmB;AACrB;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA,4EAA4E;AAC5E;EACE,oBAAoB;EACpB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,kBAAkB;EAClB,cAAc;EACd,cAAc;EACd,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,UAAU;EACV,gBAAgB;EAChB,iBAAiB;EACjB,WAAW;AACb;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,WAAW;EACX,sBAAsB;EACtB,aAAa;EACb,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,WAAW;EACX,sBAAsB;EACtB,aAAa;EACb,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,aAAa;AACf;;AAEA;EACE,WAAW;EACX,UAAU;EACV,sBAAsB;EACtB,0BAA0B;AAC5B",sourcesContent:[".quiz_clickable {\n  display: block;\n  border-radius: 1em;\n  background-color: var(--quiz-plain-bg);\n  margin: 0.25em;\n  height: 100%;\n}\n\n@media (hover: hover) and (pointer: fine) {\n  .quiz_clickable:hover {\n    background-color: var(--quiz-selected-bg);\n    color: var(--text-main-opposite);\n  }\n}\n\n.quiz_correct {\n  background-color: var(--quiz-correct);\n  color: #000;\n}\n\n.quiz_correct:hover {\n  background-color: var(--quiz-correct);\n  color: #000;\n}\n\n.quiz_incorrect {\n  background-color: var(--quiz-incorrect);\n  color: #000;\n}\n\n.quiz_incorrect:hover {\n  background-color: var(--quiz-incorrect);\n  color: #000;\n}\n\n/* One grid for every question, so that the columns line up down the whole list */\n.quiz_results {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto auto auto minmax(0, 1fr);\n  row-gap: 0.15em;\n  margin: 0 auto;\n  font-size: min(1.25em, 3vw);\n}\n\n.quiz_results > a {\n  display: contents;\n}\n\n.quiz_results_question {\n  grid-column: 1 / -1;\n  margin-top: 0.6em;\n  text-align: center;\n}\n\n.quiz_result_cell {\n  display: flex;\n  align-items: center;\n  padding: 0.4em min(0.75em, 2vw);\n  min-width: 0;\n}\n\n/* Without this the inner div shrinks to its text and text-align does nothing */\n.quiz_result_cell > div {\n  width: 100%;\n}\n\n.quiz_result_name_left {\n  padding-left: min(1em, 2.7vw);\n  border-radius: 0.5em 0 0 0.5em;\n  text-align: right;\n  overflow-wrap: break-word;\n}\n\n.quiz_result_name_right {\n  padding-right: min(1em, 2.7vw);\n  border-radius: 0 0.5em 0.5em 0;\n  text-align: left;\n  overflow-wrap: break-word;\n}\n\n/* Nowrap keeps a number and its unit on the same line */\n.quiz_result_value_left {\n  padding-right: 0;\n  text-align: right;\n  white-space: nowrap;\n}\n\n.quiz_result_value_right {\n  padding-left: 0;\n  text-align: left;\n  white-space: nowrap;\n}\n\n/* Tight against the numbers, so the row's width goes to the names instead */\n.quiz_result_symbol {\n  padding-right: 0.4em;\n  padding-left: 0.4em;\n  text-align: center;\n  font-weight: 500;\n  white-space: nowrap;\n}\n\n.quiz_summary {\n  text-align: center;\n  font-size: 2em;\n  display: table;\n  margin: 0 auto;\n}\n\n.quiz_footer {\n  table-layout: fixed;\n  width: 40%;\n  margin-left: 30%;\n  margin-right: 30%;\n  height: 3em;\n}\n\n.quiz_barchart {\n  margin: 0 auto;\n}\n\n.quiz_bar_td {\n  height: 1.5em;\n  vertical-align: middle;\n  font-size: 1em;\n}\n\n.quiz_bar {\n  padding-left: 0.5em;\n  float: left;\n  vertical-align: middle;\n  height: 1.5em;\n  font-size: 1em;\n}\n\n.quiz_stat {\n  padding-left: 0.5em;\n  float: left;\n  vertical-align: middle;\n  height: 1.5em;\n  line-height: 1.5em;\n  font-size: 1em;\n}\n\n.non-interactive-quiz-map .maplibregl-ctrl-attrib {\n  display: none;\n}\n\n.non-interactive-quiz-map .maplibregl-ctrl-top-left .maplibregl-ctrl.maplibregl-ctrl-group:has(.maplibregl-ctrl-fullscreen) {\n  margin: 3px;\n  padding: 0;\n  transform: scale(0.75);\n  transform-origin: top left;\n}\n"],sourceRoot:""}]);let l=a},67878:function(e,t,n){"use strict";var r=n(57538),i=n.n(r),o=n(52954),a=n.n(o),l=n(11784),c=n.n(l),u=n(5621),A=n.n(u),s=n(23747),f=n.n(s),m=n(48231),d=n.n(m),g=n(90858),p={};p.styleTagTransform=d(),p.setAttributes=A(),p.insert=c().bind(null,"head"),p.domAPI=a(),p.insertStyleElement=f(),i()(g.Z,p),g.Z&&g.Z.locals&&g.Z.locals},53574:function(e){var t={}.toString;e.exports=Array.isArray||function(e){return"[object Array]"==t.call(e)}},91165:function(e,t,n){"use strict";var r=("undefined"!=typeof JSON?JSON:n(7260)).stringify,i=n(53574),o=n(31701),a=n(33724),l=n(10155),c=l("Array.prototype.join"),u=l("Array.prototype.indexOf"),A=l("Array.prototype.splice"),s=l("Array.prototype.sort"),f=function(e,t){for(var n="",r=0;r<e;r+=1)n+=t;return n},m=function(e,t,n){return n};e.exports=function(e){var t=arguments.length>1?arguments[1]:void 0,n=t&&t.space||"";"number"==typeof n&&(n=f(n," "));var l=!!t&&"boolean"==typeof t.cycles&&t.cycles,d=t&&t.replacer?a(t.replacer):m;if(t&&void 0!==t.collapseEmpty&&"boolean"!=typeof t.collapseEmpty)throw TypeError("`collapseEmpty` must be a boolean, if provided");var g=!!t&&t.collapseEmpty,p="function"==typeof t?t:t&&t.cmp,h=p&&function(e){var t=p.length>2&&function(t){return e[t]};return function(n,r){return p({key:n,value:e[n]},{key:r,value:e[r]},t?{__proto__:null,get:t}:void 0)}},y=[];return function e(t,a,m,p){var E=n?"\n"+f(p,n):"",b=n?": ":":";if(m&&m.toJSON&&"function"==typeof m.toJSON&&(m=m.toJSON()),void 0!==(m=d(t,a,m))){if((void 0===m?"undefined":(v=m)&&"undefined"!=typeof Symbol&&v.constructor===Symbol?"symbol":typeof v)!="object"||null===m)return r(m);var v,C=function(e,t){return g&&0===e.length?t:("[]"===t?"[":"{")+c(e,",")+E+("[]"===t?"]":"}")};if(i(m)){for(var B=[],w=0;w<m.length;w++){var z=e(m,w,m[w],p+1)||r(null);B[B.length]=E+n+z}return C(B,"[]")}if(-1!==u(y,m)){if(l)return r("__cycle__");throw TypeError("Converting circular structure to JSON")}y[y.length]=m;for(var _=s(o(m),h&&h(m)),B=[],w=0;w<_.length;w++){var a=_[w],q=e(m,a,m[a],p+1);if(q){var x=r(a)+b+q;B[B.length]=E+n+x}}return A(y,u(y,m),1),C(B,"{}")}}({"":e},"",e,0)}},7260:function(e,t,n){"use strict";t.parse=n(76545),t.stringify=n(17975)},76545:function(e){"use strict";var t,n,r,i={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:"\n",r:"\r",t:"	"};function o(e){throw{name:"SyntaxError",message:e,at:t,text:r}}function a(e){return e&&e!==n&&o("Expected '"+e+"' instead of '"+n+"'"),n=r.charAt(t),t+=1,n}function l(){var e,t="";for("-"===n&&(t="-",a("-"));n>="0"&&n<="9";)t+=n,a();if("."===n)for(t+=".";a()&&n>="0"&&n<="9";)t+=n;if("e"===n||"E"===n)for(t+=n,a(),("-"===n||"+"===n)&&(t+=n,a());n>="0"&&n<="9";)t+=n,a();return isFinite(e=Number(t))||o("Bad number"),e}function c(){var e,t,r,l="";if('"'===n)for(;a();)if('"'===n)return a(),l;else if("\\"===n)if(a(),"u"===n){for(t=0,r=0;t<4&&isFinite(e=parseInt(a(),16));t+=1)r=16*r+e;l+=String.fromCharCode(r)}else if("string"==typeof i[n])l+=i[n];else break;else l+=n;o("Bad string")}function u(){for(;n&&n<=" ";)a()}function A(){switch(u(),n){case"{":var e,t={};if("{"===n){if(a("{"),u(),"}"===n)return a("}"),t;for(;n;){if(e=c(),u(),a(":"),Object.prototype.hasOwnProperty.call(t,e)&&o('Duplicate key "'+e+'"'),t[e]=A(),u(),"}"===n)return a("}"),t;a(","),u()}}o("Bad object");return;case"[":var r=[];if("["===n){if(a("["),u(),"]"===n)return a("]"),r;for(;n;){if(r.push(A()),u(),"]"===n)return a("]"),r;a(","),u()}}o("Bad array");return;case'"':return c();case"-":return l();default:return n>="0"&&n<="9"?l():function(){switch(n){case"t":return a("t"),a("r"),a("u"),a("e"),!0;case"f":return a("f"),a("a"),a("l"),a("s"),a("e"),!1;case"n":return a("n"),a("u"),a("l"),a("l"),null;default:o("Unexpected '"+n+"'")}}()}}e.exports=function(e,i){var a;return r=e,t=0,n=" ",a=A(),u(),n&&o("Syntax error"),"function"==typeof i?function e(t,n){var r,o,a,l=t[n];if(l&&(void 0===l?"undefined":(r=l)&&"undefined"!=typeof Symbol&&l.constructor===Symbol?"symbol":typeof l)=="object")for(o in A)Object.prototype.hasOwnProperty.call(l,o)&&(void 0===(a=e(l,o))?delete l[o]:l[o]=a);return i.call(t,n,l)}({"":a},""):a}},17975:function(e){"use strict";function t(e){return e&&"undefined"!=typeof Symbol&&e.constructor===Symbol?"symbol":typeof e}var n,r,i,o=/[\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,a={"\b":"\\b","	":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"};function l(e){return o.lastIndex=0,o.test(e)?'"'+e.replace(o,function(e){var t=a[e];return"string"==typeof t?t:"\\u"+("0000"+e.charCodeAt(0).toString(16)).slice(-4)})+'"':'"'+e+'"'}e.exports=function(e,o,a){var c;if(n="",r="","number"==typeof a)for(c=0;c<a;c+=1)r+=" ";else"string"==typeof a&&(r=a);if(i=o,o&&"function"!=typeof o&&((void 0===o?"undefined":t(o))!=="object"||"number"!=typeof o.length))throw Error("JSON.stringify");return function e(o,a){var c,u,A,s,f,m=n,d=a[o];switch(d&&(void 0===d?"undefined":t(d))==="object"&&"function"==typeof d.toJSON&&(d=d.toJSON(o)),"function"==typeof i&&(d=i.call(a,o,d)),void 0===d?"undefined":t(d)){case"string":return l(d);case"number":return isFinite(d)?String(d):"null";case"boolean":case"null":return String(d);case"object":if(!d)return"null";if(n+=r,f=[],"[object Array]"===Object.prototype.toString.apply(d)){for(c=0,s=d.length;c<s;c+=1)f[c]=e(c,d)||"null";return A=0===f.length?"[]":n?"[\n"+n+f.join(",\n"+n)+"\n"+m+"]":"["+f.join(",")+"]",n=m,A}if(i&&(void 0===i?"undefined":t(i))==="object")for(c=0,s=i.length;c<s;c+=1)"string"==typeof(u=i[c])&&(A=e(u,d))&&f.push(l(u)+(n?": ":":")+A);else for(u in d)Object.prototype.hasOwnProperty.call(d,u)&&(A=e(u,d))&&f.push(l(u)+(n?": ":":")+A);return A=0===f.length?"{}":n?"{\n"+n+f.join(",\n"+n)+"\n"+m+"}":"{"+f.join(",")+"}",n=m,A}}("",{"":e})}},43409:function(e,t,n){"use strict";n.r(t),n.d(t,{ArchivePanel:()=>b});var r=n(65390),i=n(98388),o=n.n(i),a=n(6381),l=n(69610),c=n(62524);n(54383),n(67878);var u=n(36195),A=n(20758),s=n(72447);function f(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function m(e){return function(e){if(Array.isArray(e))return f(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||d(e)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(e,t){if(e){if("string"==typeof e)return f(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(n);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return f(e,t)}}var g="2.2em",p="1.8em",h=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),y=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric"}),E=new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"});function b(e){for(var t=e.highlight,n=s.QuizModel.shared.history.use(),r=(0,l.cI)(),i=(0,u.Kn)(),a=(0,A.YZ)(),f=(0,A.LM)(),g=null!=t?t:a.toString(),p=new Map,b=0;b<=a;b++){var C,B,w,z,_=(0,A.LH)(b),q=y.format(_),x=null!=(w=p.get(q))?w:[];p.set(q,x);var k=Math.floor((new Date(_.getFullYear(),_.getMonth(),1).getDay()+_.getDate()-1)/7);null!=x[k]||(x[k]=Array(7).fill(void 0)),x[k][_.getDay()]=b}var S=function(e){return(0,s.getCorrectPattern)(n,e).length<5},j=Array.from({length:a+1},function(e,t){return t}).filter(S).length+Array.from({length:f+1},function(e,t){return"W".concat(t)}).filter(S).length;return o().createElement(c.P,null,o().createElement("h1",{className:i},"Archive"),o().createElement("div",{className:"centered_text serif"},j," ","quizzes left to play. Past quizzes don't count towards your streak."),o().createElement("div",{className:"gap_small"}),o().createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:"1.5em",justifyContent:"center"}},Array.from(p,function(e){var t,i,a=(i=2,function(e){if(Array.isArray(e))return e}(t=e)||function(e,t){var n,r,i=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var o=[],a=!0,l=!1;try{for(i=i.call(e);!(a=(n=i.next()).done)&&(o.push(n.value),o.length!==t);a=!0);}catch(e){l=!0,r=e}finally{try{a||null==i.return||i.return()}finally{if(l)throw r}}return o}}(e,2)||d(e,2)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()),l=a[0],c=a[1];return o().createElement("div",{key:l,className:"serif",style:{width:"min(100%, 22em)"}},o().createElement("div",{className:"quiz_summary",role:"heading","aria-level":2},l),o().createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:"0.4em",textAlign:"center",color:r.textMain}},["S","M","T","W","T","F","S"].map(function(e,t){return o().createElement("div",{key:t,"aria-hidden":!0},e)}),c.flatMap(function(e,t){var r=e[6],i=void 0===r?-1:(0,A.jh)(r);return m(e.map(function(e,r){return void 0===e?o().createElement("div",{key:"".concat(t,"-").concat(r)}):o().createElement(v,{key:e,historyKey:e,pattern:(0,s.getCorrectPattern)(n,e),label:(0,A.LH)(e).getDate().toString(),name:E.format((0,A.LH)(e)),wide:!1,highlighted:g===e.toString(),descriptor:{kind:"quiz",mode:void 0,date:e}})})).concat(m(void 0!==r&&i>=0&&i<=f?[o().createElement(v,{key:"W".concat(i),historyKey:"W".concat(i),pattern:(0,s.getCorrectPattern)(n,"W".concat(i)),label:"Retrostat ".concat(h.formatRange((0,A.LH)(r-6),(0,A.LH)(r))),name:"Retrostat ".concat(E.formatRange((0,A.LH)(r-6),(0,A.LH)(r))),wide:!0,highlighted:g==="W".concat(i),descriptor:{kind:"quiz",mode:"retro",date:i}})]:[]))})))})))}function v(e){var t=e.historyKey,n=e.pattern,c=e.label,u=e.name,A=e.wide,s=e.highlighted,f=e.descriptor,m=(0,l.cI)(),d=m.juxtastat,h=(0,i.useContext)(a.C.Context),y=(0,i.useRef)(null);(0,i.useEffect)(function(){if(s){var e,t=function(){var e;null==(e=y.current)||e.scrollIntoView({block:"center",behavior:"instant"})};t(),null==(e=y.current)||e.focus({preventScroll:!0}),document.fonts.ready.then(t)}},[s]);var E=n.filter(function(e){return e}).length,b=n.length>=5,v=0===n.length?m.hueColors.blue:b?E>=3?d.correct:d.incorrect:m.hueColors.yellow,C=(0,r.Z)(v).contrast((0,r.Z)(m.textOnHue))>=4?m.textOnHue:"#000000",B=0===n.length?"not played":b?"scored ".concat(E," of ").concat(5):"".concat(n.length," of ").concat(5," answered");return o().createElement("a",function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},r=Object.keys(n);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(n).filter(function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),r.forEach(function(t){var r,i,o;r=e,i=t,o=n[t],t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o})}return e}({ref:y,"data-archive-quiz":t,"aria-label":"".concat(u,", ").concat(B),"aria-current":s?"true":void 0,title:b?"".concat(E,"/").concat(5):void 0,style:{gridColumn:A?"1 / -1":void 0,height:A?p:g,lineHeight:A?p:g,fontSize:A?"0.8em":void 0,marginBottom:A?"0.4em":void 0,borderRadius:"0.6em",outline:s?"0.3em solid ".concat(m.textMain):void 0,outlineOffset:"-0.3em",textDecoration:"none",color:C,backgroundColor:v}},h.link(f,{scroll:{kind:"position",top:0}})),c)}}}]);
//# sourceMappingURL=1761.8aa2e7572ddcd4a9.js.map