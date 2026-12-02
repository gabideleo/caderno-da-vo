import { RECEITAS, CATEGORIAS, CORES, PESSOAS } from './receitas.js';
import { desenhoSVG, NOMES_DESENHOS } from './desenhos.js';

const livro = document.getElementById('livro');
const raiz = document.documentElement;

/* ── preferências (tamanho e tipo da letra) ──────── */
const NIVEL_MIN = 0, NIVEL_MAX = 7;
const prefs = lerJSON(localStorage, 'preferencias', {});
if (prefs.nivel == null) prefs.nivel = 2;
if (prefs.letra !== 'simples') prefs.letra = 'livro';

function aplicarPrefs() {
  raiz.dataset.nivel = prefs.nivel;
  raiz.dataset.letra = prefs.letra;
  localStorage.setItem('preferencias', JSON.stringify(prefs));
  document.querySelector('[data-tam="-1"]').disabled = prefs.nivel <= NIVEL_MIN;
  document.querySelector('[data-tam="1"]').disabled = prefs.nivel >= NIVEL_MAX;
  document.querySelectorAll('.botao-tipo').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.letra === prefs.letra)));
}
aplicarPrefs();

/* ── as páginas do livro ─────────────────────────── */
function receitasNovas() { return lerJSON(localStorage, 'receitas-novas', []); }
function salvarNovas(lista) { localStorage.setItem('receitas-novas', JSON.stringify(lista)); }

let paginas = [];
function montarPaginas() {
  const ordem = CATEGORIAS.map((c) => c.id);
  const receitas = [...RECEITAS, ...receitasNovas().map((r) => ({ ...r, cat: 'novas', nova: true }))];
  receitas.sort((a, b) => ordem.indexOf(a.cat) - ordem.indexOf(b.cat));
  paginas = [{ tipo: 'capa' }, { tipo: 'indice' }, ...receitas.map((r) => ({ tipo: 'receita', r }))];
  paginas.forEach((p, i) => { p.numero = i; if (p.r) p.r.pagina = i; });
}
montarPaginas();
const receitas = () => paginas.filter((p) => p.r).map((p) => p.r);

/* ── texto e busca sem acento ────────────────────── */
const tirarAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const VAZIAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'com', 'a', 'o', 'em', 'p', 'para']);
const termosDe = (q) => tirarAcento(q).split(/[^a-z0-9/]+/).filter((t) => t && !VAZIAS.has(t));

function linhasDe(r) {
  const out = [];
  for (const b of r.blocos || []) {
    for (const i of b.lista || []) out.push(typeof i === 'string' ? i : i.passo);
    for (const t of [...(b.texto || []), ...(b.passos || [])]) out.push(t);
  }
  return out;
}

function procurar(q) {
  const termos = termosDe(q);
  if (!termos.length) return null;
  const achados = [];
  for (const r of receitas()) {
    const nome = tirarAcento([r.titulo, r.sub, r.credito].filter(Boolean).join(' '));
    const linhas = linhasDe(r);
    const corpo = tirarAcento(linhas.join(' \n '));
    if (!termos.every((t) => nome.includes(t) || corpo.includes(t))) continue;
    const noNome = termos.filter((t) => nome.includes(t)).length;
    const faltam = termos.filter((t) => !nome.includes(t));
    const linha = faltam.length ? linhas.find((l) => faltam.some((t) => tirarAcento(l).includes(t))) : null;
    achados.push({ r, noNome, linha });
  }
  achados.sort((a, b) => b.noNome - a.noNome || a.r.pagina - b.r.pagina);
  return { termos, achados };
}

function marcar(texto, termos) {
  if (!termos?.length) return esc(texto);
  const chars = [...texto];
  const norm = chars.map((c) => tirarAcento(c));
  if (norm.some((x) => x.length !== 1)) return esc(texto);
  const plano = norm.join('');
  const on = new Array(chars.length).fill(false);
  for (const t of termos) {
    for (let i = plano.indexOf(t); i !== -1; i = plano.indexOf(t, i + t.length)) for (let k = i; k < i + t.length; k++) on[k] = true;
  }
  let html = '', aberto = false;
  chars.forEach((c, i) => {
    if (on[i] !== aberto) { html += on[i] ? '<mark>' : '</mark>'; aberto = on[i]; }
    html += esc(c);
  });
  return html + (aberto ? '</mark>' : '');
}

