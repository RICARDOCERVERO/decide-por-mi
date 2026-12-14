// Decide por mí · lógica de la página (sin librerías)
// Spec: specs/001-mvp/spec.md · Todo lo que viene de la IA se pinta con textContent.
"use strict";

const CLAVE = "dpm.v1";

const PREGUNTAS = [
  { id: "area", tipo: "radio", obligatoria: true, titulo: "¿Qué es lo que más te cuesta decidir?",
    ayuda: "Elige una. Es la que vamos a resolver primero.",
    opciones: [["comidas", "🍽️ Qué comer"], ["ocio", "🌳 Qué hacer en mi tiempo libre"], ["regalos", "🎁 Qué regalar"], ["semana", "🗓️ Cómo organizar mi semana"]] },
  { id: "tiempo", tipo: "radio", titulo: "¿Cuánto tiempo le das vueltas a la semana?", ayuda: "Más o menos, sin contar el tiempo de hacerlo.",
    opciones: [["15", "Menos de 15 minutos"], ["60", "Entre 15 minutos y 1 hora"], ["180", "Entre 1 y 3 horas"], ["mas", "Más de 3 horas"]] },
  { id: "estilo", tipo: "radio", titulo: "Cuando eliges, ¿qué buscas?", ayuda: "No hay respuesta buena ni mala.",
    opciones: [["maximizar", "Lo mejor posible, aunque tarde"], ["suficiente", "Algo que esté bien, y listo"], ["depende", "Depende del día"]] },
  { id: "bloqueos", tipo: "check", max: 2, titulo: "¿Qué te bloquea más?", ayuda: "Elige hasta dos.",
    opciones: [["opciones", "Hay demasiadas opciones"], ["miedo", "Me da miedo equivocarme"], ["ideas", "Me quedo sin ideas"],
      ["acuerdo", "Ponernos de acuerdo con otros"], ["tiempo", "No tengo tiempo para pensarlo"], ["olvido", "Lo dejo para el último momento"]] },
  { id: "con", tipo: "radio", titulo: "¿Con quién lo decides normalmente?", ayuda: "",
    opciones: [["solo", "Yo solo o sola"], ["pareja", "En pareja"], ["familia", "En familia, con niños"], ["piso", "Con compañeros de piso"]] },
  { id: "energia", tipo: "radio", titulo: "¿Cuándo tienes menos ganas de decidir?", ayuda: "",
    opciones: [["manana", "Por la mañana"], ["tarde", "Al salir de trabajar"], ["noche", "Por la noche"], ["finde", "El fin de semana"]] },
  { id: "presupuesto", tipo: "radio", titulo: "¿Qué presupuesto tienes para esto?", ayuda: "",
    opciones: [["ajustado", "Ajustado"], ["normal", "Normal"], ["capricho", "Me puedo dar algún capricho"]] },
  { id: "disponible", tipo: "radio", titulo: "¿Cuánto tiempo sueles tener para llevarlo a cabo?", ayuda: "",
    opciones: [["poco", "Muy poco (menos de 20 minutos)"], ["algo", "Algo (de 20 a 45 minutos)"], ["bastante", "Bastante (más de 45 minutos)"]] },
  { id: "detalles", tipo: "detalles", titulo: "Unos detalles para afinar", ayuda: "Todo es opcional. No escribas nombres ni datos personales." },
];

