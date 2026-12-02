// Ilustrações do livro: vetor limpo, contorno marrom, cores chapadas, sombra suave e brilho.
// A cenoura, o chocolatinho, o cupcake e os cookies foram redesenhados a partir dos desenhos da Gabi.
// Classes (definidas no CSS): .o contorno, .l linha, .s sombra, .bl brilho em linha, .chao sombra no chão.

const n = (v) => Math.round(v * 10) / 10;
const chao = (rx = 46, cy = 148) => `<ellipse class="chao" cx="80" cy="${cy}" rx="${rx}" ry="6"/>`;
const prato = (cy = 128, rx = 66) => `<ellipse class="o" cx="80" cy="${cy}" rx="${rx}" ry="13" fill="#f6f3ee"/><ellipse cx="80" cy="${cy - 2}" rx="${rx - 14}" ry="8" fill="#ebe5dc"/>`;

// contorno "fofo" (pipoca): gomos ao redor de um centro
function bolota(cx, cy, r, gomos = 7, giro = 0) {
  const pts = [];
  for (let i = 0; i < gomos; i++) {
    const a = giro + (i / gomos) * Math.PI * 2;
    const rr = r * (0.82 + ((i * 37) % 10) / 50);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < gomos; i++) {
    const [x2, y2] = pts[(i + 1) % gomos];
    d += `A${n(r * 0.48)} ${n(r * 0.48)} 0 0 1 ${n(x2)} ${n(y2)}`;
  }
  return d + 'Z';
}

// gotinha de chocolate / uva-passa
const gota = (x, y, s = 1, cor = '#4a2a1a') =>
  `<path d="M${x} ${y}q${n(3 * s)} ${n(-3.5 * s)} ${n(6.5 * s)} ${n(-0.5 * s)}q${n(2.5 * s)} ${n(4 * s)} ${n(-1 * s)} ${n(6.5 * s)}q${n(-4.5 * s)} ${n(2 * s)} ${n(-6.5 * s)} ${n(-1.5 * s)}q${n(-1.5 * s)} ${n(-2.5 * s)} ${n(1 * s)} ${n(-4.5 * s)}z" fill="${cor}"/>`;

// fatia de bolo/torta: frente com camadas, lateral sombreada e topo abaulado
let idFatia = 0;
function fatia({ camadas, topo, lado, cobertura, escorrer = false, extra = '', miolo = '' }) {
  const id = `fatia${idFatia++}`;
  const frente = 'M20 90q0-4 4-4h86q4 0 4 4v44q0 6-6 6H26q-6 0-6-6z';
  const ladoD = 'M114 90l22-16q6-3 6 3v42q0 5-4 8l-20 14q-4 3-4-3z';
  const topoD = 'M20 90q-2-6 4-8l26-16q6-4 14-4h64q10 0 12 8 2 6-4 10l-22 16q-2 2-6 2H24q-4 0-4-8z';
  const soma = camadas.reduce((a, c) => a + c.h, 0);
  let y = 140, faixas = '';
  for (const c of camadas) {
    const h = (c.h / soma) * 54;
    const y0 = y - h;
    faixas += `<path d="M10 ${n(y0)}q26 ${c.onda ?? 2} 52 0t52 0 40 0V${n(y)}H10z" fill="${c.cor}"/>`;
    y = y0;
  }
  let cob = '';
  if (cobertura) {
    cob = escorrer
      ? `<path class="o" d="M20 88h94v6c-2 0-3 3-3 8s-6 5-6 0-2-8-5-8-4 3-4 7-6 4-6 0 0-7-5-7-4 5-4 11-7 6-7 0-1-11-5-11-5 4-6 4-4-4-8-4-4 6-4 10-6 4-6 0-2-10-6-10-4 0-4 0-3 6-6 6-5-6-5-6z" fill="${cobertura}"/>`
      : `<path d="M20 86h94v8H20z" fill="${cobertura}"/>`;
  }
  return `${chao(64, 146)}
    <defs><clipPath id="${id}"><path d="${frente}"/></clipPath><clipPath id="${id}l"><path d="${ladoD}"/></clipPath></defs>
    <path d="${ladoD}" fill="${lado || camadas[camadas.length - 1].cor}"/>
    <path d="${ladoD}" class="s"/>
    <g clip-path="url(#${id})">${faixas}${miolo}</g>
    <path class="o" fill="none" d="${frente}"/><path class="o" fill="none" d="${ladoD}"/>
    <path class="o" d="${topoD}" fill="${topo}"/>
    ${cob}
    <path class="bl" d="M40 76q10-7 22-10M28 100v20"/>
    ${extra}`;
}