/* ── pedacinhos ──────────────────────────────────── */
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// quem deu a receita ("da Roseli") e, se tiver, a ilustração dessa pessoa
const nomeDe = (r) => (r.pessoa ? capitalizar(r.pessoa) : (r.credito || '').replace(/^(da|do|de|by)\s+/i, '').trim());
const pessoaDe = (r) => PESSOAS[r.pessoa || tirarAcento(nomeDe(r))] || null;

const cor = (nome) => CORES[nome] || nome || CORES.marrom;
const maiorPalavra = (t) => Math.max(...t.split(/\s+/).map((p) => p.length));
const capitalizar = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function letreiro(texto, { tag = 'h1', arcoiris = false } = {}) {
  if (arcoiris) {
    const letras = [...texto].map((c) => (c === ' ' ? ' ' : `<span class="letra">${esc(c)}</span>`)).join('');
    return `<${tag} class="letreiro arcoiris" aria-label="${esc(texto)}"><span aria-hidden="true">${letras}</span></${tag}>`;
  }
  return `<${tag} class="letreiro"><span class="tinta">${texto}</span></${tag}>`;
}

const ICONE = {
  lupa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 0 .1 0zM15.2 15.2l5 5"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  seta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  mais: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  lapis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.5-5L16 4.5l3.5 3.5L9 18.5zM14 6.5l3.5 3.5"/></svg>',
  mandar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5L20 4l-6 16-3-6.5zM11 13.5L20 4"/></svg>',
  lixo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  dedo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h7M14 12h7" opacity=".45"/><path d="M5 12h14"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
};

const PLACA_CALDA = '<svg class="calda calda-cima" viewBox="0 0 90 110" aria-hidden="true"><path d="M6 12q14-10 42-8t36 6q6 6 2 16-2 26-6 34-4 8-9 0-3-12-6-14-4 0-5 10-1 9-7 8-5-1-5-12 0-10-5-9-5 1-7 6-4 6-8 0-2-8-10-12-12-8-12-25z" fill="#5a3020" stroke="#4a2a1a" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 14q10-4 22-3" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
const PLACA_PES = '<svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M78 0h16v50H78zM206 0h16v50h-16z" fill="#e8c66a" stroke="#4a2a1a" stroke-width="2.5" vector-effect="non-scaling-stroke"/><path d="M-10 46q40-10 80-4t80 0 80-4 80 6v20H-10z" fill="#5a3020"/></svg>';

/* ── conteúdo de cada página ─────────────────────── */
let consulta = sessionStorage.getItem('consulta') || '';

function conteudoCapa() {
  return `<div class="capa">
    <div class="capa-arte" aria-hidden="true">${desenhoSVG('cupcake')}${desenhoSVG('cookies')}</div>
    <div class="capa-titulo">
      <h1 class="letreiro"><span class="linha"><span class="tinta">Receitas</span></span><span class="linha"><span class="tinta">da Vovó</span></span></h1>
      <img class="capa-vovo" src="img/pessoas/vovo.webp" width="686" height="960" alt="Ilustração da vovó com a neta no colo.">
    </div>
    <search class="busca">
      <label for="busca">Procurar receita</label>
      <div class="busca-campo">
        ${ICONE.lupa}
        <input id="busca" type="search" autocomplete="off" autocapitalize="none" enterkeyhint="search" placeholder="nome da receita" value="${esc(consulta)}">
        <button class="limpar" type="button" aria-label="Apagar a busca" ${consulta ? '' : 'hidden'}>${ICONE.x}</button>
      </div>
      <div class="resultados-area" aria-live="polite"></div>
    </search>
    <div class="capa-folhear">
      <button type="button" class="botao-folhear" data-ir="1">folhear o livro ${ICONE.seta}</button>
      <p class="dica">ou arraste a página para o lado</p>
    </div>
  </div>`;
}

// um pedaço da linha em volta da palavra procurada
function trecho(linha, termos) {
  if (linha.length <= 56) return linha;
  const plano = tirarAcento(linha);
  const i = Math.max(0, ...termos.map((t) => plano.indexOf(t)));
  const ini = Math.max(0, i - 22);
  const fim = Math.min(linha.length, ini + 56);
  return (ini > 0 ? '…' : '') + linha.slice(ini, fim).trim() + (fim < linha.length ? '…' : '');
}

