"use strict";(self.webpackChunkassets=self.webpackChunkassets||[]).push([["4909"],{90858:function(e,t,n){n.d(t,{Z:()=>l});var r=n(29742),i=n.n(r),a=n(38280),o=n.n(a)()(i());o.push([e.id,`.quiz_clickable {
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
`,"",{version:3,sources:["webpack://./src/components/quiz.css"],names:[],mappings:"AAAA;EACE,cAAc;EACd,kBAAkB;EAClB,sCAAsC;EACtC,cAAc;EACd,YAAY;AACd;;AAEA;EACE;IACE,yCAAyC;IACzC,gCAAgC;EAClC;AACF;;AAEA;EACE,qCAAqC;EACrC,WAAW;AACb;;AAEA;EACE,qCAAqC;EACrC,WAAW;AACb;;AAEA;EACE,uCAAuC;EACvC,WAAW;AACb;;AAEA;EACE,uCAAuC;EACvC,WAAW;AACb;;AAEA,iFAAiF;AACjF;EACE,aAAa;EACb,mEAAmE;EACnE,eAAe;EACf,cAAc;EACd,2BAA2B;AAC7B;;AAEA;EACE,iBAAiB;AACnB;;AAEA;EACE,mBAAmB;EACnB,iBAAiB;EACjB,kBAAkB;AACpB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,+BAA+B;EAC/B,YAAY;AACd;;AAEA,+EAA+E;AAC/E;EACE,WAAW;AACb;;AAEA;EACE,6BAA6B;EAC7B,8BAA8B;EAC9B,iBAAiB;EACjB,yBAAyB;AAC3B;;AAEA;EACE,8BAA8B;EAC9B,8BAA8B;EAC9B,gBAAgB;EAChB,yBAAyB;AAC3B;;AAEA,wDAAwD;AACxD;EACE,gBAAgB;EAChB,iBAAiB;EACjB,mBAAmB;AACrB;;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA,4EAA4E;AAC5E;EACE,oBAAoB;EACpB,mBAAmB;EACnB,kBAAkB;EAClB,gBAAgB;EAChB,mBAAmB;AACrB;;AAEA;EACE,kBAAkB;EAClB,cAAc;EACd,cAAc;EACd,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,UAAU;EACV,gBAAgB;EAChB,iBAAiB;EACjB,WAAW;AACb;;AAEA;EACE,cAAc;AAChB;;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,WAAW;EACX,sBAAsB;EACtB,aAAa;EACb,cAAc;AAChB;;AAEA;EACE,mBAAmB;EACnB,WAAW;EACX,sBAAsB;EACtB,aAAa;EACb,kBAAkB;EAClB,cAAc;AAChB;;AAEA;EACE,aAAa;AACf;;AAEA;EACE,WAAW;EACX,UAAU;EACV,sBAAsB;EACtB,0BAA0B;AAC5B",sourcesContent:[".quiz_clickable {\n  display: block;\n  border-radius: 1em;\n  background-color: var(--quiz-plain-bg);\n  margin: 0.25em;\n  height: 100%;\n}\n\n@media (hover: hover) and (pointer: fine) {\n  .quiz_clickable:hover {\n    background-color: var(--quiz-selected-bg);\n    color: var(--text-main-opposite);\n  }\n}\n\n.quiz_correct {\n  background-color: var(--quiz-correct);\n  color: #000;\n}\n\n.quiz_correct:hover {\n  background-color: var(--quiz-correct);\n  color: #000;\n}\n\n.quiz_incorrect {\n  background-color: var(--quiz-incorrect);\n  color: #000;\n}\n\n.quiz_incorrect:hover {\n  background-color: var(--quiz-incorrect);\n  color: #000;\n}\n\n/* One grid for every question, so that the columns line up down the whole list */\n.quiz_results {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto auto auto minmax(0, 1fr);\n  row-gap: 0.15em;\n  margin: 0 auto;\n  font-size: min(1.25em, 3vw);\n}\n\n.quiz_results > a {\n  display: contents;\n}\n\n.quiz_results_question {\n  grid-column: 1 / -1;\n  margin-top: 0.6em;\n  text-align: center;\n}\n\n.quiz_result_cell {\n  display: flex;\n  align-items: center;\n  padding: 0.4em min(0.75em, 2vw);\n  min-width: 0;\n}\n\n/* Without this the inner div shrinks to its text and text-align does nothing */\n.quiz_result_cell > div {\n  width: 100%;\n}\n\n.quiz_result_name_left {\n  padding-left: min(1em, 2.7vw);\n  border-radius: 0.5em 0 0 0.5em;\n  text-align: right;\n  overflow-wrap: break-word;\n}\n\n.quiz_result_name_right {\n  padding-right: min(1em, 2.7vw);\n  border-radius: 0 0.5em 0.5em 0;\n  text-align: left;\n  overflow-wrap: break-word;\n}\n\n/* Nowrap keeps a number and its unit on the same line */\n.quiz_result_value_left {\n  padding-right: 0;\n  text-align: right;\n  white-space: nowrap;\n}\n\n.quiz_result_value_right {\n  padding-left: 0;\n  text-align: left;\n  white-space: nowrap;\n}\n\n/* Tight against the numbers, so the row's width goes to the names instead */\n.quiz_result_symbol {\n  padding-right: 0.4em;\n  padding-left: 0.4em;\n  text-align: center;\n  font-weight: 500;\n  white-space: nowrap;\n}\n\n.quiz_summary {\n  text-align: center;\n  font-size: 2em;\n  display: table;\n  margin: 0 auto;\n}\n\n.quiz_footer {\n  table-layout: fixed;\n  width: 40%;\n  margin-left: 30%;\n  margin-right: 30%;\n  height: 3em;\n}\n\n.quiz_barchart {\n  margin: 0 auto;\n}\n\n.quiz_bar_td {\n  height: 1.5em;\n  vertical-align: middle;\n  font-size: 1em;\n}\n\n.quiz_bar {\n  padding-left: 0.5em;\n  float: left;\n  vertical-align: middle;\n  height: 1.5em;\n  font-size: 1em;\n}\n\n.quiz_stat {\n  padding-left: 0.5em;\n  float: left;\n  vertical-align: middle;\n  height: 1.5em;\n  line-height: 1.5em;\n  font-size: 1em;\n}\n\n.non-interactive-quiz-map .maplibregl-ctrl-attrib {\n  display: none;\n}\n\n.non-interactive-quiz-map .maplibregl-ctrl-top-left .maplibregl-ctrl.maplibregl-ctrl-group:has(.maplibregl-ctrl-fullscreen) {\n  margin: 3px;\n  padding: 0;\n  transform: scale(0.75);\n  transform-origin: top left;\n}\n"],sourceRoot:""}]);let l=o},67878:function(e,t,n){var r=n(57538),i=n.n(r),a=n(52954),o=n.n(a),l=n(11784),c=n.n(l),u=n(5621),s=n.n(u),A=n(23747),m=n.n(A),d=n(48231),g=n.n(d),f=n(90858),h={};h.styleTagTransform=g(),h.setAttributes=s(),h.insert=c().bind(null,"head"),h.domAPI=o(),h.insertStyleElement=m(),i()(f.Z,h),f.Z&&f.Z.locals&&f.Z.locals},56965:function(e,t,n){n.d(t,{$3:()=>h,$_:()=>m,Et:()=>g,WW:()=>d,h4:()=>A,iu:()=>f});var r=n(98388),i=n.n(r);n(54383),n(67878);var a=n(69610),o=n(36195),l=n(28508),c=n(20758),u=n(41576),s=n(72447);function A(e){var t=e.quiz,n=(0,s.nameOfQuizKind)(t.kind);return"number"!=typeof t.name&&"infinite"!==t.kind&&(n+=" ".concat(t.name)),"archive"in t&&t.archive&&"number"==typeof t.name&&(n+=" (".concat((0,c.LH)(t.name).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),")")),i().createElement("h1",{className:(0,o.Kn)()},n)}function m(e){for(var t=(0,a.cI)(),n=t.juxtastat,r=e.history.correct_pattern.map(function(e){return e?n.correct:n.incorrect});r.length<e.length;)r.push(t.unselectedButton);return i().createElement("table",{className:"quiz_footer"},i().createElement("tbody",null,i().createElement("tr",null,r.map(function(e,t){return i().createElement("td",{key:t,style:{backgroundColor:e}})}))))}function d(e){return i().createElement("div",{className:"centered_text serif"},function(){switch(e.quizKind){case"juxtastat":return"Select the geographical region answering the question. The questions get harder as you go on.";case"retrostat":return"Select the easier question. A question is considered easier if more people got it right.";case"custom":return"Select the geographical region answering the question.";case"infinite":return"Select the geographical region answering the question. You lose when you run out of lives."+" You gain lives by getting ".concat(u.juxtaInfiniteCorrectForBonus," questions right in a row.")}}()," ",g(),h())}function g(){var e=s.QuizModel.shared.uniquePersistentId.use();return i().createElement("div",null,"Your user id is ",i().createElement("span",{className:"juxtastat-user-id"},e),". ",i().createElement(f,null))}function f(){var e=l.AuthenticationStateMachine.shared.useState(),t=l.AuthenticationStateMachine.shared.useStartSignIn();return"signedOut"===e.state?i().createElement(i().Fragment,null,i().createElement("a",{href:"","data-test":"googleSignIn",onClick:function(e){e.preventDefault(),null==t||t()}},"Sign In with Google")," to sync your quiz history across devices."):i().createElement(i().Fragment,null,"Signed in with ".concat(e.email,". "),i().createElement("a",{href:"",onClick:function(e){e.preventDefault(),l.AuthenticationStateMachine.shared.userSignOut().catch(function(e){var t,n;alert((t=e,null!=(n=Error)&&"undefined"!=typeof Symbol&&n[Symbol.hasInstance]?!!n[Symbol.hasInstance](e):e instanceof n)?e.message:"Could not sign out")})}},"Sign Out"))}function h(){return i().createElement("div",{style:{marginTop:"5px"}},i().createElement("button",{onClick:function(){s.QuizModel.shared.exportQuizPersona()}},"Export Quiz History")," ",i().createElement("button",{onClick:function(){s.QuizModel.shared.importQuizPersona()}},"Import Quiz History"))}},17622:function(e,t,n){n.d(t,{AQ:()=>q,Z_:()=>k,xO:()=>C}),n(54383),n(67878);var r=n(98388),i=n.n(r),a=n(3573),o=n(4321),l=n(35656),c=n(41801),u=n(58386),s=n(69610),A=n(63251),m=n(56033),d=n(36195),g=n(41576),f=n(72447),h=n(56965);function p(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function E(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},r=Object.keys(n);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(n).filter(function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),r.forEach(function(t){var r,i,a;r=e,i=t,a=n[t],t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a})}return e}function b(e,t){return t=null!=t?t:{},Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):(function(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n.push.apply(n,r)}return n})(Object(t)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))}),e}function v(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n,r,i=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var a=[],o=!0,l=!1;try{for(i=i.call(e);!(o=(n=i.next()).done)&&(a.push(n.value),!t||a.length!==t);o=!0);}catch(e){l=!0,r=e}finally{try{o||null==i.return||i.return()}finally{if(l)throw r}}return a}}(e,t)||y(e,t)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function y(e,t){if(e){if("string"==typeof e)return p(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(n);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return p(e,t)}}function C(e){var t=e.longname,n=e.color,a=e.attribution,s=e.style,A=e.interactive,d=void 0===A||A,g=e.padding,f=v((0,r.useState)(null),2),h=f[0],p=f[1],b=(0,c.VI)((0,r.useMemo)(function(){return[E({name:t},(0,l.$)(n,.25,!0))]},[t,n])),y=b.features,C=b.geometries,q=(0,r.useMemo)(function(){return y.filter(m.gh)},[y]);(0,c.OU)(h,C,g);var z=y.length>0&&y[0]===m.Vp;return i().createElement("div",{style:{position:"relative"}},i().createElement(u._h,{loading:z}),i().createElement(c.yq,{ref:p,label:"Map of ".concat(t),style:s,interactive:d},i().createElement(c.uy,{features:q,clickable:!1}),i().createElement(o.ot,{position:"top-left"}),!d&&i().createElement(B,null),a&&i().createElement(c.X3,{startShowingAttribution:!1})))}function B(){var e=(0,o.Sx)().current.getMap();return(0,r.useEffect)(function(){var t=[e.dragPan,e.scrollZoom,e.boxZoom,e.doubleClickZoom,e.touchZoomRotate,e.keyboard],n=function(){var n=e.getContainer(),r=document.fullscreenElement===n||n.classList.contains("maplibregl-pseudo-fullscreen");t.forEach(function(e){r?e.enable():e.disable()}),e.getCanvasContainer().classList.toggle("maplibregl-interactive",r),n.classList.toggle("non-interactive-quiz-map",!r)},r=function(){var t;null==(t=e.getContainer().querySelector(".maplibregl-ctrl-fullscreen"))||t.click()};return n(),e.on("resize",n),e.on("click",r),function(){e.off("resize",n),e.off("click",r)}},[e]),null}function q(e){switch(e.question.kind){case"retrostat":return i().createElement(_,b(E({},e),{question:e.question}));case"juxtastat":return i().createElement(S,b(E({},e),{question:e.question}));default:throw Error("Invalid question kind")}}function z(e){var t="quiz_clickable",n="quiz_clickable";if(e.waiting){var r=e.history.choices,a=e.history.correct_pattern,o=r[r.length-1],l=a[a.length-1]?" quiz_correct":" quiz_incorrect";"A"===o?t+=l:n+=l}var c=e.getQuestion(),u={display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",padding:"0.5em",containerType:"inline-size"},s={display:"flex",justifyContent:"center",width:"90%",margin:"auto"},m=(0,d.wd)()?"quiztext_mobile":"quiztext";return e.nested&&(m+="_nested"),i().createElement("div",null,e.noHeader?void 0:i().createElement(h.h4,{quiz:e.quiz}),i().createElement("div",{className:"centered_text ".concat(m)},c),i().createElement("div",{className:"gap"}),i().createElement("div",{style:s},i().createElement("div",{style:{width:"50%",padding:"0.5em"}},i().createElement("div",b(E({},(0,A.y)("Select ".concat(e.getOption("a")),function(){e.onSelect("A")})),{id:"quiz-answer-button-a",className:t,style:u}),i().createElement("span",{style:{margin:"auto"}},i().createElement("div",{className:"centered_text ".concat(m)},i().createElement("div",{style:w(e.getOption("a"))},e.getOption("a")))))),i().createElement("div",{style:{width:"50%",padding:"0.5em"}},i().createElement("div",b(E({},(0,A.y)("Select ".concat(e.getOption("b")),function(){e.onSelect("B")})),{id:"quiz-answer-button-b",className:n,style:u}),i().createElement("span",{style:{margin:"auto"}},i().createElement("div",{className:"centered_text ".concat(m)},i().createElement("div",{style:w(e.getOption("b"))},e.getOption("b"))))))),i().createElement("div",{style:s},i().createElement("div",{style:{width:"50%",padding:"0.5em"}},e.getDemo("a")),i().createElement("div",{style:{width:"50%",padding:"0.5em"}},e.getDemo("b"))),e.noFooter?void 0:i().createElement(i().Fragment,null,"infinite"===e.quiz.kind?i().createElement(g.JuxtastatLivesDisplay,{correctPattern:e.history.correct_pattern.map(function(e){return!!e})}):void 0,i().createElement(h.$_,{history:e.history,length:e.length}),i().createElement(h.WW,{quizKind:e.quiz.kind})))}function w(e){var t,n,r=(n=Math).max.apply(n,function(e){if(Array.isArray(e))return p(e)}(t=e.split(/[\s-]/).map(function(e){return e.length}))||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(t)||y(t)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}());return{fontSize:"min(1em, calc(100cqi / ".concat(.5*r,"))"),overflowWrap:"anywhere"}}function _(e){return i().createElement(z,b(E({},e),{getQuestion:function(){return"Which question was easier?"},getOption:function(e){return"Question ".concat(e.toUpperCase())},getDemo:function(t){var n=(0,f.aCorrect)(e.question[t])?"A":"B";return i().createElement("div",{style:{zoom:.5}},i().createElement(S,{question:e.question[t],history:{choices:[n],correct_pattern:[!0]},length:5,onSelect:function(){},waiting:!0,quiz:{kind:"juxtastat",name:"demo"},noHeader:!0,noFooter:!0,nested:a.isFirefox}))}}))}function S(e){var t=(0,s.cI)();return i().createElement(z,b(E({},e),{getQuestion:function(){return k(e.question.question)},getOption:function(t){return e.question["longname_".concat(t)]},getDemo:function(n){return i().createElement(C,{longname:e.question["longname_".concat(n)],color:t.hueColors.blue,attribution:"b"===n})}}))}function k(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"question",n=function(e){var t=v(e.split("!TOOLTIP "),2),n=t[0],r=t[1];if(!n.startsWith("!FULL Which "))return{comparison:"has a ".concat(n),after:"",tooltip:r};var i=n.slice(12),a=i.indexOf("?");return{comparison:i.slice(0,a),after:i.slice(a+1),tooltip:r}}(e),r=n.comparison,a=n.after,o=n.tooltip;return i().createElement("span",null,"question"===t?"Which ".concat(r,"?").concat(a):"".concat("".concat(r).concat(a).trim()," than"),void 0!==o&&i().createElement(x,{content:o,fontSize:"question"===t?"20px":"smaller"}))}function x(e){var t=v(i().useState(!1),2),n=t[0],r=t[1];return i().createElement("span",null,i().createElement("sup",null,i().createElement("div",E({style:{cursor:"pointer",fontSize:"smaller",margin:"5px",fontWeight:"bold",border:"none",display:"unset",height:"unset",padding:"0px 5px"},className:"quiz_clickable"},(0,A.y)("Get more info about this question",function(){r(!n)})),"ⓘ︎")),n?i().createElement("div",{style:{fontSize:e.fontSize}},"(",e.content,")"):void 0)}},13736:function(e,t,n){n.d(t,{BM:()=>c,bt:()=>u,oX:()=>s,p:()=>l});var r=n(65390),i=n(77053);function a(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function o(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n,r,i=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var a=[],o=!0,l=!1;try{for(i=i.call(e);!(o=(n=i.next()).done)&&(a.push(n.value),!t||a.length!==t);o=!0);}catch(e){l=!0,r=e}finally{try{o||null==i.return||i.return()}finally{if(l)throw r}}return a}}(e,t)||function(e,t){if(e){if("string"==typeof e)return a(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(n);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return a(e,t)}}(e,t)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function l(e,t,n){for(var r=0,i=0;i<e.length;i++)r+=e.charCodeAt(i),r*=31,r%=0x3b9aca07;function a(){var e=1e4*Math.sin(r++);return e-Math.floor(e)}var o=(t+n+a()*(360-2*n))%360;return"hsl(".concat(o,", ").concat(50+50*a(),"%, ").concat(20+30*a(),"%)")}function c(e,t,n){if(isNaN(t)||0===e.length)return(0,i.h)(void 0!==n,"item is NaN and no color provided"),n;for(var r=0;r<e.length&&t>e[r][0];)r++;if(0===r)return e[0][1];if(r===e.length)return e[e.length-1][1];var a=o(e[r-1],2),l=a[0],c=a[1],u=o(e[r],2),s=u[0],A=u[1],m=(t-l)/(s-l),d=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),f=parseInt(c.slice(5,7),16),h=9===c.length?parseInt(c.slice(7,9),16):255,p=parseInt(A.slice(1,3),16),E=parseInt(A.slice(3,5),16),b=parseInt(A.slice(5,7),16),v=9===A.length?parseInt(A.slice(7,9),16):255,y=Math.round(d+m*(p-d)),C=Math.round(g+m*(E-g)),B=Math.round(f+m*(b-f)),q=Math.round(h+m*(v-h)),z="#".concat(y.toString(16).padStart(2,"0")).concat(C.toString(16).padStart(2,"0")).concat(B.toString(16).padStart(2,"0"));return 255===q?z:"".concat(z).concat(q.toString(16).padStart(2,"0"))}function u(e,t,n){if("string"!=typeof e)throw Error("color is not a string");return c([[0,e],[1,n]],t)}function s(e){for(var t=e.map(function(e){return(0,r.Z)(e).lab().array()}),n=[0,0,0],i=0,a=0;a<256;a+=17)for(var o=0;o<256;o+=17)for(var l=0;l<256;l+=17)!function(e){var l=r.Z.rgb(a,o,e).lab().array(),c=t.reduce(function(e,t){var n,r;return Math.min(e,(n=t,r=l,Math.sqrt(Math.pow(n[0]-r[0],2)+Math.pow(n[1]-r[1],2)+Math.pow(n[2]-r[2],2))))},1/0);c>i&&(i=c,n=[a,o,e])}(l);return"#".concat(n[0].toString(16).padStart(2,"0")).concat(n[1].toString(16).padStart(2,"0")).concat(n[2].toString(16).padStart(2,"0"))}}}]);
//# sourceMappingURL=4909.e6e3fe0f8c6e1a96.js.map