const D = {
  /* ── redesenhados dos desenhos da Gabi ── */
  chocolate: () => `${chao(40, 151)}
    <path class="o" d="M41 100C30 98 24 90 22 82c-1-4 4-6 6-2 3 6 7 10 13 11z" fill="#ea86b6"/>
    <path class="o" d="M119 100c11-2 17-10 19-18 1-4-4-6-6-2-3 6-7 10-13 11z" fill="#ea86b6"/>
    <path class="o" d="M57 128h12v18q0 4-4 4h-5q-6 0-6-4 0-2 3-2z" fill="#ea86b6"/><path class="o" d="M91 128h12v16q0 2 3 2 0 4-6 4h-5q-4 0-4-4z" fill="#ea86b6"/>
    <rect class="o" x="46" y="12" width="68" height="74" rx="7" fill="#7d4527"/>
    <rect x="53" y="19" width="25" height="25" rx="4" fill="#9a5a34" stroke="#5a2f19" stroke-width="2"/><rect x="82" y="19" width="25" height="25" rx="4" fill="#9a5a34" stroke="#5a2f19" stroke-width="2"/>
    <rect x="53" y="48" width="25" height="25" rx="4" fill="#9a5a34" stroke="#5a2f19" stroke-width="2"/><rect x="82" y="48" width="25" height="25" rx="4" fill="#9a5a34" stroke="#5a2f19" stroke-width="2"/>
    <path class="bl" d="M57 25h10M86 25h10M57 54h7"/>
    <rect class="o" x="38" y="78" width="84" height="58" rx="10" fill="#ea86b6"/>
    <path class="s" d="M104 80h8a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10h-8z"/>
    <path class="o" d="M36 76h88v13c-14 3-74 3-88 0z" fill="#f7f3ee"/>
    <path class="s" d="M36 84c14 3 74 3 88 0v5c-14 3-74 3-88 0z"/>
    <ellipse cx="66" cy="104" rx="5.5" ry="6.5" fill="#2b1810"/><ellipse cx="94" cy="104" rx="5.5" ry="6.5" fill="#2b1810"/>
    <circle cx="68" cy="101.5" r="2" fill="#fff"/><circle cx="96" cy="101.5" r="2" fill="#fff"/>
    <path class="l" d="M72 114q8 7 16 0"/>
    <ellipse cx="57" cy="114" rx="5" ry="3" fill="#f6a8c9"/><ellipse cx="103" cy="114" rx="5" ry="3" fill="#f6a8c9"/>`,

  cenoura: () => `${chao(38)}
    <path class="o" d="M66 50C54 40 50 26 56 18c8 5 12 16 14 28zM76 46c-4-14 0-30 10-34 4 12 2 23-2 34zM88 50c6-12 16-20 24-18-2 10-10 17-18 22zM98 58c10-8 22-8 28-2-8 6-16 8-24 8z" fill="#75b64d"/>
    <path class="l" d="M60 26l6 16M82 20l-3 20M106 36l-12 12M120 56l-16 3" stroke="#4f8a32"/>
    <path class="o" d="M98 52c12-2 22 6 20 18l-24 62c-2 4-6 3-6-1l-2-65c0-8 4-13 12-14z" fill="#ec8136"/>
    <path class="o" d="M80 50c12-2 20 8 18 20l-18 66c-2 4-6 4-7-1L62 70c-2-12 6-19 18-20z" fill="#f2903f"/>
    <path class="o" d="M58 56c12-4 22 4 22 16l-10 66c-1 5-6 5-7 0L44 78c-3-12 4-20 14-22z" fill="#f8a24c"/>
    <path class="l" d="M50 84l10 2M54 100l9 1M59 116l7 1M72 78l10-1M74 94l9-1M96 76l8 1M93 92l8 1" stroke="#c0571c"/>
    <path class="bl" d="M52 72q2-8 10-10M74 64q2-6 8-8"/>`,

  cupcake: () => `${chao(42)}
    <path class="o" d="M40 86h80l-10 54q-2 5-8 5H58q-6 0-8-5z" fill="#fbf8f3"/>
    <path class="l" d="M56 88l4 56M72 88l1 56M88 88l-1 56M104 88l-4 56" stroke="#d9cfc4" stroke-width="2"/>
    ${[[50, 100], [64, 112], [80, 98], [96, 112], [108, 98], [56, 128], [74, 132], [90, 128], [104, 126], [66, 96], [94, 96]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.2" fill="#3a2418"/>`).join('')}
    <path class="o" d="M38 88c0-14 20-20 42-20s42 6 42 20c-12 4-72 4-84 0z" fill="#a0603a"/>
    <path class="o" d="M38 80c-4-14 12-22 26-20 6-8 28-8 34 0 14-2 28 6 24 20-12 6-72 6-84 0z" fill="#ee8fbb"/>
    <path class="o" d="M50 62c-2-12 12-18 22-16 6-8 24-6 28 2 12 0 16 10 10 16-14 4-46 4-60-2z" fill="#f29cc4"/>
    <path class="o" d="M62 46c0-10 10-16 18-16 2-6 4-10 6-14 2 8 6 12 10 18 6 6 2 14-4 16-10 2-24 2-30-4z" fill="#f5a9cc"/>
    <path class="l" d="M48 76q32 7 64-1M60 58q22 5 44-2M68 42q14 3 26-1" stroke="#c6588b"/>
    <path class="bl" d="M52 70q8-6 18-6M66 52q6-4 12-4"/>
    <ellipse class="o" cx="96" cy="76" rx="5" ry="4.2" fill="#7d55b8"/>`,

  cookies: () => `${chao(52)}
    <path class="o" d="M98 34c20-2 36 14 34 34-1 20-18 34-38 32-20-2-32-18-30-38 2-18 16-27 34-28z" fill="#ddab63"/>
    <path class="s" d="M118 44c10 8 14 20 10 34-4 14-16 22-30 22 18-6 26-22 20-56z"/>
    ${[[88, 50], [108, 48], [118, 70], [98, 76], [80, 66], [112, 88]].map(([x, y], i) => gota(x, y, 1.1 + (i % 2) * 0.2)).join('')}
    <path class="o" d="M58 66c20-4 38 10 38 30s-16 34-36 32c-20-2-32-16-30-34 2-16 12-26 28-28z" fill="#e8b874"/>
    ${[[46, 86], [64, 80], [78, 96], [50, 108], [68, 114], [38, 100], [84, 112]].map(([x, y], i) => gota(x, y, 1.1 + (i % 3) * 0.15)).join('')}
    <path class="bl" d="M40 80q6-8 16-10M74 48q6-6 16-7"/>`,

  /* ── as outras receitas, no mesmo estilo ── */
  leite: () => `${chao(54)}
    <path class="o" d="M120 84h26a6 6 0 0 1 0 12h-26z" fill="#7a5038"/>
    <path d="M30 74h90v42q0 24-24 24H54q-24 0-24-24z" fill="#dfe8f0"/>
    <path class="s" d="M104 76h16v40q0 22-20 24 4-10 4-24z"/>
    <path d="M30 96h90v9H30z" fill="#9dbbd9"/>
    <path class="o" fill="none" d="M30 74h90v42q0 24-24 24H54q-24 0-24-24z"/>
    <rect class="o" x="25" y="67" width="100" height="11" rx="5.5" fill="#c9d6e2"/>
    <ellipse class="o" cx="75" cy="70" rx="44" ry="6" fill="#fffef9"/>
    <circle class="o" cx="58" cy="66" r="5.5" fill="#fff" stroke-width="2"/><circle class="o" cx="75" cy="63" r="7" fill="#fff" stroke-width="2"/><circle class="o" cx="92" cy="66" r="5" fill="#fff" stroke-width="2"/>
    <path class="l" d="M56 52q-8-10 0-18t0-18M76 48q-8-10 0-18t0-18M96 52q-8-10 0-18t0-18" stroke="#c4b8ab"/>
    <path class="bl" d="M38 84v22"/>`,

  marynelle: () => `${prato(128)}
    <path class="o" d="M22 98c0-26 28-40 58-40s58 14 58 40l-2 14c-4 14-28 20-56 20s-52-6-56-20z" fill="#c8894d"/>
    <path class="l" d="M38 72q-5 26 0 54M58 63q-3 32 0 66M102 63q3 32 0 66M122 72q5 26 0 54" stroke="#93592b"/>
    <path class="o" d="M30 84c8-16 28-24 50-24s42 8 50 24c-6 6-12 2-14-2-4 8-12 8-14 0-4 8-14 8-16 0-4 8-14 8-16 0-4 8-12 8-14 0-2 4-8 8-14 2-4 6-10 4-12 0z" fill="#fbf3e6"/>
    <ellipse class="o" cx="80" cy="68" rx="14" ry="5" fill="#6d4126"/>
    ${[[50, 74], [62, 70], [96, 70], [110, 75], [72, 76], [88, 77]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#a8683a"/>`).join('')}
    <path class="bl" d="M34 98q2-12 10-18"/>`,

  brigadeirao: () => `${prato(128)}
    <path class="o" d="M24 90c0-20 26-30 56-30s56 10 56 30v18c0 14-26 22-56 22s-56-8-56-22z" fill="#5f331d"/>
    <ellipse class="o" cx="80" cy="90" rx="56" ry="20" fill="#7a4326"/>
    <ellipse class="o" cx="80" cy="88" rx="14" ry="5" fill="#3a1d10"/>
    <path d="M40 86l5-2M50 98l5 1M60 78l4 3M66 102l5-1M96 102l4 2M104 78l5-1M114 96l5 2M122 86l3 3M86 106l5 0M48 80l2 4M72 74l5 0M112 82l-3 4M34 94l4 1M126 94l-4 1" stroke="#2d160b" stroke-width="3.4" stroke-linecap="round"/>
    <path class="bl" d="M34 104q2 10 14 14"/>`,

  prestigio: () => fatia({
    camadas: [{ h: 15, cor: '#5a301b' }, { h: 9, cor: '#fbf6ea', onda: 3 }, { h: 15, cor: '#5a301b' }],
    topo: '#46220f', lado: '#4c2715', cobertura: '#46220f', escorrer: true,
    miolo: [[30, 108], [44, 111], [60, 107], [76, 110], [92, 108], [104, 111]].map(([x, y]) => `<path d="M${x} ${y}q2-2 5 0" stroke="#e8dcc4" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join(''),
    extra: [[44, 76], [58, 71], [74, 68], [90, 70], [104, 66], [118, 70], [66, 80], [96, 78], [82, 74]].map(([x, y], i) => `<path d="M${x} ${y}q3-${2 + (i % 2)} 6 0" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linecap="round"/>`).join(''),
  }),
  fuba: () => fatia({
    camadas: [{ h: 1, cor: '#f4cf62' }],
    topo: '#dba04a', lado: '#e8ba50',
    miolo: [[30, 100], [48, 112], [70, 102], [88, 122], [40, 128], [96, 106], [60, 124], [80, 114]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="1.4" fill="#d9a63a"/>`).join(''),
    extra: [[46, 78], [70, 72], [96, 70], [116, 74], [60, 82]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2" fill="#f0c46a" opacity=".8"/>`).join('')
      + `<path class="o" d="M120 46c6-10 16-10 20-4-6 8-14 9-20 4z" fill="#78b24c"/><path class="o" d="M106 50c4-4 10-4 12 2 2 8-2 14-6 14s-8-8-6-16z" fill="#f5cf4a" stroke-width="2.2"/>`,
  }),
  mandioca: () => fatia({
    camadas: [{ h: 1, cor: '#f3d27a' }],
    topo: '#c7731f', cobertura: '#b9621a', escorrer: true,
    extra: `<path class="l" d="M34 112l3 1M56 122l3 1M80 110l3 1M96 126l3 1M44 98l3 1" stroke="#d8ad4a"/><path class="bl" d="M48 72l20-10M84 66l14-6"/>`,
  }),

  banana: () => fatia({
    camadas: [{ h: 1, cor: '#efd29a' }],
    topo: '#d9a75c',
    extra: [[46, 76], [66, 70], [86, 72], [106, 68], [124, 70]].map(([x, y]) => `<ellipse class="o" cx="${x}" cy="${y}" rx="8" ry="4.5" fill="#f7e27a" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="1.4" fill="#b99a3a"/>`).join('')
      + `<path class="l" d="M32 110l2 1M58 122l2 1M84 104l2 1M96 124l2 1" stroke="#c99a5a"/>`,
  }),

  cuca: () => fatia({
    camadas: [{ h: 1, cor: '#f1d79a' }],
    topo: '#e0ad5e',
    extra: [[30, 82], [40, 76], [52, 80], [62, 72], [74, 78], [86, 70], [98, 76], [110, 68], [122, 72], [132, 66], [48, 70], [92, 64]].map(([x, y], i) => `<circle class="o" cx="${x}" cy="${y}" r="${5 + (i % 3)}" fill="${i % 2 ? '#d99b4c' : '#e8b866'}" stroke-width="2"/>`).join('')
      + `<rect x="36" y="104" width="7" height="7" rx="2" fill="#d6413b"/><rect x="62" y="116" width="7" height="7" rx="2" fill="#5aa64a"/><rect x="86" y="102" width="7" height="7" rx="2" fill="#f0b43a"/>`,
  }),

  milho: () => `${chao(40)}
    <g transform="rotate(-28 80 80)">
      <path class="o" d="M80 18c16 0 24 30 22 62-2 26-10 44-22 44s-20-18-22-44c-2-32 6-62 22-62z" fill="#f6cd42"/>
      ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect x="${64 + c * 8}" y="${32 + r * 13}" width="7" height="11" rx="3" fill="#fbe07a" stroke="#d9a524" stroke-width="1.4"/>`).join('')).join('')}
      <path class="o" d="M58 96c-12 10-22 30-14 44 10-6 22-20 28-34zM102 96c12 10 22 30 14 44-10-6-22-20-28-34z" fill="#7cb84f"/>
      <path class="o" d="M70 104c-2 16 2 34 10 40 8-6 12-24 10-40z" fill="#6aa843"/>
    </g>
    <path class="bl" d="M66 40q2-10 8-16"/>`,

  'bolo-chocolate': () => fatia({
    camadas: [{ h: 1, cor: '#6a3820' }],
    topo: '#3f1f10', cobertura: '#3f1f10', escorrer: true,
    extra: `<path class="bl" d="M44 74l22-12M86 66l18-8"/><path class="l" d="M34 116l2 1M60 124l2 1M84 112l2 1" stroke="#4e2a17"/>`,
  }),

  rocambole: () => `${chao(56)}
    <path class="o" d="M30 62h78a26 30 0 0 1 0 60H30a14 30 0 0 1 0-60z" fill="#e7b46a"/>
    <ellipse class="o" cx="108" cy="92" rx="26" ry="30" fill="#f6dba8"/>
    <path d="M108 92m0-4a4 4 0 1 1-4 4 9 9 0 0 1 9-9 14 14 0 0 1 5 25 19 19 0 0 1-22-13 23 23 0 0 1 14-26" fill="none" stroke="#d8476e" stroke-width="5" stroke-linecap="round"/>
    ${[[40, 70], [56, 66], [72, 68], [88, 64], [48, 78], [80, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}
    <path class="bl" d="M34 80h30"/>`,

  tigela: () => `${chao(56)}
    <path d="M108 70L134 20" stroke="#4a2a1a" stroke-width="9" stroke-linecap="round"/><path d="M108 70L134 20" stroke="#c9c3ba" stroke-width="5" stroke-linecap="round"/>
    <path class="o" d="M20 74h120q-4 62-60 62T20 74z" fill="#f0e4d2"/>
    <path class="s" d="M118 76h22q-4 56-52 60 28-16 30-60z"/>
    <path d="M40 94q40 14 80 0" fill="none" stroke="#e0b98a" stroke-width="5"/>
    <ellipse class="o" cx="80" cy="74" rx="60" ry="12" fill="#6b3a20"/>
    <path d="M62 72q10-10 22-4t20 0" fill="none" stroke="#8c5332" stroke-width="4" stroke-linecap="round"/>
    <path class="bl" d="M30 86q4 18 16 28"/>`,

  manjar: () => `${prato(128)}
    <path class="o" d="M24 92c0-20 26-30 56-30s56 10 56 30v16c0 14-26 22-56 22s-56-8-56-22z" fill="#fdfaf3"/>
    <path class="s" d="M114 66c14 4 22 12 22 26v16c0 10-12 16-28 20 8-10 10-40 6-62z"/>
    <path class="o" d="M26 88c4-14 28-24 54-24s50 10 54 24c-2 6-6 6-8 2l-2 14c-1 4-6 4-6 0l-2-12c-6 4-12 4-16 2l-2 18c-1 4-6 4-6 0l-2-16c-8 1-16 0-22-2l-2 12c-1 4-6 4-6 0l-2-12c-6-1-10-3-14-6l-2 10c-1 4-6 4-6 0z" fill="#7a2a4f"/>
    <ellipse class="o" cx="80" cy="76" rx="14" ry="5" fill="#4e1530"/>
    <ellipse class="o" cx="54" cy="74" rx="7" ry="5" fill="#3e1028" stroke-width="2"/><ellipse class="o" cx="106" cy="74" rx="7" ry="5" fill="#3e1028" stroke-width="2"/>
    <path class="bl" d="M58 72q6-3 12-3"/>`,

  laranja: () => `${chao(54)}
    <circle class="o" cx="60" cy="86" r="36" fill="#f39a2e"/>
    <path class="s" d="M84 60a36 36 0 0 1-40 60 36 36 0 0 0 40-60z"/>
    <path class="o" d="M60 50q4-16 22-18-4 16-22 18z" fill="#6fb04a"/><path class="l" d="M60 50l-2-8"/>
    ${[[48, 80], [62, 96], [72, 78], [52, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="#d9761a"/>`).join('')}
    <path class="bl" d="M38 78q4-14 16-20"/>
    <path class="o" d="M90 136a30 30 0 0 1 60 0z" fill="#f7a33a"/>
    <path d="M96 136a24 24 0 0 1 48 0z" fill="#fcd27a"/>
    <path d="M120 136l-15-17M120 136V113M120 136l15-17M120 136l20-5M120 136l-20-5" stroke="#f7b84e" stroke-width="2.4"/>`,

  gelatina: () => `${chao(36)}
    <path class="o" d="M18 50h124q0 50-62 56-62-6-62-56z" fill="#e9f4f8"/>
    <path d="M24 56h112q-4 40-56 44-52-4-56-44z" fill="#fdfaf2"/>
    ${[[36, 62, '#e5524c', -8], [56, 70, '#5bb14a', 6], [76, 60, '#f3c33a', -4], [96, 70, '#8a4cc0', 10], [114, 62, '#f08a2c', -6], [48, 82, '#8a4cc0', 4], [70, 84, '#e5524c', -10], [92, 86, '#5bb14a', 8], [108, 80, '#f3c33a', 2]].map(([x, y, c, r]) => `<rect class="o" x="${x - 7}" y="${y - 7}" width="14" height="14" rx="3" fill="${c}" stroke-width="2" transform="rotate(${r} ${x} ${y})"/><rect x="${x - 4}" y="${y - 5}" width="4" height="3" rx="1" fill="#fff" opacity=".6" transform="rotate(${r} ${x} ${y})"/>`).join('')}
    <path class="o" d="M72 106h16v22H72z" fill="#e9f4f8"/>
    <ellipse class="o" cx="80" cy="134" rx="30" ry="8" fill="#e9f4f8"/>
    <path class="bl" d="M26 58q4 22 18 34"/>`,

  morango: () => `${chao(36)}
    <path class="o" d="M46 70h68l-8 66q-1 8-9 8H63q-8 0-9-8z" fill="#f7b3c8"/>
    <path class="s" d="M100 72h14l-8 64q-1 8-9 8h-4q6-8 7-72z"/>
    <path d="M47 84h66l-1 10H48z" fill="#fff" opacity=".55"/>
    <rect class="o" x="42" y="62" width="76" height="12" rx="4" fill="#fdf6f0"/>
    <path class="o" d="M80 70c-22 0-28-18-22-32 6-10 16-8 22-4 6-4 16-6 22 4 6 14 0 32-22 32z" fill="#e8413e"/>
    <path class="o" d="M80 36l-10-10 10 3 3-11 4 11 11-2-9 9z" fill="#5c9e3b"/>
    ${[[68, 46], [80, 44], [92, 46], [72, 56], [86, 56], [80, 64]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2" fill="#ffe27a"/>`).join('')}
    <path class="bl" d="M64 44q2-6 6-8"/>`,

  taca: () => `${chao(36)}
    <circle class="o" cx="62" cy="54" r="20" fill="#fdf2d6"/><circle class="o" cx="98" cy="54" r="20" fill="#fdf2d6"/><circle class="o" cx="80" cy="38" r="18" fill="#fef6e2"/>
    <path d="M42 52c10 8 18 0 22 6s12 8 18-2 14-2 18 4 10 6 18-4" fill="none" stroke="#b8621a" stroke-width="5" stroke-linecap="round"/>
    <path class="o" d="M24 66h112q-8 40-56 44-48-4-56-44z" fill="#e3f1f5"/>
    ${[[52, 80], [80, 86], [108, 80], [66, 94], [94, 94]].map(([x, y]) => `<circle class="o" cx="${x}" cy="${y}" r="8" fill="#f8e07c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="1.6" fill="#b99a3a"/>`).join('')}
    <path class="o" d="M72 110h16v20H72z" fill="#e3f1f5"/>
    <ellipse class="o" cx="80" cy="136" rx="28" ry="7" fill="#e3f1f5"/>
    <path class="bl" d="M32 72q4 20 18 30M52 46q4-6 10-8"/>`,

  salame: () => `${chao(60)}
    <path class="o" d="M22 70c4-8 12-10 20-9l52-2c10 0 14 6 14 30s-4 31-14 31l-52-1c-8 1-16-2-20-10-4-10-4-30 0-39z" fill="#5c331e"/>
    <path class="s" d="M24 104c20 6 50 6 80 2-2 10-6 13-10 13l-52-1c-8 1-14-4-18-14z"/>
    <path class="o" d="M94 59c8 0 14 13 14 30s-6 31-14 31c-7 0-12-14-12-31s5-30 12-30z" fill="#6f412a"/>
    ${[[90, 76, 8], [98, 90, -14], [92, 104, 20], [100, 112, 4]].map(([x, y, r]) => `<path d="M${x - 3} ${y - 2}l5-2 2 4-5 2z" fill="#e6c88e" transform="rotate(${r} ${x} ${y})"/>`).join('')}
    <path class="o" d="M126 100c12-2 22 8 22 20s-8 22-20 22-22-8-22-20 8-21 20-22z" fill="#6f412a"/>
    ${[[118, 112, 10], [132, 110, -20], [140, 122, 30], [126, 128, 0], [116, 126, -10], [134, 134, 16]].map(([x, y, r]) => `<path d="M${x - 3} ${y - 3}l6-1 1 5-6 1z" fill="#e6c88e" transform="rotate(${r} ${x} ${y})"/>`).join('')}
    ${[[34, 72], [48, 68], [62, 70], [76, 67], [40, 82], [70, 80], [54, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".85"/>`).join('')}
    <path class="bl" d="M30 78q20-6 46-6"/>`,
  panqueca: () => `${prato(130)}
    ${[112, 98, 84, 70].map((y, i) => `<path class="o" d="M${30 + i * 2} ${y}q0-10 ${50 - i * 2}-10t${50 - i * 2} 10v6q0 10-${50 - i * 2} 10t-${50 - i * 2}-10z" fill="${i % 2 ? '#e6ac5e' : '#dfa252'}"/><path d="M${34 + i * 2} ${y + 4}q46 8 ${92 - i * 4} 0" fill="none" stroke="#f3cf8c" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
    <path class="o" d="M40 70q16 10 40 8t40-8q0 8-6 8v12q-3 5-6 0v-9q-14 4-28 3v16q-3 5-7 0V80q-10-1-18-4v8q-3 5-6 0z" fill="#b8621a"/>
    <path class="o" d="M66 62l14-6 14 6-14 6z" fill="#fbe58a"/>
    <path class="bl" d="M44 68q10-6 22-6"/>`,

  aveia: () => `${chao(56)}
    <ellipse class="o" cx="80" cy="120" rx="48" ry="16" fill="#cf9d58"/>
    <ellipse class="o" cx="80" cy="108" rx="48" ry="16" fill="#d8a964"/>
    <ellipse class="o" cx="80" cy="96" rx="48" ry="16" fill="#e1b670"/>
    ${[[60, 92], [80, 88], [98, 94], [70, 102], [90, 102], [108, 98], [52, 98]].map(([x, y], i) => (i % 2 ? gota(x, y, 1, '#5a2a2a') : `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="2.4" fill="#f3dca8" transform="rotate(${x % 40} ${x} ${y})"/>`)).join('')}
    <path class="bl" d="M44 92q8-6 18-8"/>`,

  sequilhos: () => `${prato(126)}
    ${[[56, 104], [82, 96], [106, 106], [70, 116], [94, 118], [48, 118], [116, 120]].map(([x, y]) => `<circle class="o" cx="${x}" cy="${y}" r="12" fill="#f4dfa8" stroke-width="2.4"/><path d="M${x - 5} ${y - 4}h10M${x - 5} ${y}h10M${x - 5} ${y + 4}h10" stroke="#d6b472" stroke-width="1.8" stroke-linecap="round"/>`).join('')}
    <path class="bl" d="M48 98q4-4 8-4"/>`,

  amendoim: () => `${chao(56)}
    ${[[44, 84], [58, 78], [72, 84], [86, 76], [100, 82], [114, 86], [66, 70], [94, 68], [80, 62]].map(([x, y], i) => `<ellipse class="o" cx="${x}" cy="${y}" rx="9" ry="7" fill="${i % 3 ? '#8a3f22' : '#a24a26'}" stroke-width="2" transform="rotate(${((i * 23) % 50) - 25} ${x} ${y})"/><path d="M${x - 3} ${y - 3}q2-2 5-1" stroke="#d98a5e" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('')}
    <path class="o" d="M22 90h116q-6 48-58 48T22 90z" fill="#f0e2cc"/>
    <path class="s" d="M116 92h22q-6 44-50 46 24-12 28-46z"/>
    <path d="M32 104h96" stroke="#e0c9a6" stroke-width="5"/>
    <path class="bl" d="M32 100q4 18 16 28"/>`,

  'pipoca-tigela': () => `${chao(56)}
    ${[[46, 70, 13], [64, 60, 14], [84, 58, 13], [102, 66, 13], [116, 76, 11], [36, 82, 11], [56, 80, 12], [76, 76, 13], [96, 80, 12], [70, 46, 12], [92, 44, 11]].map(([x, y, r], i) => `<path class="o" d="${bolota(x, y, r, 7, i)}" fill="${i % 3 ? '#f6d48c' : '#fbe4ae'}" stroke-width="2.2"/>`).join('')}
    <path class="o" d="M20 86h120q-6 50-60 50T20 86z" fill="#6aa8db"/>
    <path class="s" d="M116 88h24q-6 44-54 48 26-14 30-48z"/>
    <path d="M28 100h104" stroke="#fff" stroke-width="5" opacity=".7"/>
    <path class="bl" d="M30 96q4 20 16 30"/>`,

  'pipoca-saco': () => `${chao(40)}
    ${[[56, 46, 13], [76, 36, 14], [98, 44, 13], [66, 58, 12], [90, 58, 12], [48, 60, 10], [110, 58, 10]].map(([x, y, r], i) => `<path class="o" d="${bolota(x, y, r, 7, i)}" fill="${i % 2 ? '#f7bfd1' : '#fad3e0'}" stroke-width="2.2"/>`).join('')}
    <path d="M38 62h84l-10 80H48z" fill="#fff"/>
    <path d="M50 62h12l-3 80h-9zM74 62h12l-1 80h-10zM98 62h12l-6 80h-9z" fill="#ea5d93"/>
    <path class="o" fill="none" d="M38 62h84l-10 80H48z"/>
    <path class="bl" d="M44 70l-2 22"/>`,

  torta: () => `${chao(64, 146)}
    <path d="M114 96l22-15q8-4 8 4v36q0 6-5 9l-21 14q-4 2-4-4z" fill="#ecd39f"/>
    <path d="M114 104l30-20v18l-30 20z" fill="#d9894a"/>
    <path class="s" d="M114 96l22-15q8-4 8 4v36q0 6-5 9l-21 14q-4 2-4-4z"/>
    <path class="o" fill="none" d="M114 96l22-15q8-4 8 4v36q0 6-5 9l-21 14q-4 2-4-4z"/>
    <path d="M20 96q0-4 4-4h86q4 0 4 4v42q0 6-6 6H26q-6 0-6-6z" fill="#f4e2b8"/>
    <path d="M20 106q24-4 47 1t47-1v20q-24 4-47-1t-47 1z" fill="#e3964c"/>
    ${[[28, 112, 'M0 0q5-3 10 1'], [40, 118, 'M0 0q6 3 11-1'], [56, 110, 'M0 0q5-4 11 0'], [70, 120, 'M0 0q6-2 10 2'], [84, 112, 'M0 0q5 3 11 0'], [98, 118, 'M0 0q4-4 9 0'], [34, 124, 'M0 0q6-2 9 1'], [62, 116, 'M0 0q3 3 8 1'], [90, 124, 'M0 0q5-3 10 0']].map(([x, y, d]) => `<path d="${d}" transform="translate(${x} ${y})" fill="none" stroke="${x % 3 ? '#f7c98c' : '#b9581f'}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
    ${[[46, 114], [78, 122], [104, 112], [32, 118], [66, 110]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.8" ry="2.2" fill="#f8d43c" stroke="#b8861a" stroke-width="1"/>`).join('')}
    ${[[30, 98], [52, 100], [76, 98], [98, 100], [40, 136], [70, 134], [96, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#d8b77a"/>`).join('')}
    <path class="o" fill="none" d="M20 96q0-4 4-4h86q4 0 4 4v42q0 6-6 6H26q-6 0-6-6z"/>
    <path class="o" d="M16 94c-2-10 6-14 12-16l26-14c6-3 12-4 20-4h52c12 0 20 6 20 14 0 6-4 9-8 11l-22 13c-2 2-5 2-8 2H24c-5 0-7-2-8-6z" fill="#e7ad52"/>
    <path d="M30 86q16-12 40-16M80 66q22-2 42 2M40 92q30-6 60-6" fill="none" stroke="#c9862e" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
    ${[[44, 80, 9, 4], [76, 72, 10, 4], [104, 74, 8, 3], [62, 88, 7, 3], [120, 80, 6, 3]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#d38f34" opacity=".35"/>`).join('')}
    <path class="bl" d="M34 82q14-10 32-14"/>`,
};

export function desenhoSVG(nome, rotulo = '') {
  const f = D[nome];
  if (!f) return '';
  const aria = rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true"';
  return `<svg class="ilus" viewBox="0 0 160 160" ${aria}>${f()}</svg>`;
}

export const NOMES_DESENHOS = Object.keys(D);