function desenharResultados(pagina) {
  const area = pagina.querySelector('.resultados-area');
  if (!area) return;
  const busca = procurar(consulta);
  if (!busca) { area.innerHTML = ''; return; }
  if (!busca.achados.length) {
    area.innerHTML = `<p class="nada">Não achei “${esc(consulta.trim())}”. Tente só uma palavra, como <em>bolo</em> ou <em>coco</em>.</p>`;
    return;
  }
  area.innerHTML = `<ul class="resultados">${busca.achados.map(({ r, linha }) => `
    <li style="--tinta:${cor(r.tinta)}"><a href="#/receita/${encodeURIComponent(r.id)}">
      ${pessoaDe(r)
        ? `<span class="miniatura-dupla"><img src="${pessoaDe(r)}" alt="" width="63" height="96" loading="lazy">${desenhoSVG(r.desenho)}</span>`
        : desenhoSVG(r.desenho) || '<span></span>'}
      <span>${marcar(capitalizar(r.titulo), busca.termos)}${linha ? `<small>tem: ${marcar(trecho(linha, busca.termos), busca.termos)}</small>` : r.credito ? `<small>${esc(r.credito)}</small>` : ''}</span>
      <span class="pag">pág. ${r.pagina}</span>
    </a></li>`).join('')}</ul>`;
}

function conteudoIndice() {
  const grupos = CATEGORIAS.map((c) => {
    const doGrupo = receitas().filter((r) => r.cat === c.id);
    if (!doGrupo.length) return '';
    return `<h2>${esc(c.nome)}</h2><ul>${doGrupo.map((r) => `
      <li><a href="#/receita/${encodeURIComponent(r.id)}" style="--ponto:${cor(r.ponto)}">
        <span class="bolinha" aria-hidden="true"></span>
        <span class="nome">${esc(capitalizar(r.titulo))}${r.credito ? `<small>${esc(r.credito)}</small>` : ''}</span>
        <span class="fio" aria-hidden="true"></span>
        <span class="pag">${r.pagina}</span>
      </a></li>`).join('')}</ul>`;
  }).join('');
  return `<div class="indice">${letreiro('Índice')}${grupos}
    <a class="escrever" href="#/nova">${ICONE.mais}Escrever receita nova</a>
    <p class="numero-pagina">1</p></div>`;
}

function conteudoReceita(r) {
  const riscos = new Set(lerJSON(sessionStorage, `riscos:${r.id}`, []));
  let k = 0;
  const item = (it) => {
    if (typeof it !== 'string') return `<li><p class="passo">${esc(it.passo)}</p></li>`;
    const i = k++;
    return `<li><button type="button" class="ingrediente" data-k="${i}" aria-pressed="${riscos.has(i)}"><span class="bolinha" aria-hidden="true"></span><span class="texto">${esc(it)}</span></button></li>`;
  };
  const jaRiscou = localStorage.getItem('ja-riscou') === '1';
  let dicaPosta = false;
  const dica = () => {
    if (jaRiscou || dicaPosta) return '';
    dicaPosta = true;
    return `<p class="dica-riscar">Toque no ingrediente para <s>riscar</s> o que já usou.</p>`;
  };
  const blocos = (r.blocos || []).map((b) => {
    const t = (b.titulo ? `<h2>${esc(b.titulo)}</h2>` : '') + (b.lista && b.lista.some((i) => typeof i === 'string') ? dica() : '');
    if (b.lista && b.placa) return `${t}<div class="placa"><div class="placa-tabua"><ul class="ingredientes">${b.lista.map(item).join('')}</ul>${PLACA_CALDA}</div><div class="pes">${PLACA_PES}</div></div>`;
    if (b.lista) return `${t}<ul class="ingredientes">${b.lista.map(item).join('')}</ul>`;
    if (b.texto) return `${t}${b.texto.map((p) => `<p>${esc(p)}</p>`).join('')}`;
    if (b.passos) return `${t}${b.passos.map((p) => `<p class="passo">${esc(p)}</p>`).join('')}`;
    if (b.nota) return `<p class="nota">${esc(b.nota)}</p>`;
    return '';
  }).join('');
  const fotos = (r.originais || []).map((o, i) => `<figure class="foto"><img loading="lazy" decoding="async" src="img/originais/${o}.webp" width="760" height="1013" alt="${/-gabi$/.test(o) || o === 'cookies' ? `Foto da página da receita ${esc(r.titulo)} redesenhada à mão pela Gabi, com desenhos e lettering coloridos.` : `Foto da página${r.originais.length > 1 ? ` ${i + 1}` : ''} do caderno da vó com a receita ${esc(r.titulo)}, escrita a caneta.`}"></figure>`).join('');
  const encolher = Math.min(1, 8 / maiorPalavra(r.titulo)).toFixed(3);

  return `<article class="receita" style="--tinta:${cor(r.tinta)};--ponto:${cor(r.ponto)}" data-id="${esc(r.id)}">
    <header class="receita-topo" style="--encolher:${encolher}">
      ${pessoaDe(r)
        ? `<div class="ilus-topo cena"><img class="cena-pessoa" src="${pessoaDe(r)}" alt="Ilustração da ${esc(nomeDe(r))}, que deu esta receita."><div class="cena-comida">${desenhoSVG(r.desenho)}</div></div>`
        : r.desenho ? `<div class="ilus-topo">${desenhoSVG(r.desenho)}</div>` : ''}
      ${letreiro(r.arcoiris ? r.titulo : esc(r.titulo), { arcoiris: r.arcoiris })}
      ${r.sub ? `<p class="subtitulo">${esc(r.sub)}</p>` : ''}
      ${r.credito ? `<span class="credito">${esc(r.credito)}</span>` : ''}
    </header>
    ${blocos}
    ${fotos ? `<details class="original"><summary>${ICONE.chevron}Ver a página do caderno</summary><div class="fotos">${fotos}</div></details>` : ''}
    <div class="acoes">
      <button type="button" class="acao" data-acao="mandar">${ICONE.mandar}Mandar a receita</button>
      ${r.nova ? `<a class="acao" href="#/editar/${encodeURIComponent(r.id)}">${ICONE.lapis}Corrigir</a><button type="button" class="acao perigo" data-acao="apagar">${ICONE.lixo}Tirar do livro</button>` : ''}
    </div>
    <p class="aviso" role="status"></p>
    <p class="numero-pagina">${r.pagina}</p>
  </article>`;
}

