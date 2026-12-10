/* Ferreléctricos y Tornillos 1A · interacciones */
(function () {
  const WA = "573219083567"; // WhatsApp principal de los botones (321 908 3567). El secundario es el 311 592 8518
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Pantalla de carga ----------
     Muestra el logo y un flexómetro que se llena. Al terminar de cargar, salen
     herramientas disparadas y la pantalla se abre en dos como una puerta. */
  const loader = document.getElementById("loader");
  if (loader) {
    const HERRAMIENTAS = {
      llave: '<path d="M44 6a12 12 0 0 0-11 16L8 47a5 5 0 0 0 7 7l25-25a12 12 0 0 0 16-11l-7 7-7-2-2-7Z"/>',
      martillo: '<path d="M8 12h28l7 7v9H30l-4-4H8Z"/><path d="M26 26h8v30a4 4 0 0 1-8 0Z"/>',
      destornillador: '<rect x="25" y="2" width="14" height="24" rx="6"/><path d="M30 26h4v26l-2 8-2-8Z"/>',
      tornillo: '<path d="M20 4h24l4 9H16Z"/><path d="M27 13h10v37l-5 10-5-10Z"/><path d="M26 20l12 4M26 28l12 4M26 36l12 4M26 44l10 3" stroke="#1b1c1e" stroke-width="2.4"/>',
      tuerca: '<path fill-rule="evenodd" d="M32 4 56 18v28L32 60 8 46V18Zm0 17a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z"/>',
      engranaje: '<path fill-rule="evenodd" d="M28 2h8l1 8 6 3 6-5 6 6-5 6 3 6 8 1v8l-8 1-3 6 5 6-6 6-6-5-6 3-1 8h-8l-1-8-6-3-6 5-6-6 5-6-3-6-8-1v-8l8-1 3-6-5-6 6-6 6 5 6-3Zm4 20a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z"/>',
      alicate: '<path d="M22 4h6l4 22 4-22h6l-6 30 8 24a3 3 0 0 1-6 2l-6-20-6 20a3 3 0 0 1-6-2l8-24Z"/>',
      brocha: '<rect x="16" y="4" width="32" height="20" rx="3"/><rect x="20" y="24" width="24" height="7"/><path d="M28 31h8v25a4 4 0 0 1-8 0Z"/>'
    };
    const tipos = Object.keys(HERRAMIENTAS);
    const colores = ["#f26b1d", "#ffffff", "#f2c230", "#ff8a3d", "#c9cbd0"];
    const n = window.innerWidth < 600 ? 14 : 22;
    let html = "";
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + Math.random() * 0.4;
      const dist = Math.hypot(window.innerWidth, window.innerHeight) * (0.55 + Math.random() * 0.25);
      const style = [
        `--tx:${(Math.cos(ang) * dist).toFixed(0)}px`, `--ty:${(Math.sin(ang) * dist).toFixed(0)}px`,
        `--r:${((Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 540)).toFixed(0)}deg`,
        `--s:${(60 + Math.random() * 60).toFixed(0)}px`, `--d:${(Math.random() * 0.18).toFixed(2)}s`,
        `--c:${colores[i % colores.length]}`
      ].join(";");
      html += `<svg class="ld-tool" viewBox="0 0 64 64" style="${style}">${HERRAMIENTAS[tipos[i % tipos.length]]}</svg>`;
    }
    document.getElementById("ldTools").innerHTML = html;

    const fill = document.getElementById("ldFill");
    const pctEl = document.getElementById("ldPct");
    const MIN = reduceMotion() ? 500 : 2000; // tiempo mínimo para que alcance a verse el logo
    const t0 = performance.now();
    let pct = 0, cargo = document.readyState === "complete", listo = false;
    window.addEventListener("load", () => { cargo = true; });
    setTimeout(() => { cargo = true; }, 7000); // por si algo externo (mapa, letras) se demora

    const terminar = () => {
      listo = true;
      loader.classList.add("done");
      loader.setAttribute("aria-label", "Página cargada");
      setTimeout(() => document.documentElement.classList.remove("is-loading"), 450);
      setTimeout(() => loader.remove(), reduceMotion() ? 500 : 1700);
    };
    // Se usa setTimeout (no requestAnimationFrame) para que avance aunque la pestaña esté en segundo plano
    const avanzar = () => {
      if (listo) return;
      const tiempo = performance.now() - t0;
      const tope = cargo ? 100 : Math.min(92, (tiempo / MIN) * 92);
      pct += Math.max((tope - pct) * 0.12, cargo ? 1.5 : 0.2);
      pct = Math.min(pct, tope);
      fill.style.width = pct + "%";
      pctEl.textContent = Math.floor(pct);
      if (cargo && pct >= 100 && tiempo >= MIN) { setTimeout(terminar, 200); return; }
      setTimeout(avanzar, 30);
    };
    avanzar();
  }

  /* ---------- Categorías (tomadas del volante del local) ---------- */
  const categorias = [
    { nombre: "Eléctricos", img: "cat-electricos", desc: "Cables, interruptores, tomacorrientes, iluminación y más." },
    { nombre: "Plomería", img: "cat-plomeria", desc: "Tuberías, accesorios, llaves, sifones y repuestos de sanitario." },
    { nombre: "Herramientas", img: "cat-herramientas", desc: "Manuales y eléctricas para cada proyecto." },
    { nombre: "Tornillos y fijaciones", img: "cat-tornillos", desc: "Tornillos, tuercas, chazos y anclajes." },
    { nombre: "Pinturas", img: "cat-pinturas", desc: "Vinilos, aerosoles, thinner, brochas, rodillos y lijas." },
    { nombre: "Adhesivos y químicos", img: "cat-adhesivos", desc: "Siliconas, pegantes, limpiadores y más." },
    { nombre: "Seguridad y dotación", img: "cat-seguridad", desc: "Elementos de protección personal." },
    { nombre: "Discos y corte", img: "cat-discos", desc: "Discos de corte, desbaste y abrasivos." },
    { nombre: "Materiales de construcción", img: "cat-construccion", desc: "Cemento gris y blanco, arenas, yeso, granito y lonas." }
  ];

  const waLink = (texto) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(texto);

  /* ---------- Mensajes predeterminados de WhatsApp (editar aquí) ----------
     Los espacios después de ":" son para que el cliente los llene antes de enviar. */
  const SALUDO = "¡Hola, Ferreléctricos y Tornillos 1A! 👋";
  const MENSAJES = {
    consulta:
      `${SALUDO} Vi su página web y quiero hacer una consulta.\n\n` +
      `👤 Mi nombre es: \n` +
      `📝 Lo que necesito es: \n\n` +
      `¿Me pueden ayudar, por favor? ¡Muchas gracias!`,
    producto:
      `${SALUDO} Vi su página web y quiero saber si tienen este producto:\n\n` +
      `🔧 Producto: \n` +
      `📏 Medida, marca o referencia: \n` +
      `🔢 Cantidad: \n\n` +
      `¿Lo tienen disponible y cuál es el precio? ¡Muchas gracias!`,
    foto:
      `${SALUDO} Necesito un producto para mi obra. Les mando una foto para que me digan si lo tienen.\n\n` +
      `📝 Para qué lo necesito: \n` +
      `🔢 Cantidad: \n\n` +
      `¿Me confirman si lo tienen y cuánto cuesta? ¡Muchas gracias!`,
    categoria: (cat) =>
      `${SALUDO} Vi su página web y me interesan productos de *${cat}*.\n\n` +
      `🔧 Lo que busco: \n` +
      `📏 Medida, marca o referencia (si la sé): \n` +
      `🔢 Cantidad: \n\n` +
      `¿Qué opciones tienen y en qué precios? ¡Muchas gracias!`,
    item: (nombre) =>
      `${SALUDO} Vi su página web y quiero saber si tienen este producto:\n\n` +
      `🔧 Producto: ${nombre}\n` +
      `📏 Medida, marca o referencia: \n` +
      `🔢 Cantidad: \n\n` +
      `¿Lo tienen disponible y cuál es el precio? ¡Muchas gracias!`,
    pintura: (g, area, manos, color) =>
      `${SALUDO} Usé la calculadora de pintura de su página web y quiero cotizar pintura.\n\n` +
      `📐 Área a pintar: ${area} m² (${manos} ${manos === 1 ? "mano" : "manos"})\n` +
      `🪣 Me salen unos: ${g}\n` +
      `🎨 Color que tengo en mente: ${color}\n` +
      `🏷️ Tipo de pintura o marca (si la sé): \n\n` +
      `¿Me recomiendan qué pintura llevar y cuánto me cuesta? ¡Muchas gracias!`
  };
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(MENSAJES[a.dataset.wa]);
  });

  /* Las tarjetas de categorías se pintan más abajo, cuando ya está la lista de productos:
     si la categoría tiene productos, al tocarla se abre la ventana con todos ellos. */
  const cards = document.getElementById("cards");

  /* ---------- Lista para el buscador (sale del Word de productos y de las fotos del local) ----------
     n: nombre · c: categoría · m: marcas vistas en el local · k: otras palabras con que la gente lo busca */
  const productos = [
    // Eléctricos
    { n: "Tomacorrientes e interruptores", c: "Eléctricos", m: "ONIX, Mercury", k: "enchufe toma suiche switch apagador" },
    { n: "Bombillos LED", c: "Eléctricos", m: "Mercury, Sylvania", k: "bombilla foco luz iluminacion" },
    { n: "Paneles LED de 9, 12, 18 y 24 W (de incrustar y de sobreponer)", c: "Eléctricos", m: "Mercury", k: "lampara techo panel luz iluminacion 9w 12w 18w 24w incrustar sobreponer empotrar" },
    { n: "Panel LED de 6 W", c: "Eléctricos", m: "Zafiro", k: "lampara techo panel luz iluminacion 6w" },
    { n: "Sensores de presencia para bombillo", c: "Eléctricos", m: "Mercury", k: "sensor movimiento presencia personas" },
    { n: "Breakers enchufables de 15 a 40 amperios", c: "Eléctricos", m: "Duffer", k: "breaker breiker taco interruptor automatico tablero amperios enchufable" },
    { n: "Breakers de 15 a 50 amperios", c: "Eléctricos", m: "Luminet", k: "breaker breiker taco interruptor automatico tablero amperios" },
    { n: "Tableros de tacos de 2, 3, 4 y 6 puestos", c: "Eléctricos", k: "tablero caja breakers tacos circuitos puestos" },
    { n: "Cable dúplex número 10, 12 y 14", c: "Eléctricos", k: "cable duplex alambre electrico calibre awg 10 12 14 metro" },
    { n: "Clavijas eléctricas", c: "Eléctricos", k: "clavija enchufe macho" },
    { n: "Portalámparas (portabombillos)", c: "Eléctricos", k: "portalampara portabombillo roseta plafon socket" },
    { n: "Extensiones eléctricas de 2, 3, 5 y 8 metros", c: "Eléctricos", k: "extension alargue cable metros" },
    { n: "Multitomas de 3 servicios", c: "Eléctricos", m: "Osblack", k: "multitoma regleta tomas" },
    { n: "Multitomas de 6 servicios", c: "Eléctricos", m: "Titanium, Mercury, ONIX", k: "multitoma regleta tomas" },
    { n: "Cajas eléctricas plásticas (octagonales, rectangulares y cuadradas)", c: "Eléctricos", k: "caja 2x4 4x4 octagonal empotrar" },
    { n: "Cinta aislante de colores", c: "Eléctricos", m: "Cellux", k: "cinta aislar colores" },
    { n: "Cinta aislante negra de 5 y 15 metros", c: "Eléctricos", k: "cinta negra aislar" },
    { n: "Cinta aislante negra 3M", c: "Eléctricos", m: "3M", k: "cinta negra aislar" },
    { n: "Antena TDT de 3 metros", c: "Eléctricos", m: "Sodi", k: "antena tv television digital tdt" },
    { n: "Alambre de cobre esmaltado", c: "Eléctricos", k: "alambre cobre bobina" },
    { n: "Amarres plásticos de 15 a 40 cm", c: "Eléctricos", m: "Solar", k: "cable ties correas abrazadera plastica sujetador" },
    { n: "Timbre inalámbrico", c: "Eléctricos", k: "timbre puerta" },

    // Pinturas y aplicación
    { n: "Vinilos", c: "Pinturas", m: "ICO, Pinturas Super, 1A Acabados", k: "pintura vinilo galon cunete pared" },
    { n: "Aerosoles de colores", c: "Pinturas", m: "Ultra Color", k: "spray aerosol pintura" },
    { n: "Thinner por botella y por galón", c: "Pinturas", k: "thinner tiner diluyente disolvente galon botella" },
    { n: "Rodillos de 1, 2, 3, 4, 5, 6 y 9 pulgadas", c: "Pinturas", m: "Caribe", k: "rodillo pintar pulgadas" },
    { n: "Rodillos de espuma de 9 pulgadas", c: "Pinturas", k: "rodillo espuma pintar" },
    { n: "Brochas de ½ a 5 pulgadas", c: "Pinturas", k: "brocha pincel pintar pulgadas" },
    { n: "Lijas", c: "Pinturas", m: "Omega, Abracol", k: "lija agua lijar" },

    // Pegantes, estucos e impermeabilizantes
    { n: "Estuco plástico Pintubón en galón, cuarto y octavo", c: "Adhesivos y químicos", m: "Pintubón", k: "estuco plastico resanar pared galon cuarto octavo pintubon" },
    { n: "Estuco plástico Supermastik en galón y cuarto", c: "Adhesivos y químicos", m: "Supermastik", k: "estuco plastico resanar pared galon cuarto" },
    { n: "Estuco plástico Textuco", c: "Adhesivos y químicos", m: "Corona", k: "estuco textuco resanar" },
    { n: "Pegante para cerámica con látex Pintubón de 25 kg", c: "Adhesivos y químicos", m: "Pintubón", k: "pegante ceramica baldosa enchape bulto pegacor latex 25 kilos" },
    { n: "Adhesivo de montaje PU Montaje", c: "Adhesivos y químicos", k: "pu montaje adhesivo pegante construccion poliuretano" },
    { n: "Kit Express con activador para madera", c: "Adhesivos y químicos", m: "Afix", k: "kit express activador madera pegante instantaneo" },
    { n: "Zincafix: masilla para tejas, tanques, canales y zinc", c: "Adhesivos y químicos", k: "zincafix masilla teja tanque canal zinc gotera impermeabilizante" },
    { n: "Eternifix para tejas, tanques, canales, bajantes y más", c: "Adhesivos y químicos", k: "eternifix teja tanque canal bajante asfalto vidrio fibrocemento concreto plastico gotera impermeabilizante sellante" },
    { n: "Espuma expansiva", c: "Adhesivos y químicos", m: "Afix", k: "espuma expansiva poliuretano rellenar" },
    { n: "Siliconas", c: "Adhesivos y químicos", m: "Sintesolda, Afix", k: "silicona sellar" },
    { n: "Siliconas en barra delgada y gruesa", c: "Adhesivos y químicos", k: "silicona barra barrita pistola caliente" },
    { n: "Silicona para carro con olor a uva, limón y mora", c: "Adhesivos y químicos", k: "silicona carro auto tablero brillo olor uva limon mora" },
    { n: "Pegantes epóxicos", c: "Adhesivos y químicos", m: "Sintesolda", k: "pegante epoxico soldadura fria" },
    { n: "Sintesolda para altas temperaturas", c: "Adhesivos y químicos", m: "Sintesolda", k: "soldadura fria epoxico alta temperatura calor" },
    { n: "Pegante para madera Carpincol MR-60 de 250 g, 500 g y 1 kg", c: "Adhesivos y químicos", m: "Afix", k: "colbon pegante madera carpinteria kilo" },
    { n: "Pegante Boxer Evolución de 90, 190, 375 y 750 ml", c: "Adhesivos y químicos", m: "Boxer", k: "boxer pegante contacto adhesivo" },
    { n: "Pegante G&D de 60, 120 y 375 cc", c: "Adhesivos y químicos", m: "G&D", k: "pegante adhesivo gyd gd" },
    { n: "Soldadura y limpiador para PVC", c: "Adhesivos y químicos", m: "Gerfor", k: "pegante pvc tubo soldadura limpiador" },
    { n: "Lubricante para unión mecánica de tubos PVC", c: "Adhesivos y químicos", k: "lubricante union mecanica tubo pvc accesorios" },
    { n: "Sellante para conexiones de gas (Gastop)", c: "Adhesivos y químicos", m: "Unifix", k: "gas sellante teflon" },
    { n: "Destapa cañerías Diablo Rojo 350 g", c: "Adhesivos y químicos", m: "Diablo Rojo", k: "destapador desague tapado canerias lavaplatos sifon cano" },
    { n: "Creolina concentrada Formax de 250 cc", c: "Adhesivos y químicos", m: "Formax", k: "creolina desinfectante" },
    { n: "Aceite 3 en 1 en spray y en gotero", c: "Adhesivos y químicos", k: "aceite 3en1 lubricante spray gotero bisagra" },

    // Cintas y señalización
    { n: "Cinta de seguridad \"No pase\" de 100 y 500 metros", c: "Seguridad y dotación", k: "cinta peligro precaucion no pase senalizacion" },
    { n: "Cinta tapagoteras de 10, 15 y 20 cm × 5 m", c: "Adhesivos y químicos", k: "cinta tapagoteras gotera techo teja impermeabilizante" },
    { n: "Cinta transparente", c: "Otros", k: "cinta transparente pegante empaque" },
    { n: "Cinta de enmascarar de 40 y 100 metros", c: "Pinturas", k: "cinta enmascarar masking pintor papel" },
    { n: "Cinta de fibra de vidrio para drywall", c: "Materiales de construcción", k: "cinta malla fibra vidrio drywall junta" },
    { n: "Cinta de teflón grande y pequeña", c: "Plomería", k: "teflon cinta rosca tubo" },
    { n: "Cinta de teflón para gas", c: "Plomería", k: "teflon gas amarillo rosca" },

    // Herramientas
    { n: "Taladro inalámbrico de 12 V", c: "Herramientas", m: "Total", k: "taladro atornillador bateria" },
    { n: "Remachadoras", c: "Herramientas", m: "Total", k: "remachadora remaches" },
    { n: "Cautín de 40 W con mango de madera", c: "Herramientas", m: "Harbor", k: "soldar estano cautin" },
    { n: "Cautín con mango de caucho", c: "Herramientas", m: "Osblack", k: "soldar estano cautin" },
    { n: "Estaño con pomada", c: "Herramientas", k: "estano soldadura pomada soldar cautin" },
    { n: "Soldadura eléctrica 6013 y 6011", c: "Herramientas", k: "soldadura electrodo varilla 6013 6011 soldar equipo" },
    { n: "Extractor de tornillos", c: "Herramientas", k: "extractor tornillo barrido sacar" },
    { n: "Llave para taladro", c: "Herramientas", k: "llave mandril broquero taladro" },
    { n: "Brocas", c: "Herramientas", m: "Irwin", k: "broca taladro concreto madera metal" },
    { n: "Alicates encauchetados", c: "Herramientas", k: "alicate pinza encauchetado amarillo electricista" },
    { n: "Hombre solo encauchetado", c: "Herramientas", k: "hombre solo alicate presion grip" },
    { n: "Pinzas cortavidrios", c: "Herramientas", k: "pinza cortavidrio vidrio cortar" },
    { n: "Llaves mixtas del número 6 al 16", c: "Herramientas", k: "llave mixta combinada boca estrella milimetros" },
    { n: "Llaves Bristol", c: "Herramientas", k: "llave bristol allen hexagonal" },
    { n: "Llave expansiva encauchetada", c: "Herramientas", k: "perica llave inglesa ajustable expansiva" },
    { n: "Martillos", c: "Herramientas", m: "Herragro", k: "martillo" },
    { n: "Marcos de segueta", c: "Herramientas", m: "Total, Truper", k: "segueta sierra cortar metal marco arco" },
    { n: "Hojas de segueta", c: "Herramientas", k: "hoja segueta repuesto sierra" },
    { n: "Limas metálicas", c: "Herramientas", k: "lima metal limar" },
    { n: "Peinillas", c: "Herramientas", k: "peinilla machete" },
    { n: "Bisturí industrial", c: "Herramientas", k: "bisturi cuchilla cortador exacto" },
    { n: "Cepillos de alambre", c: "Herramientas", k: "cepillo alambre oxido" },
    { n: "Espátulas metálicas y plásticas", c: "Herramientas", m: "Solar", k: "espatula plastica" },
    { n: "Cortatubos", c: "Herramientas", m: "Fonton", k: "cortatubos cortar tubo" },
    { n: "Sonda sanitaria manual", c: "Herramientas", m: "Caseli", k: "sonda destapar desague tapado sanitario" },
    { n: "Pistola para silicona", c: "Herramientas", m: "Caseli", k: "pistola silicona" },
    { n: "Tiralíneas y separadores de baldosa", c: "Herramientas", m: "Globy", k: "crucetas baldosa ceramica enchape tiralineas" },
    { n: "Flexómetros de 3, 5 y 8 metros", c: "Herramientas", k: "flexometro metro medir cinta metrica decametro" },
    { n: "Niveles", c: "Herramientas", m: "Bellota", k: "nivel burbuja" },
    { n: "Destornillador USA de doble función", c: "Herramientas", k: "destornillador atornillador doble estrella pala estria" },
    { n: "Destornilladores de estrella y de pala", c: "Herramientas", k: "destornillador atornillador estrella pala estria plano phillips" },
    { n: "Palustres con mango de madera, de 6 a 9 pulgadas", c: "Herramientas", k: "palustre llana obra pega madera" },
    { n: "Palustres con mango plástico, de 6 a 9 pulgadas", c: "Herramientas", k: "palustre llana obra pega plastico" },
    { n: "Juego de herramientas para jardín", c: "Herramientas", k: "jardin jardineria pala rastrillo" },

    // Accesorios para puertas y baños
    { n: "Chapas", c: "Herramientas", m: "Inafer", k: "chapa cerradura puerta" },
    { n: "Cerraduras de pomo", c: "Herramientas", m: "Segurex", k: "chapa cerradura pomo puerta" },
    { n: "Candados pequeños, medianos y grandes", c: "Herramientas", k: "candado seguridad cerrajeria" },
    { n: "Topes para puerta dorados y plateados", c: "Tornillos y fijaciones", k: "tope puerta pared" },
    { n: "Soporte para papel higiénico", c: "Plomería", k: "soporte papel higienico bano rollo" },

    // Discos y corte
    { n: "Discos de corte", c: "Discos y corte", m: "Abracol, DeWalt", k: "disco pulidora cortar metal" },
    { n: "Discos de desbaste", c: "Discos y corte", m: "Abracol, Globy", k: "disco pulidora desbaste" },
    { n: "Discos flap grano 60, 80 y 120", c: "Discos y corte", k: "disco flap lija pulidora grano" },
    { n: "Discos para concreto continuos y segmentados", c: "Discos y corte", k: "disco diamantado concreto ceramica continuo segmentado" },
    { n: "Discos de sierra para madera de 4½ y 7 pulgadas", c: "Discos y corte", k: "disco sierra madera" },
    { n: "Bonete para pulir", c: "Discos y corte", k: "bonete pulir brillar" },

    // Seguridad industrial
    { n: "Guantes de trabajo", c: "Seguridad y dotación", m: "Elastcol, Thor, Solar, Mega Plus", k: "guante proteccion manos" },
    { n: "Guantes tipo ingeniero sencillos y reforzados", c: "Seguridad y dotación", k: "guante ingeniero vaqueta cuero" },
    { n: "Guantes de carnaza largos y cortos", c: "Seguridad y dotación", k: "guante carnaza cuero soldador" },
    { n: "Gafas de seguridad negras y transparentes", c: "Seguridad y dotación", k: "gafas monogafas lentes proteccion ojos" },
    { n: "Protectores auditivos (tapaoídos)", c: "Seguridad y dotación", k: "tapaoidos tapa oidos protector auditivo ruido" },

    // Plomería y accesorios sanitarios
    { n: "Llaves de lavamanos y de lavaplatos", c: "Plomería", m: "Grival", k: "grifo llave lavaplatos lavamanos griferia" },
    { n: "Mezcladores para lavamanos y lavaplatos", c: "Plomería", k: "mezclador grifo llave agua caliente fria" },
    { n: "Grifería flexible de cocina", c: "Plomería", m: "Dura Pro", k: "grifo cocina flexible lavaplatos" },
    { n: "Sifones para lavaplatos y lavamanos (plásticos y metálicos)", c: "Plomería", m: "Rioplast, Unifer", k: "sifon desague lavaplatos lavamanos" },
    { n: "Sifón doble", c: "Plomería", m: "Caudal", k: "sifon doble lavaplatos caudal" },
    { n: "Duchas y regaderas", c: "Plomería", m: "Acoples Cárdenas", k: "ducha regadera bano" },
    { n: "Duchas eléctricas", c: "Plomería", m: "Boccherini", k: "ducha electrica agua caliente" },
    { n: "Mangueras y acoples para lavamanos y lavaplatos", c: "Plomería", k: "manguera acople flexible lavamanos lavaplatos conexion" },
    { n: "Manguera para lavadora", c: "Plomería", k: "manguera lavadora" },
    { n: "Ye para lavadora galvanizada y plástica", c: "Plomería", k: "ye yee lavadora llave doble" },
    { n: "Manguera de gas completa con accesorios", c: "Plomería", k: "manguera gas estufa pipeta" },
    { n: "Manguera amarilla para gas por metros", c: "Plomería", k: "manguera gas amarilla metro" },
    { n: "Manguera transparente de nivel de ¼ de pulgada", c: "Plomería", k: "manguera transparente nivel" },
    { n: "Manguera verde corrugada", c: "Plomería", k: "manguera corrugada verde" },
    { n: "Llaves de jardín metálicas y plásticas", c: "Plomería", k: "llave jardin manguera grifo" },
    { n: "Llaves de paso de ½, ¾ y 1 pulgada (roscadas y lisas)", c: "Plomería", m: "Gerfor", k: "llave paso registro valvula pulgada roscada lisa" },
    { n: "Válvulas de agua y para tanque", c: "Plomería", k: "valvula agua tanque flotador" },
    { n: "Accesorios de baño y tapa de asiento", c: "Plomería", m: "Rioplast", k: "tapa inodoro asiento sanitario bano" },
    { n: "Repuestos para sanitario: manija, flapper, flotador, Agua Stop y árboles de entrada y salida", c: "Plomería", m: "Grival", k: "sapo flapper flotador manija tanque inodoro sanitario taza arbol entrada salida agua stop repuesto" },
    { n: "Tornillos para tapa de sanitario y agarraderas para lavamanos", c: "Plomería", k: "tornillo tapa sanitario inodoro agarradera lavamanos chazo" },
    { n: "Accesorios PVC de presión de ½, ¾ y 1 pulgada", c: "Plomería", k: "pvc presion codo semicodo adaptador macho hembra union tapon liso roscado tee pulgada" },
    { n: "Tubería y accesorios sanitarios de 1½ a 4 pulgadas (semipesada y pesada)", c: "Plomería", k: "tubo tuberia sanitaria amarillo codo yee tee desague pvc pesada semipesada pulgadas" },
    { n: "Tubería conduit pesada y semipesada de ½ y ¾ de pulgada", c: "Eléctricos", k: "conduit tubo pvc electrico cable pesada semipesada" },

    // Tornillería y fijaciones
    { n: "Chazos expansivos (pernos de anclaje)", c: "Tornillos y fijaciones", k: "chazo expansivo anclaje perno concreto" },
    { n: "Chazos plásticos", c: "Tornillos y fijaciones", k: "chazo plastico taco muro" },
    { n: "Tornillos hexagonales, pernos y tuercas", c: "Tornillos y fijaciones", k: "tornillo perno tuerca hexagonal" },
    { n: "Tuercas de seguridad", c: "Tornillos y fijaciones", k: "tuerca seguridad nylon" },
    { n: "Arandelas (guasas)", c: "Tornillos y fijaciones", k: "arandela guasa" },
    { n: "Tornillería punta broca", c: "Tornillos y fijaciones", k: "tornillo punta broca autoperforante lamina" },
    { n: "Tornillos Bristol", c: "Tornillos y fijaciones", k: "tornillo bristol allen" },
    { n: "Tornillos flange", c: "Tornillos y fijaciones", k: "tornillo flange brida" },
    { n: "Tornillería para drywall", c: "Tornillos y fijaciones", k: "tornillo drywall superboard" },
    { n: "Remaches", c: "Tornillos y fijaciones", m: "C.A. Mejía & Cía", k: "remache ciego pop" },
    { n: "Clavos de acero", c: "Tornillos y fijaciones", m: "C.A. Mejía & Cía", k: "clavo acero" },
    { n: "Puntillas por libra para madera y aceradas para concreto", c: "Tornillos y fijaciones", m: "Puma", k: "puntilla clavo libra acerada concreto madera" },
    { n: "Grapas metálicas de una y dos alas de ½, ¾ y 1 pulgada", c: "Tornillos y fijaciones", m: "El Caballo", k: "grapa metalica ala tubo cable" },
    { n: "Ganchos para teja y amarres para teja metálica", c: "Tornillos y fijaciones", k: "gancho teja amarre techo eternit metalica" },
    { n: "Armellas pequeñas y grandes, cerradas y abiertas", c: "Tornillos y fijaciones", k: "armella gancho ojo cancamo" },
    { n: "Escuadras de ½, 2 y 3 pulgadas", c: "Tornillos y fijaciones", k: "escuadra repisa soporte angulo" },
    { n: "Bisagras normales y tipo omega", c: "Tornillos y fijaciones", k: "bisagra omega puerta mueble" },
    { n: "Abrazaderas metálicas Titan de ½, ¾ y 2 pulgadas", c: "Tornillos y fijaciones", m: "Titan", k: "abrazadera grapa tubo manguera" },
    { n: "Portacandados y pasadores", c: "Tornillos y fijaciones", m: "C.A. Mejía & Cía", k: "portacandado pasador" },

    // Cables, alambres y cuerdas
    { n: "Alambre galvanizado calibre 6, 18 y 20", c: "Tornillos y fijaciones", k: "alambre galvanizado amarrar calibre" },
    { n: "Nylon transparente y verde", c: "Otros", k: "nylon nailon hilo pesca" },
    { n: "Cuerda o lazo de ⅜ de pulgada", c: "Otros", k: "cuerda lazo soga" },
    { n: "Cuerda roja y blanca", c: "Otros", k: "cuerda lazo soga" },
    { n: "Cabuya verde de cosecha", c: "Otros", k: "cabuya pita fique cosecha" },

    // Materiales de construcción
    { n: "Cemento gris", c: "Materiales de construcción", k: "cemento gris bulto obra" },
    { n: "Cemento blanco", c: "Materiales de construcción", k: "cemento blanco boquilla" },
    { n: "Yeso por kilos", c: "Materiales de construcción", k: "yeso kilo" },
    { n: "Granito blanco y gris", c: "Materiales de construcción", k: "granito marmol piso" },
    { n: "Arena y arena de pañete", c: "Materiales de construcción", k: "arena panete revoque obra" },
    { n: "Lonas para escombros", c: "Materiales de construcción", k: "lona costal saco escombro" }
  ];

  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const raiz = (w) => (w.length > 4 ? w.replace(/(es|s)$/, "") : w);
  productos.forEach((p) => { p.h = norm(`${p.n} ${p.c} ${p.m || ""} ${p.k || ""}`); });

  /* ---------- Cuántos quedan de cada producto (sale del Google Sheets) ----------
     Enlace .csv de la pestaña "Página web" de la hoja "Inventario y ventas"
     (Archivo > Compartir > Publicar en la Web). Si está vacío, no se muestra cantidad. */
  const HOJA_INVENTARIO = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRVrYqVp89U_VpR1USo5PIUsJcQ2c2OPugl8ABKqRReeOW_6TpTap4fgRapOm5HmYnnj4IOes9G3JO1/pub?gid=5&single=true&output=csv";
  const stock = new Map(); // nombre del producto (normalizado) -> { n: cuántos quedan, e: estado }
  const leerCSV = (txt) => {
    const filas = []; let fila = [], campo = "", comillas = false;
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      if (comillas) {
        if (ch === '"' && txt[i + 1] === '"') { campo += '"'; i++; }
        else if (ch === '"') comillas = false;
        else campo += ch;
      } else if (ch === '"') comillas = true;
      else if (ch === ",") { fila.push(campo); campo = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && txt[i + 1] === "\n") i++;
        fila.push(campo); filas.push(fila); fila = []; campo = "";
      } else campo += ch;
    }
    if (campo || fila.length) { fila.push(campo); filas.push(fila); }
    return filas;
  };
  const quedan = (p) => {
    const s = stock.get(norm(p.n));
    if (!s) return "";
    if (s.e === "Agotado" || s.n <= 0) return `<b class="stock agotado">Agotado</b>`;
    if (s.e === "Últimas unidades") return `<b class="stock pocas">¡Últimas ${s.n}!</b>`;
    return `<b class="stock">Quedan ${s.n}</b>`;
  };
  if (HOJA_INVENTARIO) {
    fetch(HOJA_INVENTARIO, { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((txt) => {
        leerCSV(txt).slice(1).forEach(([nombre, cant, estado]) => {
          const n = parseInt(String(cant).replace(/\D/g, ""), 10) * (String(cant).trim().startsWith("-") ? -1 : 1);
          if (nombre && cant !== "" && !isNaN(n)) stock.set(norm(nombre.trim()), { n, e: (estado || "").trim() });
        });
        document.dispatchEvent(new Event("stock-listo"));
      })
      .catch(() => {}); // si la hoja no responde, la página sigue igual, sin cantidades
  }

  const q = document.getElementById("q");
  const results = document.getElementById("searchResults");
  const count = document.getElementById("searchCount");
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const buscar = () => {
    const texto = q.value.trim();
    const words = norm(texto).split(/\s+/).filter(Boolean).map(raiz);
    if (!words.length) { results.innerHTML = ""; count.textContent = ""; return; }
    const hits = productos
      .filter((p) => words.every((w) => p.h.includes(w)))
      .sort((a, b) => (norm(b.n).startsWith(words[0]) ? 1 : 0) - (norm(a.n).startsWith(words[0]) ? 1 : 0));
    count.textContent = hits.length ? hits.length + (hits.length === 1 ? " resultado" : " resultados") : "";
    if (!hits.length) {
      results.innerHTML = `<li class="sr-empty"><div><strong>No lo vemos en la lista</strong><span>Pero puede que lo tengamos. Pregúntanos y te decimos.</span></div>
        <a class="btn btn-sm btn-orange" target="_blank" rel="noopener" href="${waLink(MENSAJES.item(texto))}">Preguntar por "${esc(texto)}"</a></li>`;
      return;
    }
    results.innerHTML = hits.slice(0, 8).map((p, i) => `
      <li style="--d:${i * 45}ms"><div><strong>${p.n}</strong><span>${p.c}${p.m ? " · " + p.m : ""}</span>${quedan(p)}</div>
        <a class="sr-ask" target="_blank" rel="noopener" href="${waLink(MENSAJES.item(p.n))}">Preguntar</a></li>`).join("") +
      (hits.length > 8 ? `<li class="sr-more">Y ${hits.length - 8} más… escribe una palabra más para afinar.</li>` : "");
  };
  if (q) {
    q.addEventListener("input", buscar);
    document.addEventListener("stock-listo", () => { if (q.value.trim()) buscar(); });
    const tags = ["Broca", "Silicona", "Bombillo", "Chazo", "Tubo PVC", "Destapa cañerías", "Guantes", "Disco"];
    const tagBox = document.getElementById("searchTags");
    tagBox.innerHTML = tags.map((t) => `<button type="button" class="chip">${t}</button>`).join("");
    tagBox.addEventListener("click", (e) => {
      if (!e.target.classList.contains("chip")) return;
      q.value = e.target.textContent; buscar(); q.focus();
    });
    // El texto de ejemplo del buscador se va escribiendo solo
    if (!reduceMotion()) {
      const ej = ["broca para concreto", "silicona", "bombillo LED", "chazo expansivo", "destapa cañerías", "disco de corte"];
      let i = 0, j = 0, borrando = false;
      const typer = () => {
        if (document.activeElement === q || q.value) { setTimeout(typer, 1500); return; }
        const w = ej[i];
        j += borrando ? -1 : 1;
        q.placeholder = "Ej: " + w.slice(0, j) + (j < w.length ? "|" : "");
        let wait = borrando ? 40 : 85;
        if (!borrando && j === w.length) { borrando = true; wait = 1600; }
        else if (borrando && j === 0) { borrando = false; i = (i + 1) % ej.length; wait = 300; }
        setTimeout(typer, wait);
      };
      setTimeout(typer, 2000);
    }
  }

  /* ---------- Tarjetas de categorías ---------- */
  if (cards) {
    cards.innerHTML = categorias.map((c, i) => {
      const n = productos.filter((p) => p.c === c.nombre).length;
      const dentro = `
        <div class="card-img"><img src="img/${c.img}.jpg" alt="${c.nombre}" loading="lazy"></div>
        <div class="card-body">
          <span class="card-num">${String(i + 1).padStart(2, "0")}</span>
          <h3>${c.nombre}</h3>
          <p>${c.desc}</p>
          <span class="card-link">${n ? `Ver ${n} productos` : "Preguntar"}</span>
        </div>`;
      const estilo = `style="transition-delay:${(i % 5) * 70}ms"`;
      return n
        ? `<button type="button" class="card reveal" data-i="${i}" ${estilo}>${dentro}</button>`
        : `<a class="card reveal" ${estilo} target="_blank" rel="noopener" href="${waLink(MENSAJES.categoria(c.nombre))}">${dentro}</a>`;
    }).join("");
  }

  /* ---------- Foto de cada producto (carpeta img/inv) ----------
     Se escoge por el nombre del producto: la primera regla que coincide gana.
     Si ninguna coincide, sale un dibujo de herramienta. Para cambiar una foto,
     reemplaza el archivo img/inv/<nombre>.jpg por otro con el mismo nombre. */
  const FOTOS = [
    /* Primero, las fotos propias de productos parecidos (para que ninguna se repita) */
    [/panel led de 6/, "panel_6w"], [/sensores de presencia/, "sensor"], [/breakers de 15/, "breaker_amp"],
    [/portabombillos/, "portabombillo"], [/multitomas de 6/, "multitoma6"], [/cinta aislante negra de 5/, "cinta_aislante5"],
    [/cinta aislante negra 3m/, "cinta_3m"], [/rodillos de espuma/, "rodillo_espuma"], [/estuco plastico supermastik/, "estuco_galon"],
    [/textuco/, "estuco_textuco"], [/zincafix/, "zincafix"], [/eternifix/, "eternifix"], [/^siliconas$/, "siliconas"],
    [/silicona para carro/, "silicona_carro"], [/pegantes epoxicos/, "pegante_epoxico"], [/sintesolda/, "sintesolda"],
    [/pegante g&d/, "pegante_gd"], [/soldadura y limpiador/, "soldadura_pvc"], [/lubricante para union/, "lubricante_pvc"],
    [/gastop/, "gastop"], [/^cinta transparente/, "cinta_transparente"], [/cinta de enmascarar de 40/, "cinta_masking"],
    [/fibra de vidrio para drywall/, "cinta_drywall"], [/teflon para gas/, "teflon_gas"], [/teflon grande/, "teflon"],
    [/cautin con mango/, "cautin_mango"], [/^brocas$/, "brocas_set"], [/cortavidrios/, "cortavidrio"], [/hojas de segueta/, "hojas_segueta"],
    [/cepillos de alambre/, "cepillo_alambre"], [/pistola para silicona/, "pistola_calafateo"], [/^niveles$/, "niveles"],
    [/destornilladores de estrella/, "destornillador_set"], [/palustres con mango de madera/, "palustre_madera"],
    [/palustres con mango plastico/, "palustre_plastico"], [/cerraduras de pomo/, "cerradura_pomo"], [/topes para puerta/, "tope_puerta"],
    [/discos de desbaste/, "disco_desbaste"], [/discos flap grano/, "disco_flap2"], [/discos para concreto/, "disco_concreto"],
    [/tipo ingeniero/, "guante_ingeniero"], [/carnaza/, "guante_carnaza"], [/mezcladores para/, "mezclador"],
    [/griferia flexible/, "griferia_flexible"], [/sifones para lavaplatos/, "sifon_lavaplatos"], [/sifon doble/, "sifon_doble"],
    [/duchas electricas/, "ducha_electrica"], [/manguera para lavadora/, "manguera_lavadora"], [/ye para lavadora/, "ye_lavadora"],
    [/manguera de gas completa/, "manguera_gas"], [/manguera amarilla/, "manguera_amarilla"], [/manguera transparente/, "manguera_transparente"],
    [/manguera verde/, "manguera_verde"], [/llaves de jardin/, "llave_jardin"], [/valvulas de agua/, "valvula"],
    [/repuestos para sanitario/, "repuestos_sanitario"], [/tornillos para tapa de sanitario/, "agarradera"], [/chazos plasticos/, "chazo_plastico"],
    [/tuercas de seguridad/, "tuerca_seguridad"], [/punta broca/, "punta_broca"], [/tornillos bristol/, "tornillo_bristol"],
    [/tornillos flange/, "tornillo_flange"], [/tornilleria para drywall/, "tornillo_drywall"], [/^remaches$/, "remaches"],
    [/puntillas por libra/, "puntillas"], [/armellas pequenas/, "armellas"], [/portacandados/, "portacandado"],
    [/cuerda roja/, "cuerda_roja"], [/cemento gris/, "cemento_gris"], [/cemento blanco/, "cemento_blanco"],
    /* Después, las reglas generales */
    [/manguera|acoples|ye para lavadora/, "manguera"], [/conduit/, "conduit"], [/tuberia/, "tubo_pvc"],
    [/tablero/, "tablero"], [/cable duplex/, "cable"], [/breaker/, "breaker"], [/tomacorriente/, "tomacorriente"],
    [/panel(es)? led/, "panel"], [/bombillo|sensor/, "bombillo"], [/clavija/, "clavija"],
    [/extension/, "extension"], [/multitoma/, "multitoma"], [/cajas electricas/, "cajaelec"], [/cinta aislante/, "cinta_aislante"],
    [/antena/, "antena"], [/cobre/, "alambre_cobre"], [/amarres plasticos/, "amarres"], [/timbre/, "timbre"],
    [/vinilo/, "vinilo"], [/silicona para carro/, "aerosol"], [/aerosol/, "aerosol"], [/thinner/, "thinner"], [/rodillo/, "rodillo"],
    [/brocha/, "brocha"], [/lija/, "lija"], [/estuco/, "estuco"], [/ceramica|cemento/, "cemento"],
    [/no pase/, "cinta_peligro"], [/tapagoteras|enmascarar|cinta transparente|fibra de vidrio|teflon/, "cinta_enmascarar"],
    [/espuma/, "espuma"], [/siliconas? en barra/, "silicona_barra"], [/pu montaje|zincafix|eternifix|gastop|silicona/, "tubo_sellante"],
    [/epoxico|sintesolda|kit express/, "epoxico"], [/carpincol/, "pegante_madera"],
    [/boxer|g&d|soldadura y limpiador|lubricante/, "contacto"], [/destapa/, "destapa"], [/creolina/, "creolina"], [/aceite/, "aceite"],
    [/soldadura electrica/, "electrodo"], [/taladro inalambrico/, "taladro"], [/llave para taladro|^brocas/, "brocas"],
    [/remach/, "remachadora"], [/cautin/, "cautin"], [/estano/, "estano"], [/hombre solo/, "hombresolo"],
    [/alicate|cortavidrio/, "alicate"], [/llaves mixtas/, "llave_mixta"], [/llaves bristol/, "bristol"], [/expansiva/, "expansiva"],
    [/martillo/, "martillo"], [/segueta/, "segueta"], [/lima/, "lima"], [/peinilla/, "machete"], [/bisturi/, "bisturi"],
    [/cepillo/, "cepillo"], [/topes/, "tope"], [/espatula|palustre/, "palustre"], [/cortatubos/, "cortatubos"], [/sonda/, "sifon"],
    [/tiralineas|nivel/, "nivel"], [/flexometro/, "flexometro"], [/destornillador/, "destornillador"],
    [/llaves de jardin|llaves de lava|mezclador|grifer/, "grifo"], [/herramientas para jardin/, "jardin"],
    [/chapa|cerradura/, "cerradura"], [/candado/, "candado"], [/papel higienico/, "papel_hig"],
    [/disco flap|bonete/, "disco_flap"], [/sierra/, "disco_sierra"], [/disco/, "disco_corte"],
    [/guante/, "guantes"], [/gafas/, "gafas"], [/auditivo/, "tapaoidos"],
    [/sifon/, "sifon"], [/ducha/, "ducha"], [/llaves de paso|valvula/, "llave_paso"], [/accesorios pvc/, "accesorio_pvc"],
    [/sanitario|asiento/, "sanitario"], [/chazo/, "chazo"], [/tuerca/, "tuerca"], [/arandela/, "arandela"],
    [/clavo|puntilla/, "clavo"], [/grapa/, "grapa"], [/gancho|armella/, "armella"], [/escuadra/, "escuadra"],
    [/bisagra/, "bisagra"], [/abrazadera/, "abrazadera"], [/alambre/, "alambre"], [/tornill/, "tornillo"],
    [/nylon/, "nylon"], [/cabuya/, "cabuya"], [/cuerda/, "cuerda"], [/arena/, "arena"], [/yeso/, "yeso"],
    [/granito/, "granito"], [/lona/, "lona"]
  ];
  const fotoDe = (p) => {
    const n = norm(p.n);
    const r = FOTOS.find(([re]) => re.test(n));
    return r ? r[1] : "";
  };
  const SIN_FOTO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a1.4 1.4 0 0 0 2 2l6-6a4 4 0 0 0 5.4-5.4l-2.4 2.4-2-2 2.4-2.4Z"/></svg>`;

  /* ---------- Ventana con los productos de una categoría ----------
     Se abre al tocar una tarjeta de categoría. */
  const inv = document.getElementById("inv");
  if (inv) {
    const invGrid = document.getElementById("invGrid");
    const invQ = document.getElementById("invQ");
    let lista = [], antes = null;
    const imagen = (f) => f ? `<img src="img/${"inv/" + f}.jpg" alt="" loading="lazy">` : SIN_FOTO;
    const pintar = () => {
      const t = norm(invQ.value.trim());
      const ver = t ? lista.filter((p) => t.split(/\s+/).every((w) => p.h.includes(w))) : lista;
      document.getElementById("invCount").textContent = `${ver.length} ${ver.length === 1 ? "producto" : "productos"}`;
      invGrid.innerHTML = ver.length ? ver.map((p, i) => {
        const f = fotoDe(p);
        return `<li class="inv-item" style="--d:${Math.min(i, 14) * 35}ms">
          <div class="inv-foto">${imagen(f)}</div>
          <div class="inv-txt"><strong>${p.n}</strong>${p.m ? `<span>${p.m}</span>` : ""}${quedan(p)}</div>
          <a class="inv-pedir" target="_blank" rel="noopener" href="${waLink(MENSAJES.item(p.n))}" aria-label="Preguntar por ${p.n} por WhatsApp">Preguntar</a>
        </li>`;
      }).join("") : `<li class="inv-vacio">No encontramos "${invQ.value}" en esta línea. <a target="_blank" rel="noopener" href="${waLink(MENSAJES.item(invQ.value))}">Pregúntanos por WhatsApp</a></li>`;
    };
    const abrir = (m, desde) => {
      const arriba = productos.filter((p) => m.top.test(norm(p.n)) && (m.cats.includes(p.c) || m.extra?.test(norm(p.n))));
      lista = arriba.concat(productos.filter((p) => m.cats.includes(p.c) && !arriba.includes(p)));
      document.getElementById("invTag").textContent = m.c;
      document.getElementById("invTitle").textContent = m.n;
      document.getElementById("invMas").href = waLink(MENSAJES.categoria(m.cats[0]));
      invQ.value = "";
      pintar();
      antes = desde;
      inv.hidden = false;
      document.documentElement.classList.add("inv-open");
      requestAnimationFrame(() => inv.classList.add("on"));
      invGrid.scrollTop = 0;
      setTimeout(() => document.getElementById("invClose").focus({ preventScroll: true }), 50);
    };
    const cerrar = () => {
      inv.classList.remove("on");
      document.documentElement.classList.remove("inv-open");
      setTimeout(() => { inv.hidden = true; }, reduceMotion() ? 0 : 320);
      antes?.focus({ preventScroll: true });
    };
    cards?.addEventListener("click", (e) => {
      const b = e.target.closest("button.card");
      if (!b) return;
      const c = categorias[+b.dataset.i];
      abrir({ n: c.nombre, c: "Categoría", cats: [c.nombre], top: /$^/ }, b);
    });
    invQ.addEventListener("input", pintar);
    document.addEventListener("stock-listo", () => { if (!inv.hidden) pintar(); });
    inv.addEventListener("click", (e) => { if (e.target === inv || e.target.closest("[data-cerrar]")) cerrar(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !inv.hidden) cerrar(); });
  }

  /* ---------- Calculadora de pintura ---------- */
  const RINDE = 25;            // m² por galón en cada mano (aproximado)
  const PUERTA = 1.9, VENTANA = 1.5; // m² que se descuentan
  const calc = document.getElementById("calcForm");
  if (calc) {
    const colores = [["Blanco", "#f4f2ee"], ["Hueso", "#e9dfc9"], ["Gris", "#9a9da3"], ["Azul", "#4f7fc2"], ["Verde", "#5aa27c"], ["Amarillo", "#efc345"], ["Terracota", "#c3643d"], ["Otro", "conic-gradient(#f26b1d,#efc345,#5aa27c,#4f7fc2,#c3643d,#f26b1d)"]];
    const box = document.getElementById("calcColors");
    box.insertAdjacentHTML("beforeend", colores.map(([n, v], i) =>
      `<label class="sw" title="${n}"><input type="radio" name="color" value="${n}" ${i === 0 ? "checked" : ""}><span style="background:${v}"></span><em>${n}</em></label>`).join(""));
    const wall = document.getElementById("wall");
    const wallPaint = document.getElementById("wallPaint");
    const galEl = document.getElementById("calcGal");
    let shown = 0, anim;
    const contar = (to) => {
      cancelAnimationFrame(anim);
      if (reduceMotion()) { galEl.textContent = to; shown = to; return; }
      const from = shown, t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 500, 1);
        shown = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
        galEl.textContent = shown;
        if (p < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    const num = (v) => Math.max(parseFloat(String(v).replace(",", ".")) || 0, 0);
    const update = () => {
      const d = new FormData(calc);
      const manos = +d.get("manos");
      const area = Math.max(num(d.get("largo")) * num(d.get("alto")) - num(d.get("puertas")) * PUERTA - num(d.get("ventanas")) * VENTANA, 0);
      const gal = area > 0 ? Math.ceil((area * manos) / RINDE) : 0;
      const areaTxt = area.toLocaleString("es-CO", { maximumFractionDigits: 1 });
      document.getElementById("calcArea").textContent = areaTxt + " m²";
      document.getElementById("calcGalLabel").textContent = gal === 1 ? "galón" : "galones";
      contar(gal);
      const cun = Math.floor(gal / 5), resto = gal % 5;
      const combo = cun ? `${cun} ${cun === 1 ? "cuñete" : "cuñetes"}${resto ? ` + ${resto} ${resto === 1 ? "galón" : "galones"}` : ""}` : "";
      document.getElementById("calcCombo").textContent = combo ? "O sea, más o menos " + combo + " (un cuñete trae 5 galones)." : "";
      const color = d.get("color");
      const sw = colores.find((c) => c[0] === color)[1];
      wall.style.setProperty("--paint", sw.startsWith("#") ? sw : "#f26b1d");
      wallPaint.style.setProperty("--level", Math.min(manos / 3, 1));
      wall.classList.remove("rolling"); void wall.offsetWidth; wall.classList.add("rolling");
      const galTxt = (combo || `${gal} ${gal === 1 ? "galón" : "galones"}`) + (combo ? ` (${gal} galones)` : "");
      document.getElementById("calcBtn").href = waLink(MENSAJES.pintura(galTxt, areaTxt, manos, color));
    };
    calc.addEventListener("input", update);
    calc.addEventListener("change", update);
    update();
  }

  /* ---------- Preguntas frecuentes: se abren con movimiento ---------- */
  document.querySelectorAll(".faq details").forEach((det) => {
    const sum = det.querySelector("summary"), body = det.querySelector(".faq-a");
    sum.addEventListener("click", (e) => {
      if (reduceMotion()) return;
      e.preventDefault();
      if (det.open) {
        body.animate([{ height: body.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 260, easing: "ease-in" })
          .onfinish = () => { det.open = false; };
      } else {
        det.open = true;
        body.animate([{ height: "0px", opacity: 0 }, { height: body.offsetHeight + "px", opacity: 1 }], { duration: 340, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    });
  });

  /* ---------- Marcas: se duplican para que la cinta no tenga cortes ---------- */
  document.querySelectorAll(".brand-track").forEach((t) => {
    const items = t.dataset.brands.split("|").map((b) => `<span class="brand">${b}</span>`).join("");
    t.innerHTML = items + items;
  });

  /* ---------- Encabezado al bajar ---------- */
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menú en celular ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Aparecer al bajar ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Galería: se observa la galería entera (las fotos ocultas no se detectan solas) ---------- */
  const gallery = document.querySelector(".gallery");
  if (gallery) {
    const figs = gallery.querySelectorAll(".curtain");
    const go = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      figs.forEach((f, i) => { f.style.transitionDelay = i * 90 + "ms"; f.classList.add("in"); });
      go.disconnect();
    }, { threshold: 0.05 });
    go.observe(gallery);
  }

  /* ---------- Contadores ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-count]").forEach((el) => {
    if (reduce) return;
    const end = +el.dataset.count, plus = el.hasAttribute("data-plus");
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = (plus ? "+" : "") + Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    obs.observe(el);
  });

  /* ---------- Movimiento suave del fondo de inicio ---------- */
  const bg = document.querySelector("[data-parallax]");
  if (bg && !reduce) {
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y < window.innerHeight) bg.style.translate = "0 " + y * 0.25 + "px";
    }, { passive: true });
  }

  /* ---------- Destacados: cambian color e imagen al bajar ---------- */
  const feature = document.getElementById("destacados");
  if (feature) {
    const steps = feature.querySelectorAll(".step");
    const imgs = feature.querySelectorAll("[data-step-img]");
    const num = document.getElementById("featureNum");

    // En celular cada paso lleva su propia foto
    steps.forEach((s) => {
      const src = feature.querySelector(`[data-step-img="${s.dataset.step}"]`).getAttribute("src");
      const im = document.createElement("img");
      im.src = src; im.alt = ""; im.loading = "lazy"; im.className = "step-img";
      s.prepend(im);
    });

    const activate = (i) => {
      const s = steps[i];
      feature.style.setProperty("--c", s.dataset.color);
      steps.forEach((x) => x.classList.toggle("is-active", x === s));
      imgs.forEach((im) => im.classList.toggle("is-active", im.dataset.stepImg === String(i)));
      const n = String(i + 1).padStart(2, "0");
      if (num.textContent !== n) {
        num.textContent = n;
        num.classList.remove("roll"); void num.offsetWidth; num.classList.add("roll");
      }
    };
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) activate(+e.target.dataset.step); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => so.observe(s));
    activate(0);
  }

  /* ---------- Títulos palabra por palabra ---------- */
  document.querySelectorAll("main h2").forEach((h) => {
    let i = 0;
    h.innerHTML = h.textContent.trim().split(/\s+/)
      .map((w) => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(" ");
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { h.classList.add("split-in"); o.disconnect(); }
    }, { threshold: 0.4 });
    o.observe(h);
  });

  /* ---------- Domicilios: formulario que arma el mensaje de WhatsApp ---------- */
  const chips = document.getElementById("chips");
  if (chips) {
    chips.innerHTML = categorias.map((c) => `<button type="button" class="chip">${c.nombre}</button>`).join("");
    chips.addEventListener("click", (e) => {
      if (e.target.classList.contains("chip")) e.target.classList.toggle("on");
    });
  }
  const form = document.getElementById("orderForm");
  const waFloat = document.querySelector(".wa-float");
  if (form && waFloat) {
    // Esconde el botón flotante mientras se llena el pedido, para que no tape el botón de enviar
    new IntersectionObserver(([e]) => waFloat.classList.toggle("hide", e.isIntersecting), { threshold: 0.25 }).observe(form);
  }
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const cats = [...chips.querySelectorAll(".chip.on")].map((c) => c.textContent);
      let msg =
        `${SALUDO} Quiero hacer un *pedido a domicilio* desde su página web.\n\n` +
        `👤 Nombre: ${d.get("nombre").trim()}\n` +
        `📍 Barrio o dirección: ${d.get("barrio").trim()}\n` +
        `🛒 Pedido: ${d.get("pedido").trim()}\n`;
      if (cats.length) msg += `🏷️ Categorías: ${cats.join(", ")}\n`;
      msg +=
        `\nPor favor, ¿me confirman si tienen todo, el valor total del pedido y cuánto cuesta el domicilio a mi barrio? ` +
        `Quedo atento(a) a su respuesta. ¡Muchas gracias!`;
      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  /* ---------- Piezas de ferretería decorativas (tuercas, tornillos, engranajes) ---------- */
  const PIEZAS = {
    tuerca: '<polygon points="50,6 88,28 88,72 50,94 12,72 12,28"/><circle cx="50" cy="50" r="18"/>',
    tornillo: '<path d="M30 14h40v12H30z"/><path d="M42 26h16v52l-8 10-8-10z"/><path d="M42 36l16 6M42 46l16 6M42 56l16 6M42 66l16 6"/>',
    engranaje: '<circle cx="50" cy="50" r="14"/><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/><circle cx="50" cy="50" r="30"/>',
    arandela: '<circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="16"/>'
  };
  const decoSpots = [
    ["#productos", "tuerca", "left:-30px;top:120px;width:130px", 0.25, ""],
    ["#productos", "tornillo", "right:3%;top:40px;width:90px", -0.35, "light"],
    ["#productos", "engranaje", "right:-50px;bottom:60px;width:180px", 0.18, ""],
    [".why", "arandela", "left:46%;top:-30px;width:110px", 0.3, ""],
    [".why", "tuerca", "right:6%;bottom:-20px;width:90px", -0.4, "light"],
    ["#domicilios", "engranaje", "left:-60px;bottom:10%;width:200px", -0.2, "light"],
    ["#domicilios", "tornillo", "right:8%;top:60px;width:70px", 0.45, ""],
    ["#marcas", "arandela", "right:10%;top:20px;width:80px", 0.35, "light"]
  ];
  const decos = [];
  if (!reduce) {
    decoSpots.forEach(([sel, tipo, css, speed, extra]) => {
      const host = document.querySelector(sel);
      if (!host) return;
      host.insertAdjacentHTML("afterbegin",
        `<svg class="deco ${extra}" viewBox="0 0 100 100" style="${css}" aria-hidden="true">${PIEZAS[tipo]}</svg>`);
      decos.push({ el: host.firstElementChild, speed });
    });
  }

  /* ---------- Luz que sigue el mouse en el inicio ---------- */
  const glow = document.getElementById("heroGlow");
  const hero = document.getElementById("inicio");
  if (glow && !reduce && window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener("mousemove", (e) => {
      const b = hero.getBoundingClientRect();
      glow.style.setProperty("--gx", ((e.clientX - b.left) / b.width) * 100 + "%");
      glow.style.setProperty("--gy", ((e.clientY - b.top) / b.height) * 100 + "%");
    });
  }

  /* ---------- Animaciones ligadas al scroll (una sola función) ---------- */
  const cta = document.querySelector(".cta");
  const progress = document.getElementById("progress");
  const road = document.getElementById("road");
  const moto = document.getElementById("moto");
  const tickers = document.querySelectorAll(".ticker, .brand-rows");
  let lastY = window.scrollY, skew = 0, ticking = false;

  const frame = () => {
    ticking = false;
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;

    if (road && !reduce) {
      const r = road.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight - r.top) / (innerHeight + r.height * 2), 0), 1);
      road.style.setProperty("--p", p.toFixed(4));
      road.style.setProperty("--roadW", r.width + "px");
      moto.style.setProperty("--rot", (p * 2160).toFixed(1) + "deg");
    }

    decos.forEach((d) => {
      const b = d.el.getBoundingClientRect();
      if (b.bottom < -200 || b.top > innerHeight + 200) return;
      const off = b.top + b.height / 2 - innerHeight / 2;
      d.el.style.transform = `translateY(${(-off * d.speed).toFixed(1)}px) rotate(${(y * d.speed * 0.4).toFixed(1)}deg)`;
    });

    if (cta && !reduce) {
      const b = cta.getBoundingClientRect();
      if (b.top < innerHeight && b.bottom > 0) cta.style.setProperty("--cy", ((b.top - innerHeight / 2) * -0.25).toFixed(1) + "px");
    }

    if (!reduce) {
      const v = y - lastY;
      skew += (Math.max(Math.min(v * 0.25, 12), -12) - skew) * 0.3;
      tickers.forEach((t) => t.style.setProperty("--skew", (-skew).toFixed(2) + "deg"));
      if (Math.abs(skew) > 0.05) requestTick();
    }
    lastY = y;
  };
  const requestTick = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick);
  frame();

  if (moto && !reduce) {
    let t;
    window.addEventListener("scroll", () => {
      moto.classList.add("bump"); clearTimeout(t);
      t = setTimeout(() => moto.classList.remove("bump"), 180);
    }, { passive: true });
  }

  /* ---------- Tarjetas con inclinación 3D (solo con mouse) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
    document.querySelectorAll(".card").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const b = c.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        c.classList.add("tilt");
        c.style.transform = `translateY(-6px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg)`;
        c.style.setProperty("--mx", x * 100 + "%");
        c.style.setProperty("--my", y * 100 + "%");
      });
      c.addEventListener("mouseleave", () => { c.classList.remove("tilt"); c.style.transform = ""; });
    });

    /* Botones "magnéticos" */
    document.querySelectorAll(".btn").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      b.addEventListener("mouseleave", () => { b.style.translate = ""; });
    });
  }

  /* ---------- Chispas que suben en el inicio ---------- */
  const cv = document.getElementById("sparks");
  if (cv && !reduce) {
    const ctx = cv.getContext("2d");
    let W, H, parts = [], visible = true;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.offsetWidth; H = cv.offsetHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = () => ({
      x: W * (0.35 + Math.random() * 0.65), y: H + 10,
      vx: (Math.random() - 0.5) * 0.6, vy: -(0.6 + Math.random() * 1.6),
      r: 0.8 + Math.random() * 1.8, life: 0, max: 140 + Math.random() * 160
    });
    size(); window.addEventListener("resize", size);
    const count = W < 600 ? 28 : 60;
    for (let i = 0; i < count; i++) { const p = spawn(); p.y = Math.random() * H; parts.push(p); }
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) requestAnimationFrame(loop); }).observe(cv);
    function loop() {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        p.x += p.vx + Math.sin((p.life + i) * 0.03) * 0.3; p.y += p.vy; p.life++;
        const a = Math.max(0, 1 - p.life / p.max);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,${140 + Math.random() * 60 | 0},60,${a})`;
        ctx.shadowColor = "rgba(255,120,30,.9)"; ctx.shadowBlur = 8;
        ctx.fill();
        if (a <= 0 || p.y < -10) parts[i] = spawn();
      });
      requestAnimationFrame(loop);
    }
  }

  /* ---------- Aviso de cookies: sale la primera vez; al tocar "Entendido" no vuelve a salir ---------- */
  const aviso = document.getElementById("cookies");
  if (aviso) {
    let visto = false;
    try { visto = localStorage.getItem("avisoCookies") === "ok"; } catch (e) {}
    if (!visto) {
      setTimeout(() => {
        aviso.hidden = false;
        document.documentElement.classList.add("cookies-open");
        requestAnimationFrame(() => requestAnimationFrame(() => aviso.classList.add("on")));
      }, document.getElementById("loader") ? 3200 : 800);
    }
    document.getElementById("cookiesOk").addEventListener("click", () => {
      try { localStorage.setItem("avisoCookies", "ok"); } catch (e) {}
      aviso.classList.remove("on");
      document.documentElement.classList.remove("cookies-open");
      setTimeout(() => { aviso.hidden = true; }, reduceMotion() ? 0 : 500);
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