const DETALLES = {
  comidas: [
    { id: "comensales", etiqueta: "¿Para cuántas personas?", tipo: "select", opciones: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6 o más"]] },
    { id: "nunca", etiqueta: "Nunca me pongas…", tipo: "texto", ayuda: "Por ejemplo: cilantro, marisco. Revisa siempre las etiquetas." },
    { id: "estilo_cocina", etiqueta: "Estilo de cocina", tipo: "select", opciones: [["", "Me da igual"], ["casera", "Casera de toda la vida"], ["rapida", "Rápida"], ["vegetariana", "Vegetariana"], ["sobras", "Aprovechar lo que hay en la nevera"]] },
  ],
  ocio: [
    { id: "ambiente", etiqueta: "¿Qué ambiente te apetece?", tipo: "select", opciones: [["", "Me da igual"], ["tranquilo", "Tranquilo"], ["activo", "Activo"], ["cultural", "Cultural"], ["social", "Con más gente"]] },
    { id: "entorno", etiqueta: "¿Dónde?", tipo: "select", opciones: [["", "Me da igual"], ["ciudad", "Por la ciudad"], ["naturaleza", "En la naturaleza"], ["casa", "En casa"]] },
  ],
  regalos: [
    { id: "relacion", etiqueta: "¿Para quién es?", tipo: "select", opciones: [["", "Prefiero no decirlo"], ["pareja", "Mi pareja"], ["familia", "Alguien de la familia"], ["amistad", "Una amistad"], ["trabajo", "Alguien del trabajo"]] },
    { id: "edad", etiqueta: "Edad aproximada", tipo: "select", opciones: [["", "Prefiero no decirlo"], ["nino", "Niño o niña"], ["joven", "Joven"], ["adulto", "Adulto"], ["mayor", "Mayor"]] },
    { id: "gustos", etiqueta: "¿Qué le gusta?", tipo: "texto", ayuda: "Por ejemplo: cocinar, el senderismo, las series. Sin nombres." },
  ],
  semana: [
    { id: "tareas", etiqueta: "Tareas que se te repiten", tipo: "texto", ayuda: "Por ejemplo: lavadoras, compra, recados, papeleo." },
    { id: "momento", etiqueta: "Mejor momento para hacerlas", tipo: "select", opciones: [["", "Me da igual"], ["manana", "Mañana"], ["tarde", "Tarde"], ["noche", "Noche"]] },
  ],
};

const PERFILES = {
  contrarreloj: { nombre: "A contrarreloj",
    texto: "Sabes decidir, pero el tiempo se te echa encima y acabas eligiendo tarde y con prisas. No es falta de ganas: decidir siempre te pilla en el peor momento.",
    consejo: "Decide una vez a la semana, en 10 minutos fijos (por ejemplo, el domingo por la tarde), y el resto de días solo lo llevas a cabo." },
  diplomatico: { nombre: "Diplomático",
    texto: "Te cuesta porque no decides solo: hay más gustos en juego y quieres que todos estén a gusto. Eso cansa el doble.",
    consejo: "Propón siempre 2 opciones cerradas y votad. Quien no vota, acepta lo que salga." },
  perfecto: { nombre: "Buscador de lo perfecto",
    texto: "Quieres acertar y comparas mucho. Cuantas más opciones ves, más te cuesta elegir y menos disfrutas lo que eliges. Le pasa a muchísima gente.",
    consejo: "Regla de las 3 opciones: mira solo 3, elige una y no vuelvas a mirar." },
  sinideas: { nombre: "Sin ideas",
    texto: "Decidir no te agobia, pero acabas repitiendo siempre lo mismo y te aburre.",
    consejo: "Ten una rotación de ideas que funcionan y mete una sola novedad a la semana." },
  practico: { nombre: "Práctico",
    texto: "No te bloqueas mucho, pero te encantaría no tener que pensar en ello.",
    consejo: "Fija decisiones por defecto (los lunes, una cosa; los viernes, otra) y cámbialas solo si te apetece." },
};

const CRISIS = ["suicid", "quitarme la vida", "no quiero vivir", "no quiero seguir viviendo", "matarme", "hacerme dano",
  "autolesion", "cortarme", "acabar con todo", "acabar con mi vida", "no merece la pena vivir", "mejor muerto",
  "mejor muerta", "desaparecer para siempre"];

const ERRORES = {
  limite: "Has llegado al máximo de hoy. Vuelve mañana y seguimos.",
  agotado: "Hoy se ha agotado la IA gratuita para todo el mundo. Vuelve mañana, por favor.",
  robot: "No hemos podido comprobar que no eres un robot. Recarga la página y vuelve a intentarlo.",
  datos: "Algo no ha ido bien con tus respuestas. Rehaz el test, por favor.",
  ia: "La IA no ha respondido bien esta vez. Vuelve a intentarlo en un momento.",
  red: "Sin conexión con el servidor. Comprueba tu internet y vuelve a intentarlo.",
};

// ---------- estado ----------

let estado = cargar();
let paso = 0;
let sitekey = "";
let tsId = null;
let tsEspera = null;
let ultimoAhora = "";

function cargar() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || { version: 1, respuestas: {} }; }
  catch { return { version: 1, respuestas: {} }; }
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* modo privado: seguimos sin guardar */ }
}