/* ── escrever / corrigir receita ─────────────────── */
const CORES_FORM = ['marrom', 'caramelo', 'ocre', 'laranja', 'rosa', 'pink', 'vermelho', 'vinho', 'roxo', 'azul', 'verde'];

function conteudoFormulario(id) {
  const existente = id ? receitasNovas().find((r) => r.id === id) : null;
  const r = existente || { titulo: '', credito: '', tinta: 'marrom', desenho: '', blocos: [] };
  const ingr = (r.blocos.find((b) => b.lista)?.lista || []).map((i) => (typeof i === 'string' ? i : i.passo)).join('\n');
  const modo = (r.blocos.find((b) => b.texto)?.texto || []).join('\n');
  return `<form class="formulario" novalidate data-id="${esc(existente?.id || '')}">
    ${letreiro(existente ? 'Corrigir receita' : 'Receita nova')}
    <div class="campo"><label for="f-titulo">Nome da receita</label><input id="f-titulo" type="text" name="titulo" value="${esc(r.titulo)}" maxlength="60" autocomplete="off"></div>
    <div class="campo"><label for="f-credito">De quem é a receita? (se quiser)</label><input id="f-credito" type="text" name="credito" value="${esc((r.credito || '').replace(/^(da|do|de) /, ''))}" maxlength="40" placeholder="ex.: tia Rose" autocomplete="off"></div>
    <fieldset class="campo"><legend>Cor do título</legend><div class="cores">${CORES_FORM.map((c) => `<label title="${c}"><input type="radio" name="tinta" value="${c}" ${c === r.tinta ? 'checked' : ''} aria-label="${c}"><span class="gota" style="--c:${CORES[c]}"></span></label>`).join('')}</div></fieldset>
    <fieldset class="campo"><legend>Desenho da página</legend><div class="desenhos">
      <label><input type="radio" name="desenho" value="" ${!r.desenho ? 'checked' : ''}><span class="moldura">nenhum</span></label>
      ${NOMES_DESENHOS.map((d) => `<label><input type="radio" name="desenho" value="${d}" ${d === r.desenho ? 'checked' : ''} aria-label="desenho ${d}"><span class="moldura">${desenhoSVG(d)}</span></label>`).join('')}
    </div></fieldset>
    <div class="campo"><label for="f-ingr">Ingredientes</label><textarea id="f-ingr" name="ingredientes" rows="6" placeholder="um ingrediente por linha">${esc(ingr)}</textarea><small>Um por linha. Cada linha vira uma bolinha.</small></div>
    <div class="campo"><label for="f-modo">Modo de fazer</label><textarea id="f-modo" name="modo" rows="6">${esc(modo)}</textarea></div>
    <p class="erro" role="alert"></p>
    <div class="botoes">
      <button type="submit" class="botao-folhear">Guardar no livro</button>
      <a class="acao" href="${existente ? `#/receita/${encodeURIComponent(existente.id)}` : '#/indice'}">Desistir</a>
    </div>
  </form>`;
}

function guardarFormulario(form) {
  const fd = new FormData(form);
  const erro = form.querySelector('.erro');
  const titulo = String(fd.get('titulo') || '').trim();
  const linhas = (s) => String(s || '').split('\n').map((l) => l.replace(/^\s*[-*•·]\s*/, '').trim()).filter(Boolean);
  const ingredientes = linhas(fd.get('ingredientes'));
  const modo = linhas(fd.get('modo'));
  if (!titulo) { erro.textContent = 'Falta o nome da receita.'; form.titulo.focus(); return; }
  if (!ingredientes.length && !modo.length) { erro.textContent = 'Escreva os ingredientes ou o modo de fazer.'; form.ingredientes.focus(); return; }
  const id = form.dataset.id || `nova-${Date.now().toString(36)}`;
  const credito = String(fd.get('credito') || '').trim();
  const tinta = String(fd.get('tinta') || 'marrom');
  const nova = {
    id, titulo: titulo.toLowerCase(), credito: credito ? `da ${credito}` : '', tinta, ponto: tinta,
    desenho: String(fd.get('desenho') || ''),
    blocos: [...(ingredientes.length ? [{ titulo: 'ingredientes:', lista: ingredientes }] : []), ...(modo.length ? [{ titulo: 'modo de fazer:', texto: modo }] : [])],
  };
  const lista = receitasNovas();
  const i = lista.findIndex((x) => x.id === id);
  i >= 0 ? (lista[i] = nova) : lista.push(nova);
  try { salvarNovas(lista); } catch (e) { erro.textContent = 'Não consegui guardar: a memória do navegador está cheia.'; return; }
  montarPaginas();
  location.hash = `#/receita/${encodeURIComponent(id)}`;
}

