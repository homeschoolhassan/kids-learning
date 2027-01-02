/* Draws a picture from a short text, for the picture walks in School and the stories in the Library.
     Scene.draw('meadow; leaf 320,220 240; eggs 300,190 60 = tiny eggs; 🦋 500,90 80 = butterfly ~float; > 200,100 260,100')
   The first part is the place: meadow, field (a meadow with no sun), sky, pond, room, class, night, plain. Then come the things in it, back to front:
     name x,y size = label ~move     name is one of THINGS below, or any emoji. x,y is its middle, on a page of 640 by 360.
                                     move is float, wiggle, pop or grow. All are optional.
     girl|boy|owen|maya|tess|leo|zara|teacher|mama|baba|nana x,y size mood arm      a person. mood: happy sad worried calm cross oops. arm: down up point out heart book
     > x,y x,y                       an arrow
     o x,y size                      a round window, for something seen close up
     "Words x,y size                 words on the picture. "say x,y 60 = Words" is a speech bubble with its tail 60 to the right   */
window.Scene = (() => {
  const INK = '#16243f', esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const hills = (a, b) => `<path d="M0 250Q160 200 330 245T640 225V360H0z" fill="${a}"/><path d="M0 290Q200 255 400 290T640 280V360H0z" fill="${b}"/>`;
  const PLACE = {
    plain: '<rect width="640" height="360" fill="#fff8e8"/>',
    meadow: '<rect width="640" height="360" fill="#cfeafb"/><circle cx="575" cy="58" r="32" fill="#ffd75e"/>' + hills('#a9d98b', '#86c56b'),
    sky: '<rect width="640" height="360" fill="#bfe3fa"/><g fill="#fff"><ellipse cx="120" cy="80" rx="60" ry="20"/><ellipse cx="150" cy="64" rx="36" ry="22"/><ellipse cx="500" cy="120" rx="66" ry="20"/><ellipse cx="470" cy="104" rx="34" ry="20"/></g>',
    pond: '<rect width="640" height="360" fill="#cfeafb"/><path d="M0 130Q200 100 400 128T640 118V360H0z" fill="#a9d98b"/><path d="M0 190Q320 150 640 190V360H0z" fill="#6bb7dc"/><g stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"><path d="M80 235h60M470 225h70M260 330h80"/></g>',
    field: '<rect width="640" height="360" fill="#cfeafb"/>' + hills('#a9d98b', '#86c56b'),
    room: '<rect width="640" height="360" fill="#fde9cf"/><rect y="280" width="640" height="80" fill="#d9a878"/><rect x="450" y="50" width="130" height="110" rx="6" fill="#bfe3fa" stroke="#fff" stroke-width="10"/><path d="M515 50v110M450 105h130" stroke="#fff" stroke-width="6"/>',
    class: '<rect width="640" height="360" fill="#e6f0fa"/><rect y="285" width="640" height="75" fill="#c99e6f"/><rect x="190" y="30" width="260" height="118" rx="6" fill="#2f6b57" stroke="#b98652" stroke-width="9"/><g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"><path d="M220 66h70M220 92h110M220 118h84"/><circle cx="395" cy="90" r="24"/></g><g><rect x="30" y="50" width="100" height="74" fill="#fff" stroke="#d6dfeb" stroke-width="3"/><path d="M42 112l26-36 18 22 12-14 20 28z" fill="#86c56b"/><circle cx="108" cy="68" r="8" fill="#ffd75e"/></g>',
    yard: '<rect width="640" height="360" fill="#cfeafb"/><circle cx="70" cy="56" r="28" fill="#ffd75e"/><path d="M0 200h640v160H0z" fill="#9bd07c"/><g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M0 172h640M0 198h640"/><path d="M30 150v66M110 150v66M190 150v66M270 150v66M350 150v66M430 150v66M510 150v66M590 150v66"/></g>',
    stage: '<rect width="640" height="360" fill="#3a2350"/><path d="M320 0L130 360h380z" fill="#fff3c4" fill-opacity=".35"/><path d="M0 285h640v75H0z" fill="#b9804f"/><path d="M0 0h110q14 150-34 290H0zM640 0H530q-14 150 34 290h76z" fill="#c23a4b"/><path d="M0 0h640v44q-40 26-80 0t-80 0-80 0-80 0-80 0-80 0-80 0-80 0z" fill="#a82c3d"/>',
    snow: '<rect width="640" height="360" fill="#dbe9f7"/>' + hills('#f2f7fc', '#ffffff') + '<g fill="#fff"><circle cx="90" cy="60" r="6"/><circle cx="210" cy="120" r="5"/><circle cx="330" cy="50" r="6"/><circle cx="460" cy="110" r="5"/><circle cx="570" cy="50" r="6"/><circle cx="600" cy="170" r="5"/></g>',
    sea: '<rect width="640" height="360" fill="#bfe3fa"/><circle cx="565" cy="60" r="30" fill="#ffd75e"/><path d="M0 170q40-16 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0V360H0z" fill="#3f97cf"/>',
    under: '<rect width="640" height="360" fill="#3f97cf"/><path d="M0 310q160-26 320 0t320-6v56H0z" fill="#e6cf95"/><g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"><circle cx="90" cy="80" r="9"/><circle cx="110" cy="130" r="6"/><circle cx="560" cy="70" r="8"/><circle cx="540" cy="130" r="5"/></g>',
    night: '<rect width="640" height="360" fill="#22305f"/><g fill="#ffe9a8"><circle cx="80" cy="60" r="3"/><circle cx="200" cy="110" r="3"/><circle cx="330" cy="50" r="3"/><circle cx="430" cy="130" r="3"/><circle cx="590" cy="150" r="3"/></g>' + hills('#33467f', '#2a3a6c'),
  };
  /* Each thing is drawn in a box of 100 by 100. */
  const line = 'stroke="' + INK + '" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"';
  const THINGS = {
    leaf: '<path d="M4 60C18 18 66 10 97 34 84 78 38 92 4 60z" fill="#6cb84f" stroke="#3b7d2b" stroke-width="2"/><path d="M4 60Q50 44 97 34M34 52l6-22M34 52l14 20M58 45l6-20M58 45l14 18" fill="none" stroke="#3b7d2b" stroke-width="1.500"/>',
    bitten: '<path d="M4 60C18 18 40 14 54 16a11 11 0 0 0 20 5 10 10 0 0 0 16 12L97 34C90 54 80 62 74 66a12 12 0 0 0-22 9C36 80 16 74 4 60z" fill="#6cb84f" stroke="#3b7d2b" stroke-width="2"/><path d="M4 60Q50 44 97 34M34 52l6-22M34 52l12 18" fill="none" stroke="#3b7d2b" stroke-width="1.500"/><circle cx="40" cy="36" r="6" fill="#fff" fill-opacity=".8"/>',
    egg: '<ellipse cx="50" cy="52" rx="30" ry="40" fill="#fffbe6" stroke="#b9a86a" stroke-width="2.500"/><g fill="none" stroke="#d9cb94" stroke-width="2"><path d="M50 12v80M35 18q-14 34 0 68M65 18q14 34 0 68"/></g>',
    chrysalis: '<path d="M0 8Q50 0 100 9" fill="none" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><path d="M50 7v10" stroke="#333" stroke-width="3"/><path d="M50 16c20 2 27 18 25 34C73 72 60 88 50 97 40 88 27 72 25 50 23 34 30 18 50 16z" fill="#7cc79a" stroke="#2c7a55" stroke-width="2.500"/><path d="M27 36q23 9 46 0" fill="none" stroke="#e5b93c" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M36 50q4 24 13 36M64 50q-4 24-13 36" fill="none" stroke="#2c7a55" stroke-opacity=".5" stroke-width="2"/>',
    clear: '<path d="M0 8Q50 0 100 9" fill="none" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><path d="M50 7v10" stroke="#333" stroke-width="3"/><path d="M50 16c20 2 27 18 25 34C73 72 60 88 50 97 40 88 27 72 25 50 23 34 30 18 50 16z" fill="#e9f4f3" stroke="#6d8c8a" stroke-width="2.500"/><path d="M48 30C30 34 30 60 48 86zM52 30c18 4 18 30 0 56z" fill="#e8842b" stroke="#222" stroke-width="3"/><path d="M50 26v62" stroke="#222" stroke-width="5" stroke-linecap="round"/>',
    pen: '<g transform="rotate(-35 50 50)"><rect x="8" y="42" width="66" height="16" rx="6" fill="#8a46b4" ' + line + '/><path d="M74 43l18 7-18 7z" fill="#fff" ' + line + '/><rect x="18" y="42" width="8" height="16" fill="#5f2b82"/></g>',
    table: '<path d="M2 30h96v12H2zM10 42h8v56h-8zM82 42h8v56h-8z" fill="#c98d55" ' + line + '/>',
    shelf: '<path d="M4 8h92v72H4z" fill="#c98d55" ' + line + '/><path d="M10 14h80v26H10zM10 46h80v28H10z" fill="#8a5a31"/><g ' + line + '><path d="M14 18h9v22h-9z" fill="#e0662b"/><path d="M24 22h8v18h-8z" fill="#1e63d6"/><path d="M34 17h10v23H34z" fill="#2a8f4c"/><path d="M60 20h9v20h-9z" fill="#ffc43d"/><path d="M16 50h10v24H16z" fill="#8a46b4"/><path d="M28 54h9v20h-9z" fill="#ffc43d"/><path d="M58 50h9v24h-9z" fill="#c23a6b"/><path d="M69 53h9v21h-9z" fill="#1e63d6"/></g><path d="M8 80v14M92 80v14" ' + line + '/>',
    dragon: '<rect x="2" y="14" width="96" height="72" rx="4" fill="#fff" ' + line + '/><path d="M14 64q10-22 26-14 8-20 20-10l10-4-4 10q0 12-14 16-20 8-26-4-6 12-12 6z" fill="#7cc79a" stroke="#2c7a55" stroke-width="2"/><circle cx="60" cy="44" r="2.500"/><path d="M36 48l4-10 5 8 5-9 4 8" fill="none" stroke="#2c7a55" stroke-width="2"/>',
    dragonfire: '', magnifier: '<circle cx="42" cy="42" r="30" fill="#dff1fb" fill-opacity=".6" stroke="' + INK + '" stroke-width="6"/><path d="M64 64l28 28" stroke="#c98d55" stroke-width="11" stroke-linecap="round"/>',
    gate: '<g fill="none" stroke="#4b5568" stroke-width="5" stroke-linecap="round"><path d="M6 98V8M94 98V8M50 92V10M20 92V16M35 92V12M65 92V12M80 92V16M6 24h88M6 80h88"/></g><rect x="40" y="46" width="20" height="17" rx="3" fill="#ffc43d" ' + line + '/><path d="M44 46v-6a6 6 0 0 1 12 0v6" fill="none" ' + line + '/>',
    swing: '<path d="M14 98L30 6h40l16 92M30 6l-6 92M70 6l6 92" fill="none" stroke="#c0562f" stroke-width="5" stroke-linecap="round"/><path d="M40 8v58M60 8v58" stroke="#6b7280" stroke-width="2.500"/><rect x="34" y="64" width="32" height="7" rx="3" fill="#1e63d6" ' + line + '/>',
    vase: '<path d="M36 8h28c0 12-8 14-4 24 6 12 20 20 20 38 0 14-10 24-30 24S20 84 20 70c0-18 14-26 20-38 4-10-4-12-4-24z" fill="#5d95e6" ' + line + '/><path d="M22 64q28 14 56 0" fill="none" stroke="#fff" stroke-width="4"/>',
    bridge: '<path d="M2 62Q50 22 98 62L98 72Q50 36 2 72z" fill="#c98d55" ' + line + '/><g ' + line + '><path d="M2 62V46M18 52V36M34 45V29M50 42V26M66 45V29M82 52V36M98 62V46"/><path d="M2 46Q50 6 98 46" fill="none"/></g><path d="M0 66h12v18H0zM88 66h12v18H88z" fill="#8d99a6" ' + line + '/>',
    spawn: '<g fill="#eaf6e4" fill-opacity=".9" stroke="#7ba38c" stroke-width="2"><circle cx="28" cy="38" r="17"/><circle cx="60" cy="28" r="17"/><circle cx="82" cy="56" r="16"/><circle cx="48" cy="60" r="18"/><circle cx="22" cy="72" r="15"/><circle cx="70" cy="84" r="14"/></g><g fill="#222"><circle cx="28" cy="38" r="5"/><circle cx="60" cy="28" r="5"/><circle cx="82" cy="56" r="5"/><circle cx="48" cy="60" r="5"/><circle cx="22" cy="72" r="5"/><circle cx="70" cy="84" r="5"/></g>',
    tadpole: '<path d="M42 50q18-22 30 0t26-6q-10 26-28 16-14-8-28 4z" fill="#5b7f4a" ' + line + '/><ellipse cx="28" cy="52" rx="25" ry="19" fill="#6f9a58" ' + line + '/><circle cx="18" cy="46" r="3.500" fill="#16243f"/>',
    tadlegs: '<path d="M42 50q18-22 30 0t26-6q-10 26-28 16-14-8-28 4z" fill="#5b7f4a" ' + line + '/><path d="M40 64l12 12-10 10M20 68l2 14-9 4" fill="none" stroke="#16243f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 64l12 12-10 10M20 68l2 14-9 4" fill="none" stroke="#6f9a58" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="28" cy="52" rx="25" ry="19" fill="#6f9a58" ' + line + '/><circle cx="18" cy="46" r="3.500" fill="#16243f"/>',
    ramp: '<path d="M2 90h96V40z" fill="#ffc56b" ' + line + '/>',
    wedge: '<path d="M4 78h92V54z" fill="#c98d55" ' + line + '/>',
    screw: '<path d="M34 8h32v12H34z" fill="#b8c2cf" ' + line + '/><path d="M42 20h16v58l-8 16-8-16z" fill="#d5dce5" ' + line + '/><path d="M38 36l24-8M38 50l24-8M38 64l24-8M40 78l20-8" stroke="#c0562f" stroke-width="4" stroke-linecap="round"/>',
    seesaw: '<path d="M50 54l14 34H36z" fill="#ffc43d" ' + line + '/><path d="M2 70L98 38" stroke="#16243f" stroke-width="9" stroke-linecap="round"/><path d="M2 70L98 38" stroke="#1e63d6" stroke-width="5" stroke-linecap="round"/>',
    pulley: '<path d="M20 6h60" stroke="#7a5230" stroke-width="8" stroke-linecap="round"/><path d="M50 6v14" ' + line + '/><circle cx="50" cy="32" r="14" fill="#d5dce5" ' + line + '/><circle cx="50" cy="32" r="3" fill="#16243f"/><path d="M36 32v34M64 32v48" stroke="#c98d55" stroke-width="4"/><path d="M22 66h28v26H22z" fill="#e0662b" ' + line + '/><path d="M57 72l7 12 7-12" fill="none" stroke="#c0562f" stroke-width="4" stroke-linecap="round"/>',
    water: '<path d="M22 14h56v74q0 8-8 8H30q-8 0-8-8z" fill="#f3fafd"/><path d="M23 38h54v50q0 7-7 7H30q-7 0-7-7z" fill="#8cc9ee"/><path d="M22 14v74q0 8 8 8h40q8 0 8-8V14" fill="none" ' + line + '/><path d="M16 14h68" ' + line + '/>',
    sandy: '<path d="M22 14h56v74q0 8-8 8H30q-8 0-8-8z" fill="#f3fafd"/><path d="M23 38h54v50q0 7-7 7H30q-7 0-7-7z" fill="#a9d7f0"/><path d="M23 78q26-10 54 0v10q0 7-7 7H30q-7 0-7-7z" fill="#e0bd6e"/><path d="M22 14v74q0 8 8 8h40q8 0 8-8V14" fill="none" ' + line + '/><path d="M16 14h68" ' + line + '/>',
    oily: '<path d="M22 14h56v74q0 8-8 8H30q-8 0-8-8z" fill="#f3fafd"/><path d="M23 52h54v36q0 7-7 7H30q-7 0-7-7z" fill="#8cc9ee"/><path d="M23 34h54v18H23z" fill="#ffd257"/><path d="M22 14v74q0 8 8 8h40q8 0 8-8V14" fill="none" ' + line + '/><path d="M16 14h68" ' + line + '/>',
    cupdown: '<path d="M0 40q12-8 25 0t25 0 25 0 25 0v58H0z" fill="#8cc9ee"/><path d="M26 14h48l8 62H18z" fill="#f7fbfe" ' + line + '/><path d="M36 18q14 14 28 0l-4 12H40z" fill="#fff" stroke="#8d99a6" stroke-width="2"/><path d="M19 70h62l1 6H18z" fill="#8cc9ee"/>',
    clayboat: '<path d="M6 44h88q-6 34-30 34H36Q12 78 6 44z" fill="#c0562f" ' + line + '/>',
    ball: '<circle cx="50" cy="50" r="36" fill="#c0562f" ' + line + '/>',
    band: '<path d="M46 4q-12 40 0 78M54 4q12 40 0 78" fill="none" stroke="#2a8f4c" stroke-width="5"/><circle cx="50" cy="88" r="9" fill="#ffc43d" ' + line + '/>',
    flag: '<path d="M30 98V4" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/><path d="M32 8h56l-14 17 14 17H32z" fill="#2a8f4c" ' + line + '/>',
    airballoon: '<path d="M50 2C20 2 10 24 14 42c4 16 20 26 26 34h20c6-8 22-18 26-34C90 24 80 2 50 2z" fill="#e0662b" ' + line + '/><path d="M50 2C38 14 34 50 44 76h12C66 50 62 14 50 2z" fill="#ffc43d" ' + line + '/><path d="M41 76l2 10M59 76l-2 10" ' + line + '/><path d="M40 86h20v11H40z" fill="#c98d55" ' + line + '/><path d="M46 84q-2-6 4-9 6 3 4 9z" fill="#ffdf5e" stroke="#c0392b" stroke-width="1.500"/>',
    pyramid: '<path d="M50 10L2 92h60z" fill="#eecb7d" ' + line + '/><path d="M50 10l12 82h36z" fill="#cfa24e" ' + line + '/><path d="M38 31h16M26 51h31M14 72h46" fill="none" stroke="#a87b2c" stroke-width="1.500"/>',
    washer: '<rect x="14" y="6" width="72" height="88" rx="7" fill="#fff" ' + line + '/><path d="M14 24h72" ' + line + '/><circle cx="26" cy="15" r="4" fill="#1e63d6"/><rect x="54" y="11" width="24" height="8" rx="2" fill="#2f6b57"/><circle cx="50" cy="58" r="25" fill="#d5dce5" ' + line + '/><circle cx="50" cy="58" r="18" fill="#8cc9ee" ' + line + '/><path d="M36 62q8-9 15-1t13-3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    broken: '<g fill="#5d95e6" ' + line + '><path d="M4 92l10-26 20 12-6 16zM36 94l6-30 18 6 4 24zM68 92l4-22 20 4 4 20zM22 62l14-14 10 14z"/></g>',
    roots: '<path d="M-260-14h640v180h-640z" fill="#a9744a"/><path d="M50-12C50 14 48 40 50 88M50 0C38 24 22 34 8 66M50 4c12 22 30 28 42 60M49 34C40 52 32 60 26 84M51 36c10 16 16 26 20 46" fill="none" stroke="#f4e3c3" stroke-width="6" stroke-linecap="round"/>',
  };
  /* Base ten blocks: ten loose ones, a stick of ten, ten sticks and a hundred. */
  const cube = (x, y, w, fill, edge) => `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${fill}" stroke="${edge}" stroke-width="1.200"/>`, ten = i => i % 10, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  THINGS.ones10 = many(10, i => cube(8 + (i % 4) * 23 + (i > 7 ? 23 : 0), 14 + Math.floor(i / 4) * 25, 16, '#8fd6a0', '#1c6b33'));
  THINGS.stick = many(10, i => cube(45, i * 10, 10, '#ffc56b', '#8f5400'));
  THINGS.sticks10 = many(100, i => cube(Math.floor(i / 10) * 13.500 - 11, ten(i) * 10, 10, '#ffc56b', '#8f5400'));
  THINGS.square = many(100, i => cube(Math.floor(i / 10) * 10, ten(i) * 10, 10, '#8db8f5', '#1e4f9c'));
  THINGS.dragonfire = THINGS.dragon + '<path d="M70 42q10-10 22-6-6 4-2 8-8 0-6 7-8-4-14-3z" fill="#8a46b4"/>';

  /* A child, in a box of 100 wide by 190 high, standing on the bottom edge. */
  const MOOD = {
    happy: ['M36 47q4-5 8 0M56 47q4-5 8 0', 'M40 58q10 10 20 0', ''],
    calm: ['', 'M43 60q7 4 14 0', 'M36 39h8M56 39h8'],
    sad: ['', 'M41 63q9-8 18 0', 'M35 42l9-4M65 42l-9-4'],
    worried: ['', 'M43 62q3-4 7 0t7 0', 'M35 42l9-4M65 42l-9-4'],
    cross: ['', 'M42 62h16', 'M35 38l10 5M65 38l-10 5'],
    oops: ['', 'M46 61a4 4 0 1 0 8 0 4 4 0 1 0-8 0', 'M35 38q4-3 8 0M57 38q4-3 8 0'],
  };
  /* scarf: a hijab of that colour. long: long hair. */
  const LOOK = { girl: { skin: '#a9714b', top: '#e0567f', legs: '#5a4fc4', scarf: '#ffc43d' }, mama: { skin: '#a9714b', top: '#2a8f8a', legs: '#2a8f8a', scarf: '#c9b6f2' }, nana: { skin: '#a9714b', top: '#7a5aa8', legs: '#7a5aa8', scarf: '#f3ead6', glasses: true }, baba: { skin: '#a9714b', top: '#f3ead6', legs: '#5f6b86', hair: '#1f1512', beard: true },
    maya: { skin: '#d9a37a', top: '#37a06b', legs: '#33467f', hair: '#3a2417', long: true }, tess: { skin: '#f0c7a0', top: '#6b57c9', legs: '#3b3f5c', hair: '#d9a441', long: true }, leo: { skin: '#c98f66', top: '#d1493f', legs: '#2f3b57', hair: '#2a1a12' }, zara: { skin: '#8a5a3c', top: '#f0a63a', legs: '#2f6b57', scarf: '#37a06b' }, boy: { skin: '#a9714b', top: '#1e8f8a', legs: '#33467f', hair: '#1f1512' }, owen: { skin: '#f0c7a0', top: '#f0a63a', legs: '#3c6db0', hair: '#c96f2c' }, teacher: { skin: '#e2b088', top: '#4d6fa8', legs: '#444f66', hair: '#5a4636', beard: true } };
  function person(who, mood, arm) {
    const c = LOOK[who], m = MOOD[mood] || MOOD.happy, skin = c.skin, sleeve = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c.top}" stroke-width="10.500" stroke-linecap="round" stroke-linejoin="round"/>`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="6.500" fill="${skin}" ${line}/>`;
    const A = {
      down: [sleeve('M29 90L20 126') + hand(19, 133), sleeve('M71 90L80 126') + hand(81, 133)],
      up: [sleeve('M29 90L20 126') + hand(19, 133), sleeve('M71 90L90 60') + hand(92, 52)],
      point: [sleeve('M29 90L-6 86') + hand(-14, 85) + `<path d="M-19 85h-11" stroke="${INK}" stroke-width="7.500" stroke-linecap="round"/><path d="M-18 85h-11" stroke="${skin}" stroke-width="4.500" stroke-linecap="round"/>`, sleeve('M71 90L80 126') + hand(81, 133)],
      out: [sleeve('M29 90L8 108') + hand(3, 104), sleeve('M71 90L92 108') + hand(97, 104)],
      heart: [sleeve('M29 90L20 126') + hand(19, 133), sleeve('M71 90L78 112 56 102') + hand(50, 100)],
    }, a = A[arm] || A.down;
    const girl = !!c.scarf;
    return `<path d="M38 130v48M62 130v48" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M38 130v48M62 130v48" stroke="${c.legs}" stroke-width="12" stroke-linecap="round"/><path d="M26 187h20M56 187h20" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      ${a[0]}${a[1].includes('56 102') ? '' : a[1]}<path d="${girl ? 'M32 78h36l12 74H20z' : 'M30 78h40l4 60H26z'}" fill="${c.top}" ${line}/>${a[1].includes('56 102') ? a[1] : ''}
      ${girl ? `<path d="M50 10C24 10 17 32 20 54c2 16 2 24-1 32 16 10 46 10 62 0-3-8-3-16-1-32 3-22-4-44-30-44z" fill="${c.scarf}" ${line}/><ellipse cx="50" cy="49" rx="22" ry="23" fill="${skin}" ${line}/><path d="M30 38q20-14 40 0" fill="none" stroke="#16243f" stroke-opacity=".25" stroke-width="3"/>`
        : `${c.long ? `<path d="M50 12C22 12 16 36 18 60c1 14 0 22-4 30 12 5 60 5 72 0-4-8-5-16-4-30 2-24-4-48-32-48z" fill="${c.hair}" ${line}/>` : ''}<circle cx="24" cy="51" r="5" fill="${skin}" ${line}/><circle cx="76" cy="51" r="5" fill="${skin}" ${line}/><circle cx="50" cy="47" r="27" fill="${skin}" ${line}/><path d="M23 45C20 18 40 14 52 14s30 6 25 31c-4-10-9-14-14-14-12 4-24 2-32 1-4 3-6 7-8 13z" fill="${c.hair}" ${line}/>`}
      ${c.glasses ? `<g fill="#fff" fill-opacity=".35" stroke="${INK}" stroke-width="2.500"><circle cx="40" cy="48" r="8"/><circle cx="60" cy="48" r="8"/><path d="M48 48h4"/></g>` : ''}${c.beard ? `<path d="M25 56q4 20 25 20t25-20q-8 8-15 1-10-4-20 0-7 7-15-1z" fill="${c.hair}"/>` : ''}
      ${m[0] ? '' : '<circle cx="40" cy="48" r="3.200" fill="#16243f"/><circle cx="60" cy="48" r="3.200" fill="#16243f"/>'}<path d="${m[0]}${m[1]}${m[2]}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${mood === 'worried' || mood === 'sad' || mood === 'cross' ? '' : '<g fill="#e0567f" fill-opacity=".35"><circle cx="34" cy="56" r="4.500"/><circle cx="66" cy="56" r="4.500"/></g>'}`;
  }

  /* Words in short lines, in the middle of x,y. */
  function lines(words, x, y, size, max, more = '') {
    const out = ['']; words.split(' ').forEach(w => { if ((out[out.length - 1] + ' ' + w).length > max && out[out.length - 1]) out.push(w); else out[out.length - 1] = (out[out.length - 1] + ' ' + w).trim(); });
    return { n: out.length, wide: Math.max(...out.map(l => l.length)) * size * .56, svg: out.map((l, i) => `<text x="${x}" y="${y + (i - (out.length - 1) / 2) * size * 1.2 + size * .35}" font-size="${size}" text-anchor="middle" font-weight="700" fill="${INK}" ${more}>${esc(l)}</text>`).join('') };
  }
  function label(words, x, y) {
    const t = lines(words, x, y, 21, 18), w = t.wide + 26, h = t.n * 25 + 10;
    x = Math.min(636 - w / 2, Math.max(4 + w / 2, x));
    return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${INK}" stroke-width="2.500"/>${lines(words, x, y, 21, 18).svg}`;
  }

  let count = 0;
  function draw(spec, alt = '') {
    const list = spec.split(';').map(s => s.trim()).filter(Boolean), id = 'sc' + ++count;
    let out = PLACE[list[0]], labels = '';
    if (!out) throw Error('No such place: ' + list[0]);
    list.slice(1).forEach((s, i) => {
      const move = (s.match(/ ~(\w+)$/) || [])[1], [a, words] = s.replace(/ ~\w+$/, '').split(' = '), p = a.split(' ');
      let m = a.match(/^"(.+) (\d+),(\d+) (\d+)$/);
      if (m) { labels += label(m[1], +m[2], +m[3]); return; }
      const [x, y] = (p[1] || '').split(',').map(Number), size = +p[2] || 80, name = p[0], cls = move ? ` class="sc-${move}" style="animation-delay:${i * .12}s"` : '';
      if (name === '>') { const [u, v] = p[2].split(',').map(Number), t = Math.atan2(v - y, u - x) * 180 / Math.PI; out += `<path d="M${x} ${y}L${u} ${v}" stroke="#c0562f" stroke-width="7" stroke-linecap="round"/><path d="M10 0L-10-12V12z" fill="#c0562f" transform="translate(${u} ${v}) rotate(${t})"/>`; return; }
      if (name === 'o') { out += `<circle cx="${x}" cy="${y}" r="${size / 2}" fill="#fff" stroke="${INK}" stroke-width="5"/>`; return; }
      if (name === 'say') { const t = lines(words, x, y, 22, 22), w = t.wide + 36, h = t.n * 27 + 24, dir = size; labels += `<path d="M${x + dir * .3 - 10} ${y + h / 2 - 3}L${x + dir} ${y + h / 2 + 26}L${x + dir * .3 + 14} ${y + h / 2 - 3}z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${x + dir * .3 - 9} ${y + h / 2 - 1.500}H${x + dir * .3 + 13}" stroke="#fff" stroke-width="5"/>${t.svg}`; return; }
      let g, foot = size / 2;
      if (LOOK[name]) { foot = size / 2; const k = size / 190; g = `<g transform="translate(${x - 50 * k} ${y - size / 2}) scale(${k})">${person(name, p[3], p[4])}</g>`; }
      else if (THINGS[name]) g = `<svg x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" viewBox="0 0 100 100" overflow="visible">${THINGS[name]}</svg>`;
      else if (/^[a-z]/.test(name)) throw Error('No such thing: ' + name);
      else g = `<text x="${x}" y="${y + size * .36}" font-size="${size}" text-anchor="middle">${name}</text>`;
      out += `<g${cls}>${g}</g>`;
      if (words) labels += label(words, x, y + foot + 18);
    });
    return `<svg class="scene" viewBox="0 0 640 360" role="img" aria-label="${esc(alt || 'Picture')}"><defs><clipPath id="${id}"><rect width="640" height="360" rx="22"/></clipPath></defs><g clip-path="url(#${id})">${out}${labels}</g></svg>`;
  }
  const css = document.createElement('style');
  css.textContent = `.scene{display:block;width:100%;height:auto}.scene text{font-family:Nunito,"Segoe UI",sans-serif}.scene g{transform-box:fill-box;transform-origin:50% 60%}
    @media (prefers-reduced-motion:no-preference){.sc-float{animation:sc-float 3.500s ease-in-out infinite alternate}.sc-wiggle{animation:sc-wiggle 1.600s ease-in-out infinite alternate}.sc-pop{animation:sc-pop .7s cubic-bezier(.3,1.600,.5,1) backwards}.sc-grow{animation:sc-grow 2.200s ease-out backwards}}
    @keyframes sc-float{to{translate:0 -14px}}@keyframes sc-wiggle{from{rotate:-4deg}to{rotate:4deg}}@keyframes sc-pop{from{scale:0}}@keyframes sc-grow{from{scale:.25}}`;
  document.head.append(css);
  return { draw };
})();