const $ = (id) => document.getElementById(id);
function el(etiqueta, props = {}, ...hijos) {
  const n = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(props)) {
    if (k === "texto") n.textContent = v; else if (k === "clase") n.className = v; else n.setAttribute(k, v);
  }
  for (const h of hijos) if (h) n.append(h);
  return n;
}
function normaliza(t) {
  return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
function hayCrisis(...t) {
  const s = normaliza(t.join(" "));
  return CRISIS.some((p) => s.includes(p));
}

// ---------- vistas ----------

function ver(nombre) {
  for (const v of document.querySelectorAll(".vista")) v.hidden = v.id !== "v-" + nombre;
  const titulo = $("v-" + nombre).querySelector("h1, h2");
  if (titulo) { titulo.setAttribute("tabindex", "-1"); titulo.focus(); }
  window.scrollTo(0, 0);
  if (nombre === "inicio") $("hay-plan").hidden = !estado.ultimoPlan;
  if (nombre === "resultado" && estado.ultimoPlan && !$("resultado").hasChildNodes()) pintaPlan(estado.ultimoPlan);
}

// ---------- test ----------

function pintaPregunta() {
  const p = PREGUNTAS[paso];
  const r = estado.respuestas;
  $("paso").textContent = `Pregunta ${paso + 1} de ${PREGUNTAS.length}`;
  $("barra").style.width = `${((paso + 1) / PREGUNTAS.length) * 100}%`;
  $("t-pregunta").textContent = p.titulo;
  $("ayuda-pregunta").textContent = p.ayuda || "";
  $("error-pregunta").hidden = true;
  $("btn-atras").hidden = paso === 0;
  $("btn-siguiente").textContent = paso === PREGUNTAS.length - 1 ? "Ver mi perfil" : "Siguiente";
  const caja = $("opciones");
  caja.replaceChildren();

  if (p.tipo === "radio" || p.tipo === "check") {
    for (const [valor, texto] of p.opciones) {
      const id = `o-${p.id}-${valor}`;
      const input = el("input", { type: p.tipo === "radio" ? "radio" : "checkbox", name: p.id, id, value: valor });
      const marcado = p.tipo === "radio" ? r[p.id] === valor : (r[p.id] || []).includes(valor);
      input.checked = marcado;
      caja.append(el("label", { clase: "opcion", for: id }, input, el("span", { texto })));
    }
    return;
  }

  // Detalles del área + frase
  const d = (r.detalles = r.detalles || {});
  for (const c of DETALLES[r.area] || []) {
    const id = `d-${c.id}`;
    const bloque = el("div", { clase: "campo" }, el("label", { for: id, texto: c.etiqueta }));
    let control;
    if (c.tipo === "select") {
      control = el("select", { id, name: c.id });
      for (const [v, t] of c.opciones) control.append(el("option", { value: v, texto: t }));
      control.value = d[c.id] !== undefined ? String(d[c.id]) : c.opciones[0][0];
    } else {
      control = el("input", { id, name: c.id, type: "text", maxlength: "120", autocomplete: "off" });
      control.value = d[c.id] || "";
      if (c.ayuda) control.setAttribute("aria-describedby", id + "-ayuda");
    }
    bloque.append(control);
    if (c.ayuda) bloque.append(el("p", { clase: "ayuda", id: id + "-ayuda", texto: c.ayuda }));
    caja.append(bloque);
  }
  const fr = el("textarea", { id: "d-frase", name: "frase", maxlength: "200", rows: "3", "aria-describedby": "d-frase-ayuda" });
  fr.value = r.frase || "";
  caja.append(el("div", { clase: "campo" },
    el("label", { for: "d-frase", texto: "En una frase, ¿qué te pasa con esto? (opcional)" }), fr,
    el("p", { clase: "ayuda", id: "d-frase-ayuda", texto: "Máximo 200 caracteres. Por ejemplo: «Siempre acabamos pidiendo pizza»." })));
}

function leePregunta() {
  const p = PREGUNTAS[paso];
  const r = estado.respuestas;
  if (p.tipo === "radio") {
    const m = document.querySelector(`input[name="${p.id}"]:checked`);
    if (p.obligatoria && !m) return "Elige una opción para seguir.";
    if (m) {
      if (p.id === "area" && r.area !== m.value) r.detalles = {};
      r[p.id] = m.value;
    }
  } else if (p.tipo === "check") {
    const m = [...document.querySelectorAll(`input[name="${p.id}"]:checked`)].map((x) => x.value);
    if (m.length > p.max) return `Elige como máximo ${p.max}.`;
    r[p.id] = m;
  } else {
    r.detalles = {};
    for (const c of DETALLES[r.area] || []) {
      const v = $(`d-${c.id}`).value.trim();
      if (v !== "") r.detalles[c.id] = c.id === "comensales" ? Number(v) : v;
    }
    r.frase = $("d-frase").value.trim();
  }
  guardar();
  return "";
}

function calculaPerfil(r) {
  const b = r.bloqueos || [];
  if (b.includes("tiempo") || b.includes("olvido")) return "contrarreloj";
  if (b.includes("acuerdo")) return "diplomatico";
  if (r.estilo === "maximizar" || b.includes("miedo") || b.includes("opciones")) return "perfecto";
  if (b.includes("ideas")) return "sinideas";
  return "practico";
}

function terminaTest() {
  const r = estado.respuestas;
  const textos = [r.frase, ...Object.values(r.detalles || {}).filter((v) => typeof v === "string")];
  if (hayCrisis(...textos)) { ver("ayuda"); return; }
  estado.perfil = calculaPerfil(r);
  guardar();
  const p = PERFILES[estado.perfil];
  $("t-perfil").textContent = p.nombre;
  $("perfil-texto").textContent = p.texto;
  $("perfil-consejo").textContent = p.consejo;
  ver("perfil");
  metrica("test_fin");
}

// ---------- Turnstile (anti-bots) ----------

let colaTokens = Promise.resolve();

// Pide un token cada vez (son de un solo uso) y de uno en uno.
function token() {
  const p = colaTokens.then(tokenUno);
  colaTokens = p.catch(() => {});
  return p;
}

function tokenUno() {
  return new Promise((resolver, rechazar) => {
    if (!sitekey || !window.turnstile) { rechazar(new Error("robot")); return; }
    const reloj = setTimeout(() => { tsEspera = null; rechazar(new Error("robot")); }, 30000);
    tsEspera = {
      ok: (t) => { clearTimeout(reloj); resolver(t); },
      ko: () => { clearTimeout(reloj); rechazar(new Error("robot")); },
    };
    const avisa = (que, valor) => { const e = tsEspera; tsEspera = null; if (e) e[que](valor); };
    if (tsId === null) {
      tsId = window.turnstile.render("#ts", {
        sitekey, execution: "execute", appearance: "interaction-only", language: "es",
        callback: (t) => avisa("ok", t),
        "error-callback": () => avisa("ko"),
      });
    } else {
      window.turnstile.reset(tsId);
    }
    window.turnstile.execute(tsId);
  });
}

async function metrica(nombre) {
  try {
    const t = await token();
    await fetch("api/voto", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ metrica: nombre, token: t }) });
  } catch { /* las métricas nunca molestan a la persona */ }
}