/* ── montar uma folha ────────────────────────────── */
function criarFolha(html) {
  const el = document.createElement('section');
  el.className = 'pagina';
  el.innerHTML = `<div class="pagina-rolagem">${html}</div>`;
  ligarFolha(el);
  return el;
}

function folhaDaPagina(i) {
  const p = paginas[i];
  if (p.tipo === 'capa') return criarFolha(conteudoCapa());
  if (p.tipo === 'indice') return criarFolha(conteudoIndice());
  return criarFolha(conteudoReceita(p.r));
}

function ligarFolha(el) {
  const campo = el.querySelector('#busca');
  if (campo) {
    const limpar = el.querySelector('.limpar');
    const atualizar = () => {
      consulta = campo.value;
      sessionStorage.setItem('consulta', consulta);
      limpar.hidden = !consulta;
      desenharResultados(el);
    };
    campo.addEventListener('input', atualizar);
    campo.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') el.querySelector('.resultados a')?.click();
    });
    limpar.addEventListener('click', () => { campo.value = ''; atualizar(); campo.focus(); });
    desenharResultados(el);
  }
  el.querySelectorAll('.ingrediente').forEach((b) => b.addEventListener('click', () => {
    const id = el.querySelector('.receita').dataset.id;
    const riscos = new Set(lerJSON(sessionStorage, `riscos:${id}`, []));
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.classList.remove('demonstrando');
    on ? riscos.add(Number(b.dataset.k)) : riscos.delete(Number(b.dataset.k));
    if (on && localStorage.getItem('ja-riscou') !== '1') {
      localStorage.setItem('ja-riscou', '1');
      el.querySelector('.dica-riscar')?.classList.add('sumindo');
    }
    sessionStorage.setItem(`riscos:${id}`, JSON.stringify([...riscos]));
  }));
  el.querySelector('[data-acao="mandar"]')?.addEventListener('click', () => mandar(el));
  el.querySelector('[data-acao="apagar"]')?.addEventListener('click', () => {
    const id = el.querySelector('.receita').dataset.id;
    const r = receitas().find((x) => x.id === id);
    if (!confirm(`Tirar “${r.titulo}” do livro? Ela some deste celular.`)) return;
    salvarNovas(receitasNovas().filter((x) => x.id !== id));
    montarPaginas();
    location.hash = '#/indice';
  });
  el.querySelector('[data-ir]')?.addEventListener('click', (e) => irPara(Number(e.currentTarget.dataset.ir)));
  const form = el.querySelector('form.formulario');
  if (form) form.addEventListener('submit', (e) => { e.preventDefault(); guardarFormulario(form); });
  if (form) form.addEventListener('change', (e) => { if (e.target.name === 'tinta') form.style.setProperty('--tinta', cor(e.target.value)); });
}

