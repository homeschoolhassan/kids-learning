/* One building for each subject, and for each folder of subjects. Light comes from the left; `.w` windows glow at night. */
window.VILLAGE = (() => {
const wrap = (d) => `<svg viewBox="0 0 200 200" aria-hidden="true" class="bld"><ellipse cx="108" cy="196" rx="86" ry="6" fill="#1c4a2c" opacity=".28"/>${d}</svg>`;
const tree = (x, y, r) => `<path d="M${x - 3} ${y}h6v${196 - y}h-6z" fill="#7a4a2a"/><circle cx="${x}" cy="${y - r * .6}" r="${r}" fill="#3f9a4a"/><path d="M${x} ${y - r * 1.600}a${r} ${r} 0 0 1 0 ${r * 2}a${r * 1.400} ${r * 1.400} 0 0 0 0 ${-r * 2}" fill="#2c7a3c"/>`;
const schoolhouse = middle => wrap(`
  <path d="M14 112h172v84H14z" fill="#d9513e"/><path d="M130 112h56v84h-56z" fill="#b83c2c"/>
  <path d="M8 112 22 90h156l14 22z" fill="#5b3140"/><path d="M130 90h48l14 22h-62z" fill="#472534"/>
  <path d="M66 196V84l34-32 34 32v112z" fill="#f2684f"/><path d="M100 52l34 32v112h-34z" fill="#dd5642"/>
  <path d="M58 88 100 46l42 42-7 6-35-34-35 34z" fill="#fff3dc"/>
  <path d="M98 14h4v36h-4z" fill="#5b3140"/><path d="M102 15c10-5 16 5 28 0v17c-12 5-18-5-28 0z" fill="#ffd24a"/>
  ${middle}
  <path d="M84 196v-46a16 16 0 0 1 32 0v46z" fill="#5b3140"/><path d="M88 196v-46a12 12 0 0 1 12-12v58z" fill="#7d4757"/><circle cx="96" cy="170" r="2" fill="#ffd24a"/>
  <g class="w"><path d="M24 128h15v26H24zM44 128h15v26H44zM141 128h15v26h-15zM161 128h15v26h-15z"/></g>
  <path d="M22 156h39v5H22zM139 156h39v5h-39z" fill="#fff3dc"/>`);
return {
'school': schoolhouse('<circle cx="100" cy="100" r="15" fill="#fff3dc"/><path d="M100 91v9l7 4" stroke="#5b3140" stroke-width="3" fill="none" stroke-linecap="round"/>'),
'grade-1': schoolhouse('<circle cx="100" cy="102" r="19" fill="#fff3dc"/><text x="100" y="112" font-size="28" font-family="Fredoka,Nunito,sans-serif" font-weight="600" text-anchor="middle" fill="#5b3140">1</text>'),
'grade-2': wrap(`${tree(182, 168, 15)}
  <path d="M22 118h148v78H22z" fill="#e8963a"/><path d="M126 118h44v78h-44z" fill="#c97722"/>
  <path d="M14 118 34 92h124l20 26z" fill="#2f6b3a"/><path d="M126 92h32l20 26h-52z" fill="#21502b"/>
  <path d="M68 66h56v130H68z" fill="#fff3dc"/><path d="M108 66h16v130h-16z" fill="#e6d6b2"/>
  <path d="M60 68a36 40 0 0 1 72 0z" fill="#4aa14f"/><path d="M96 28a36 40 0 0 1 36 40h-20c0-18-6-32-16-40z" fill="#33803f"/>
  <path d="M94 10h4v20h-4z" fill="#21502b"/><path d="M98 11c9-4 14 4 24 0v13c-10 4-15-4-24 0z" fill="#ffd24a"/>
  <circle cx="96" cy="94" r="18" fill="#2f6b3a"/><text x="96" y="104" font-size="27" font-family="Fredoka,Nunito,sans-serif" font-weight="600" text-anchor="middle" fill="#fff3dc">2</text>
  <g class="w"><path d="M32 132h12v24H32zM50 132h12v24H50zM132 132h12v24h-12zM150 132h12v24h-12zM76 122h12v20H76zM104 122h12v20h-12z"/></g>
  <path d="M22 164h46v5H22zM124 164h46v5h-46z" fill="#fff3dc"/>
  <path d="M80 196v-28a16 16 0 0 1 32 0v28z" fill="#21502b"/><path d="M84 196v-28a12 12 0 0 1 12-12v40z" fill="#3a7d48"/><circle cx="92" cy="178" r="2" fill="#ffd24a"/>`),
'grade-3': wrap(`${tree(20, 170, 15)}
  <path d="M30 104h140v92H30z" fill="#1f8fb0"/><path d="M128 104h42v92h-42z" fill="#146c88"/>
  <path d="M24 98h152v9H24z" fill="#fff3dc"/>
  <path d="M62 48h76v148H62z" fill="#38aecf"/><path d="M116 48h22v148h-22z" fill="#2492b3"/>
  <path d="M54 48 100 14l46 34z" fill="#f2a03d"/><path d="M100 14l46 34h-30z" fill="#cf7f20"/>
  <path d="M98 0h4v18h-4z" fill="#12485c"/><path d="M102 1c9-4 14 4 25 0v13c-11 4-16-4-25 0z" fill="#ffd24a"/>
  <circle cx="100" cy="74" r="19" fill="#fff3dc"/><text x="100" y="84" font-size="28" font-family="Fredoka,Nunito,sans-serif" font-weight="600" text-anchor="middle" fill="#12485c">3</text>
  <path d="M62 102h76v5H62z" fill="#fff3dc"/>
  <g class="w"><path d="M38 118h16v22H38zM38 152h16v22H38zM146 118h16v22h-16zM146 152h16v22h-16zM72 116h14v22H72zM93 116h14v22H93zM114 116h14v22h-14z"/></g>
  <path d="M82 196v-36a18 18 0 0 1 36 0v36z" fill="#12485c"/><path d="M86 196v-36a14 14 0 0 1 14-14v50z" fill="#1c6580"/><circle cx="96" cy="174" r="2" fill="#ffd24a"/>`),
'math': wrap(`${tree(28, 168, 17)}
  <path d="M46 138h112v58H46z" fill="#2f7fe0"/><path d="M128 138h30v58h-30z" fill="#1f63b8"/>
  <path d="M58 84h92v54H58z" fill="#ffd24a"/><path d="M124 84h26v54h-26z" fill="#e6b02a"/>
  <path d="M72 34h68v50H72z" fill="#f2684f"/><path d="M118 34h22v50h-22z" fill="#cf4b36"/>
  <path d="M66 34 106 6l40 28z" fill="#24507f"/><path d="M106 6l40 28h-28z" fill="#183a61"/>
  <g fill="#fff" font-family="Fredoka,Nunito,sans-serif" font-weight="600" text-anchor="middle"><text x="96" y="70" font-size="34">1</text><text x="78" y="123" font-size="34" fill="#16325c">2</text><text x="66" y="179" font-size="34">3</text></g>
  <g class="w"><path d="M100 96h16v20h-16zM136 152h14v20h-14z"/></g>
  <path d="M88 196v-34a12 12 0 0 1 24 0v34z" fill="#16325c"/><circle cx="106" cy="178" r="2" fill="#ffd24a"/>`),
'english': wrap(`
  <path d="M100 26 178 196H22z" fill="#12a094"/><path d="M100 26l78 170h-46z" fill="#0b7a72"/>
  <path d="M100 62 158 196H42z" fill="#fff3dc"/><path d="M100 62l58 134h-26z" fill="#ead9b8"/>
  <path d="M61 146h78l7 15H54z" fill="#12a094"/><path d="M118 146h21l7 15h-22z" fill="#0b7a72"/>
  <g class="w"><path d="M86 134a14 14 0 0 1 28 0v6H86z"/></g><path d="M99 120h2v20h-2z" fill="#0b7a72"/>
  <path d="M84 196v-20a16 16 0 0 1 32 0v20z" fill="#0b5a56"/><circle cx="110" cy="182" r="2" fill="#ffd24a"/>
  <path d="M164 92h20v104h-20z" fill="#ffc22e"/><path d="M177 92h7v104h-7z" fill="#dc9c12"/><path d="M164 92l10-24 10 24z" fill="#f6d9ac"/><path d="M170.500 77l3.500-9 3.500 9z" fill="#16325c"/>`),
'quran': wrap(`
  <path d="M154 62h20v134h-20z" fill="#fff6e2"/><path d="M165 62h9v134h-9z" fill="#dfcda6"/><path d="M149 92h30v7h-30z" fill="#2f8a4a"/><path d="M152 62c0-14 12-14 12-28 0 14 12 14 12 28z" fill="#2f8a4a"/><path d="M164 34c0 14 12 14 12 28h-10z" fill="#216b38"/>
  <path d="M22 124h122v72H22z" fill="#fff6e2"/><path d="M108 124h36v72h-36z" fill="#e6d6b2"/><path d="M18 118h130v9H18z" fill="#d8b45a"/>
  <path d="M36 118c-8-34 34-42 47-62 13 20 55 28 47 62z" fill="#37a058"/><path d="M83 56c13 20 55 28 47 62h-22c8-28-14-42-25-62z" fill="#277a42"/>
  <path d="M82 38h2v20h-2z" fill="#b98a22"/><path d="M89 38a10 10 0 1 1-8-15 8 8 0 1 0 8 15z" fill="#ffd24a"/>
  <path d="M66 196v-36c0-12 12-14 17-24 5 10 17 12 17 24v36z" fill="#216b38"/><path d="M71 196v-34c0-9 8-11 12-18v52z" fill="#2f8a4a"/>
  <g class="w"><path d="M36 178v-18c0-6 6-7 8-13 2 6 8 7 8 13v18zM114 178v-18c0-6 6-7 8-13 2 6 8 7 8 13v18zM160 118h8v14h-8z"/></g>`),
'yoruba': wrap(`
  <path d="M138 196c6-30 2-58-6-84l14-4c2 12 5 20 8 26 2-10 6-18 14-26l9 6c-14 22-14 52-8 82z" fill="#8a5630"/><path d="M158 196c4-26 2-50 10-88l9 6c-14 22-14 52-8 82z" fill="#6b3f22"/>
  <path d="M96 92c-6-20 12-34 26-30 4-18 34-22 44-6 18-4 32 14 24 30 4 18-20 26-34 18-12 10-28 8-34-2-12 4-24-2-26-10z" fill="#4aa14f"/><path d="M166 56c18-4 32 14 24 30 4 18-20 26-34 18 20-4 24-26 10-48z" fill="#33803f"/>
  <path d="M24 142h84v54H24z" fill="#d98a4a"/><path d="M82 142h26v54H82z" fill="#b86c32"/>
  <path d="M12 146c18-14 40-40 54-66 14 26 36 52 54 66-34 8-74 8-108 0z" fill="#e8b84a"/><path d="M66 80c14 26 36 52 54 66-10 3-22 4-34 5 0-26-10-50-20-71z" fill="#c4922c"/>
  <path d="M28 158l6 7 6-7 6 7 6-7M80 158l6 7 6-7 6 7 6-7" stroke="#fff3dc" stroke-width="3" fill="none"/>
  <path d="M54 196v-26a12 12 0 0 1 24 0v26z" class="w"/>
  <path d="M108 188a22 20 0 0 1 44 0z" fill="#2b3990"/><path d="M130 168a22 20 0 0 1 22 20h-14c0-9-3-16-8-20z" fill="#1c2768"/><path d="M116 183l6-6 6 6 6-6 6 6" stroke="#ffd24a" stroke-width="2.500" fill="none"/><path d="M106 187h48v5h-48z" fill="#79a83e"/><path d="M112 191h9v6h-9zM138 191h9v6h-9z" fill="#6a9634"/><circle cx="159" cy="180" r="8" fill="#8dbd4c"/><circle cx="162" cy="178" r="1.800" fill="#16243f"/>`),
'computers': wrap(`
  <path d="M96 22h8v26h-8z" fill="#3a3480"/><circle cx="100" cy="18" r="9" fill="#ffd24a"/><path d="M100 9a9 9 0 0 1 0 18 12 12 0 0 0 0-18" fill="#e6a81e"/>
  <path d="M14 96h18v46H14zM168 96h18v46h-18z" fill="#4a40b0"/>
  <rect x="28" y="46" width="144" height="150" rx="24" fill="#7a6ee8"/><path d="M128 46h20a24 24 0 0 1 24 24v102a24 24 0 0 1-24 24h-20z" fill="#5a4fc4"/>
  <rect x="42" y="66" width="116" height="60" rx="18" fill="#1b1e4a"/>
  <g class="w"><circle cx="74" cy="96" r="15"/><circle cx="126" cy="96" r="15"/></g><circle cx="78" cy="96" r="6" fill="#1b1e4a"/><circle cx="130" cy="96" r="6" fill="#1b1e4a"/>
  <path d="M70 196v-42a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v42z" fill="#1b1e4a"/><path d="M78 160h44M78 172h44M78 184h44" stroke="#7a6ee8" stroke-width="5" stroke-linecap="round"/>`),
'stories': wrap(`${tree(176, 160, 18)}
  <path d="M24 74h34v122H24z" fill="#d8437c"/><path d="M48 74h10v122H48z" fill="#ad2c5e"/><path d="M24 90h34v7H24zM24 172h34v7H24z" fill="#ffd9a0"/>
  <path d="M58 44h44v152H58z" fill="#ffc22e"/><path d="M90 44h12v152H90z" fill="#dc9c12"/><path d="M58 60h44v8H58z" fill="#b03468"/>
  <path d="M102 62h30v134h-30z" fill="#1f8fa8"/><path d="M123 62h9v134h-9z" fill="#146c80"/><path d="M102 78h30v7h-30zM102 166h30v7h-30z" fill="#fff3dc"/>
  <path d="M136 72l26-7 0 131h-26z" fill="#f2684f"/><path d="M154 67l8-2v131h-8z" fill="#cf4b36"/>
  <path d="M56 48c12-22 24-18 36-6 12-14 30-14 44-4l-2 12c-14-8-28-6-42 6-12-10-24-10-34 2z" fill="#fff"/><path d="M92 42c12-14 30-14 44-4l-2 12c-14-8-28-6-42 6z" fill="#dfe6f2"/>
  <g class="w"><path d="M72 84h16v18H72zM109 98h12v16h-12zM33 112h12v18H33z"/></g>
  <path d="M66 196v-36a14 14 0 0 1 28 0v36z" fill="#7c1f49"/><circle cx="88" cy="178" r="2" fill="#ffd24a"/>`),
};
})();