// ---------- IA ----------

async function pide(tipo) {
  const r = estado.respuestas;
  const cuerpo = {
    tipo, area: r.area, perfil: estado.perfil || calculaPerfil(r),
    con: r.con || "", presupuesto: r.presupuesto || "", disponible: r.disponible || "", energia: r.energia || "",
    detalles: r.detalles || {}, frase: r.frase || "", evitar: tipo === "ahora" ? ultimoAhora.slice(0, 200) : "",
  };
  $("error-ia").hidden = true;
  $("cargando").hidden = false;
  $("cargando-texto").textContent = tipo === "plan" ? "Pensando tu plan… (unos segundos)" : "Decidiendo por ti…";
  $("acciones-resultado").hidden = true;
  try {
    cuerpo.token = await token();
    const resp = await fetch("api/decidir", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(cuerpo) });
    const datos = await resp.json().catch(() => ({ error: "ia" }));
    if (datos.crisis) { ver("ayuda"); return; }
    if (!resp.ok || datos.error) throw new Error(datos.error || "ia");
    if (typeof datos.quedan === "number") $("quedan").textContent = `Te quedan ${datos.quedan} propuestas hoy.`;
    if (tipo === "plan") {
      estado.ultimoPlan = { ...datos.resultado, area: r.area, fecha: new Date().toISOString().slice(0, 10) };
      guardar();
      pintaPlan(estado.ultimoPlan);
    } else {
      ultimoAhora = datos.resultado.decision;
      pintaAhora(datos.resultado);
    }
  } catch (e) {
    const clave = e && e.message in ERRORES ? e.message : (e instanceof TypeError ? "red" : "ia");
    $("error-ia").textContent = ERRORES[clave];
    $("error-ia").hidden = false;
  } finally {
    $("cargando").hidden = true;
    $("acciones-resultado").hidden = false;
  }
}