/* ── virar páginas ───────────────────────────────── */
let atual = 0;          // índice da página na pilha
let folhaAtual = null;
let virando = false;
const DURACAO = 620;

function trocarSemAnimar(el) {
  livro.querySelectorAll('.pagina').forEach((p) => p.remove());
  livro.append(el);
  folhaAtual = el;
}

// progresso: 0 = parada, 1 = virada. frente = a folha atual vai embora pela esquerda.
function poseFrente(folha, baixo, t) {
  folha.style.transform = `rotateY(${-100 * t}deg)`;
  folha.style.setProperty('--dobra', String(Math.min(1, t * 1.6)));
  baixo.style.setProperty('--sombra', String(1 - t));
}
function poseTras(folha, baixo, t) {
  folha.style.transform = `rotateY(${-100 * (1 - t)}deg)`;
  folha.style.setProperty('--dobra', String(Math.min(1, (1 - t) * 1.6)));
  baixo.style.setProperty('--sombra', String(t));
}

function animar(de, ate, aplicar, fim) {
  const inicio = performance.now();
  const dur = Math.max(160, DURACAO * Math.abs(ate - de));
  const passo = (agora) => {
    const x = Math.min(1, (agora - inicio) / dur);
    const e = 1 - Math.pow(1 - x, 3);
    aplicar(de + (ate - de) * e);
    if (x < 1) requestAnimationFrame(passo); else fim();
  };
  requestAnimationFrame(passo);
}

function prepararVirada(destino) {
  const frente = destino > atual;
  const nova = folhaDaPagina(destino);
  if (frente) {
    nova.classList.add('embaixo');
    livro.prepend(nova);
    return { frente, folha: folhaAtual, baixo: nova, nova, pose: poseFrente };
  }
  nova.classList.add('por-cima');
  nova.style.transform = 'rotateY(-100deg)';
  livro.append(nova);
  return { frente, folha: nova, baixo: folhaAtual, nova, pose: poseTras };
}

function concluirVirada(v, destino, completou) {
  if (completou) {
    (v.frente ? v.folha : v.baixo).remove();
    v.nova.classList.remove('embaixo', 'por-cima');
    v.nova.style.transform = '';
    v.nova.style.removeProperty('--dobra');
    v.nova.style.removeProperty('--sombra');
    folhaAtual = v.nova;
    atual = destino;
    depoisDeMudar();
  } else {
    v.nova.remove();
    folhaAtual.style.transform = '';
    folhaAtual.style.removeProperty('--dobra');
    folhaAtual.style.removeProperty('--sombra');
    folhaAtual.classList.remove('embaixo', 'por-cima');
  }
  virando = false;
}

const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function irPara(destino, { animarVirada = true } = {}) {
  destino = Math.max(0, Math.min(paginas.length - 1, destino));
  if (virando) return;
  const hash = hashDaPagina(destino);
  if (destino === atual && folhaAtual && folhaAtual.dataset.forma !== 'form') { if (location.hash !== hash) history.replaceState(null, '', hash); return; }
  if (!folhaAtual || !animarVirada || semMovimento() || folhaAtual.dataset.forma === 'form') {
    trocarSemAnimar(folhaDaPagina(destino));
    atual = destino;
    depoisDeMudar();
    return;
  }
  virando = true;
  const v = prepararVirada(destino);
  animar(0, 1, (t) => v.pose(v.folha, v.baixo, t), () => concluirVirada(v, destino, true));
}

function hashDaPagina(i) {
  const p = paginas[i];
  if (p.tipo === 'capa') return '#/';
  if (p.tipo === 'indice') return '#/indice';
  return `#/receita/${encodeURIComponent(p.r.id)}`;
}

function depoisDeMudar() {
  const hash = hashDaPagina(atual);
  if (location.hash !== hash && !(hash === '#/' && (location.hash === '' || location.hash === '#'))) history.pushState(null, '', hash);
  const p = paginas[atual];
  document.title = p.r ? `${capitalizar(p.r.titulo)} · Receitas da Vovó` : p.tipo === 'indice' ? 'Índice · Receitas da Vovó' : 'Receitas da Vovó';
  document.querySelector('[data-acao="voltar"]').disabled = atual === 0;
  document.querySelector('[data-acao="avancar"]').disabled = atual === paginas.length - 1;
  manterTelaAcesa(p.tipo === 'receita');
  if (p.tipo === 'receita') demonstrarRisco(folhaAtual);
  folhaAtual.querySelector('.pagina-rolagem')?.focus?.({ preventScroll: true });
}