function avisoIA() {
  return el("p", { clase: "aviso-ia", texto: "🤖 Propuesta generada por IA. Puede equivocarse: revísala antes de hacerle caso." });
}

function pintaPlan(p) {
  const art = el("article", { "data-ai-generated": "true", clase: "plan" });
  art.append(avisoIA(), el("h1", { id: "t-resultado", texto: p.titulo }), el("p", { clase: "entrada", texto: p.resumen }));
  const ol = el("ol", { clase: "decisiones" });
  for (const d of p.decisiones) {
    ol.append(el("li", {}, el("strong", { texto: d.cuando }), el("span", { texto: d.decision }),
      d.porque ? el("small", { texto: d.porque }) : null));
  }
  art.append(el("h2", { texto: "Ya está decidido" }), ol);
  const ul = el("ul", { clase: "reglas" });
  for (const x of p.reglas) ul.append(el("li", { texto: x }));
  art.append(el("h2", { texto: "Tus 3 reglas para no volver a pensarlo" }), ul);
  if (p.lista && p.lista.length) {
    art.append(el("h2", { texto: p.area === "comidas" ? "Lista de la compra" : "Lo que necesitas" }));
    for (const g of p.lista) {
      const lu = el("ul", { clase: "lista" });
      for (const c of g.cosas) lu.append(el("li", { texto: c }));
      art.append(el("h3", { texto: g.grupo }), lu);
    }
  }
  if (p.area === "comidas") art.append(el("p", { clase: "nota", texto: "Revisa siempre las etiquetas si tienes alguna alergia. Esto no es consejo médico ni nutricional." }));
  $("resultado").replaceChildren(art);
  $("btn-otra").hidden = true;
  prepararValoracion();
}

function pintaAhora(a) {
  const art = el("article", { "data-ai-generated": "true", clase: "plan" });
  art.append(avisoIA(), el("h1", { id: "t-resultado", texto: a.decision }));
  const ol = el("ol", { clase: "pasos" });
  for (const x of a.pasos) ol.append(el("li", { texto: x }));
  art.append(el("h2", { texto: "Cómo hacerlo" }), ol,
    el("p", {}, el("strong", { texto: "Si no te convence: " }), el("span", { texto: a.alternativa })));
  $("resultado").replaceChildren(art);
  $("btn-otra").hidden = false;
  prepararValoracion();
  $("t-resultado").setAttribute("tabindex", "-1");
  $("t-resultado").focus();
}

function prepararValoracion() {
  $("valorar").hidden = false;
  $("gracias").hidden = true;
  for (const b of document.querySelectorAll(".btn-voto")) { b.disabled = false; b.removeAttribute("aria-pressed"); }
}

// ---------- tema claro / oscuro ----------

function temaEfectivo() {
  return estado.tema || (matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
}
function aplicaTema() {
  const t = temaEfectivo();
  document.documentElement.dataset.tema = t;
  const b = $("btn-tema");
  b.textContent = t === "oscuro" ? "☀️" : "🌙";
  b.setAttribute("aria-label", t === "oscuro" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  b.setAttribute("aria-pressed", String(t === "oscuro"));
}

// ---------- arranque ----------

document.addEventListener("DOMContentLoaded", async () => {
  aplicaTema();
  $("btn-tema").addEventListener("click", () => { estado.tema = temaEfectivo() === "oscuro" ? "claro" : "oscuro"; guardar(); aplicaTema(); });

  for (const b of document.querySelectorAll("[data-ir]")) {
    b.addEventListener("click", () => {
      const destino = b.dataset.ir;
      if (destino === "test") {
        if (!estado.respuestas.area) metrica("test_inicio");
        paso = 0; pintaPregunta();
      }
      ver(destino);
    });
  }

  $("form-test").addEventListener("submit", (e) => {
    e.preventDefault();
    const error = leePregunta();
    if (error) { $("error-pregunta").textContent = error; $("error-pregunta").hidden = false; return; }
    if (paso < PREGUNTAS.length - 1) { paso++; pintaPregunta(); $("t-pregunta").setAttribute("tabindex", "-1"); $("t-pregunta").focus(); }
    else terminaTest();
  });
  $("btn-atras").addEventListener("click", () => { leePregunta(); if (paso > 0) { paso--; pintaPregunta(); } });

  // Límite de 2 en las casillas: se avisa en vez de bloquear en silencio.
  $("opciones").addEventListener("change", (e) => {
    const p = PREGUNTAS[paso];
    if (p.tipo !== "check") return;
    const n = document.querySelectorAll(`input[name="${p.id}"]:checked`).length;
    if (n > p.max) { e.target.checked = false; $("error-pregunta").textContent = `Elige como máximo ${p.max}.`; $("error-pregunta").hidden = false; }
    else $("error-pregunta").hidden = true;
  });

  $("btn-plan").addEventListener("click", () => { $("resultado").replaceChildren(); $("valorar").hidden = true; ver("resultado"); pide("plan"); });
  $("btn-nuevo-plan").addEventListener("click", () => pide("plan"));
  $("btn-ahora").addEventListener("click", () => { ultimoAhora = ""; pide("ahora"); });
  $("btn-otra").addEventListener("click", () => pide("ahora"));

  for (const b of document.querySelectorAll(".btn-voto")) {
    b.addEventListener("click", () => {
      const grupo = b.parentElement;
      for (const x of grupo.querySelectorAll("button")) x.disabled = true;
      b.setAttribute("aria-pressed", "true");
      $("gracias").hidden = false;
      metrica(b.dataset.voto);
    });
  }

  $("btn-borrar").addEventListener("click", () => {
    if (!confirm("¿Borrar tus respuestas, tu perfil y tu plan de este dispositivo?")) return;
    try { localStorage.removeItem(CLAVE); } catch { /* nada que borrar */ }
    estado = { version: 1, respuestas: {} };
    $("resultado").replaceChildren();
    aplicaTema();
    ver("inicio");
  });

  $("hay-plan").hidden = !estado.ultimoPlan;
  if (estado.ultimoPlan) $("acciones-resultado").hidden = false;

  try {
    const c = await (await fetch("api/config")).json();
    sitekey = c.sitekey || "";
  } catch { sitekey = ""; }
});