// enquanto ninguém riscou nada, o primeiro ingrediente se risca e desrisca sozinho, para mostrar que dá
function demonstrarRisco(el) {
  if (localStorage.getItem('ja-riscou') === '1' || semMovimento()) return;
  const b = el.querySelector('.ingrediente[aria-pressed="false"]');
  if (!b) return;
  setTimeout(() => {
    b.classList.add('demonstrando');
    b.addEventListener('animationend', () => b.classList.remove('demonstrando'), { once: true });
  }, 700);
}

/* arrastar com o dedo (ou mouse) vira a folha acompanhando o movimento */
let arrasto = null;
let arrastou = false; // depois de arrastar, o toque não vale como clique
livro.addEventListener('pointerdown', (e) => {
  if (virando || e.button > 0 || !folhaAtual || folhaAtual.dataset.forma === 'form') return;
  if (e.target.closest('input, textarea, select, summary, .foto')) return;
  arrasto = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, v: null, largura: livro.clientWidth };
});
livro.addEventListener('pointermove', (e) => {
  if (!arrasto || e.pointerId !== arrasto.id) return;
  const dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
  if (!arrasto.v) {
    if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.2) { if (Math.abs(dy) > 14) arrasto = null; return; }
    const destino = atual + (dx < 0 ? 1 : -1);
    if (destino < 0 || destino >= paginas.length) { arrasto = null; return; }
    virando = true;
    arrasto.destino = destino;
    arrasto.v = prepararVirada(destino);
    try { livro.setPointerCapture(e.pointerId); } catch (err) {}
  }
  const t = Math.max(0, Math.min(1, (arrasto.v.frente ? -dx : dx) / (arrasto.largura * 0.85)));
  arrasto.prog = t;
  arrasto.v.pose(arrasto.v.folha, arrasto.v.baixo, t);
});
const soltar = (e) => {
  if (!arrasto || e.pointerId !== arrasto.id) return;
  const a = arrasto;
  arrasto = null;
  if (!a.v) return;
  arrastou = true;
  setTimeout(() => { arrastou = false; }, 50);
  const rapido = performance.now() - a.t < 300 && a.prog > 0.08;
  const vai = a.prog > 0.35 || rapido;
  animar(a.prog || 0, vai ? 1 : 0, (t) => a.v.pose(a.v.folha, a.v.baixo, t), () => concluirVirada(a.v, a.destino, vai));
};
livro.addEventListener('pointerup', soltar);
livro.addEventListener('pointercancel', soltar);

// um toque num link de receita não pode virar arrasto
livro.addEventListener('click', (e) => {
  if (arrastou) { e.preventDefault(); e.stopPropagation(); return; }
  const a = e.target.closest('a[href^="#/"]');
  if (!a) return;
  e.preventDefault();
  abrirRota(a.getAttribute('href'));
});

/* ── rotas ───────────────────────────────────────── */
function abrirRota(hash, { animarVirada = true } = {}) {
  const h = decodeURIComponent(hash.replace(/^#\/?/, ''));
  const [tela, id] = h.split('/');
  fecharPainel();
  if (tela === 'nova' || (tela === 'editar' && id)) {
    const el = criarFolha(conteudoFormulario(tela === 'editar' ? id : null));
    el.dataset.forma = 'form';
    trocarSemAnimar(el);
    if (location.hash !== hash) history.pushState(null, '', hash);
    document.title = 'Receita nova · Receitas da Vovó';
    document.querySelector('[data-acao="voltar"]').disabled = false;
    document.querySelector('[data-acao="avancar"]').disabled = true;
    manterTelaAcesa(false);
    return;
  }
  let destino = 0;
  if (tela === 'indice') destino = 1;
  if (tela === 'receita' && id) {
    const r = receitas().find((x) => x.id === id);
    destino = r ? r.pagina : 0;
  }
  irPara(destino, { animarVirada });
}

window.addEventListener('popstate', () => abrirRota(location.hash || '#/'));

/* ── controles ───────────────────────────────────── */
document.querySelector('.controles').addEventListener('click', (e) => {
  const b = e.target.closest('[data-acao]');
  if (!b) return;
  const acao = b.dataset.acao;
  if (acao === 'voltar') {
    if (folhaAtual?.dataset.forma === 'form') { history.back(); return; }
    irPara(atual - 1);
  }
  if (acao === 'avancar') irPara(atual + 1);
  if (acao === 'inicio') {
    if (folhaAtual?.dataset.forma === 'form') { trocarSemAnimar(folhaDaPagina(0)); atual = 0; depoisDeMudar(); }
    else irPara(0);
    setTimeout(() => folhaAtual.querySelector('#busca')?.focus({ preventScroll: true }), DURACAO + 50);
  }
  if (acao === 'letra') (painel.hidden ? abrirPainel() : fecharPainel());
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fecharPainel(true);
  if (e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') irPara(atual + 1);
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') irPara(atual - 1);
});

/* ── painel da letra ─────────────────────────────── */
const painel = document.getElementById('painel-letra');
const botaoLetra = document.querySelector('[data-acao="letra"]');
function abrirPainel() {
  painel.hidden = false;
  botaoLetra.setAttribute('aria-expanded', 'true');
  painel.querySelector('.botao-tam:not(:disabled)')?.focus();
}
function fecharPainel(devolverFoco = false) {
  if (painel.hidden) return;
  painel.hidden = true;
  botaoLetra.setAttribute('aria-expanded', 'false');
  if (devolverFoco) botaoLetra.focus();
}
painel.addEventListener('click', (e) => {
  const tam = e.target.closest('[data-tam]');
  const tipo = e.target.closest('[data-letra]');
  if (tam) {
    prefs.nivel = Math.min(NIVEL_MAX, Math.max(NIVEL_MIN, prefs.nivel + Number(tam.dataset.tam)));
    aplicarPrefs();
    if (tam.disabled) painel.querySelector('.botao-tam:not(:disabled)')?.focus();
  }
  if (tipo) { prefs.letra = tipo.dataset.letra; aplicarPrefs(); }
  if (e.target.closest('[data-acao="fechar-letra"]')) fecharPainel(true);
});
document.addEventListener('pointerdown', (e) => {
  if (!painel.hidden && !painel.contains(e.target) && !botaoLetra.contains(e.target)) fecharPainel();
});

/* ── mandar a receita / tela acesa ───────────────── */
function textoDaReceita(r) {
  const l = [r.titulo.toUpperCase() + (r.sub ? ` ${r.sub}` : '') + (r.credito ? ` (${r.credito})` : ''), ''];
  for (const b of r.blocos || []) {
    if (b.titulo) l.push(capitalizar(b.titulo));
    for (const i of b.lista || []) l.push(typeof i === 'string' ? `• ${i}` : i.passo);
    for (const t of [...(b.texto || []), ...(b.passos || [])]) l.push(t);
    if (b.nota) l.push(b.nota);
    l.push('');
  }
  l.push('— do livro Receitas da Vovó');
  return l.join('\n');
}

async function mandar(el) {
  const r = receitas().find((x) => x.id === el.querySelector('.receita').dataset.id);
  const aviso = el.querySelector('.aviso');
  const texto = textoDaReceita(r);
  try {
    if (navigator.share) { await navigator.share({ title: r.titulo, text: texto }); return; }
    await navigator.clipboard.writeText(texto);
    aviso.textContent = 'Copiei a receita. É só colar na conversa.';
  } catch (e) {
    if (e?.name !== 'AbortError') aviso.textContent = 'Não consegui mandar daqui. Tente copiar o texto da página.';
  }
}

let travaTela = null;
async function manterTelaAcesa(ligar) {
  try {
    if (ligar && 'wakeLock' in navigator && !travaTela && document.visibilityState === 'visible') {
      travaTela = await navigator.wakeLock.request('screen');
      travaTela.addEventListener('release', () => { travaTela = null; });
    } else if (!ligar && travaTela) { await travaTela.release(); travaTela = null; }
  } catch (e) { travaTela = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && paginas[atual]?.tipo === 'receita') manterTelaAcesa(true);
});

function lerJSON(armazem, chave, padrao) {
  try { return JSON.parse(armazem.getItem(chave)) ?? padrao; } catch (e) { return padrao; }
}

// O atalho do ícone do app no Android abre a capa já com a busca pronta.
// A consulta fica no fragmento para continuar funcionando sem servidor.
const abrirBusca = /(?:[?&])buscar=1(?:&|$)/.test(location.hash);
abrirRota(location.hash || '#/', { animarVirada: false });
if (abrirBusca) requestAnimationFrame(() => document.getElementById('busca')?.focus());

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
