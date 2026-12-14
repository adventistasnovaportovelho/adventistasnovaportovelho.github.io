/* Partes comuns do site: cabeçalho, rodapé e cada seção. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // O que ainda está entre [colchetes] aparece como "Em breve"
  const txt = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<span class="em-breve">Em breve</span>');
  const emBreve = (texto) => `<div class="cartao cartao-em-breve"><span class="em-breve">Em breve</span><p>${esc(texto)}</p></div>`;
  const pagina = document.body.dataset.pagina || "";
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const MES3 = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  /* Aviso na tela (no lugar de alert) */
  function aviso(msg) {
    let t = document.querySelector(".aviso-tela");
    if (!t) { t = document.createElement("div"); t.className = "aviso-tela"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("visivel");
    clearTimeout(aviso.t); aviso.t = setTimeout(() => t.classList.remove("visivel"), 5000);
  }

  /* Cabeçalho */
  const menu = [
    ["index.html", "Início", "inicio"], ["boletim.html", "Boletim", "boletim"],
    ["programacoes.html", "Programações", "programacoes"], ["quem-somos.html", "Quem somos", "quem-somos"],
    ["contato.html", "Contato", "contato"]
  ];
  const logo = IGREJA.logo ? `<img src="${esc(IGREJA.logo)}" alt="Símbolo da Igreja Adventista">` : esc(IGREJA.sigla || "NPV");
  const topo = $("#topo");
  if (topo) {
    topo.innerHTML = `
    <div class="container">
      <a class="marca" href="index.html"><span class="logo ${IGREJA.logo ? "imagem" : ""}">${logo}</span>
        <span><strong>Adventistas</strong><strong>Nova Porto Velho</strong></span></a>
      <button class="abrir-menu" aria-label="Abrir menu" aria-expanded="false">☰</button>
      <nav class="menu" aria-label="Menu principal">
        ${menu.map(([h, t, id]) => `<a href="${h}" class="${pagina === id ? "ativo" : ""}">${t}</a>`).join("")}
        <a class="botao dourado" href="oracao.html">Pedido de oração</a>
      </nav>
    </div>`;
    const b = $(".abrir-menu", topo), n = $(".menu", topo);
    b.addEventListener("click", () => { n.classList.toggle("aberto"); b.setAttribute("aria-expanded", n.classList.contains("aberto")); });
  }

  /* Rodapé */
  const rodape = $("#rodape");
  if (rodape) {
    const insta = IGREJA.instagramLink ? `<a href="${esc(IGREJA.instagramLink)}" target="_blank" rel="noopener">${esc(IGREJA.instagram)}</a>` : txt(IGREJA.instagram);
    rodape.innerHTML = `
    <div class="container">
      <p class="versiculo">“Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.”<cite>Mateus 11:28</cite></p>
      <div class="grade">
        <div>
          <img src="imagens/logo-horizontal-branco.png" alt="Igreja Adventista do Sétimo Dia, Nova Porto Velho" style="width:260px;max-width:100%;margin-bottom:20px">
          <p>${txt(IGREJA.endereco)}<br>${esc(IGREJA.bairro)}, ${esc(IGREJA.cidade)}<br>CEP ${esc(IGREJA.cep)}</p>
          <a class="botao dourado" href="${esc(IGREJA.mapa)}" target="_blank" rel="noopener">Como chegar</a>
        </div>
        <div>
          <h3>Fale com a igreja</h3>
          <ul>
            <li>Instagram: ${insta}</li>
            ${IGREJA.youtube ? `<li>YouTube: <a href="${esc(IGREJA.youtube)}" target="_blank" rel="noopener">canal da igreja</a></li>` : ""}
            <li>E-mail: ${IGREJA.emailComunicacao.includes("@") ? `<a href="mailto:${esc(IGREJA.emailComunicacao)}">${esc(IGREJA.emailComunicacao)}</a>` : txt(IGREJA.emailComunicacao)}</li>
            ${IGREJA.atendimentoPastoral ? `<li>Atendimento pastoral: ${txt(IGREJA.atendimentoPastoral)}</li>` : ""}
          </ul>
        </div>
        <div>
          <h3>Páginas</h3>
          <ul>${menu.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="oracao.html">Pedido de oração e visita</a></li></ul>
        </div>
      </div>
      <div class="fim"><span>© ${new Date().getFullYear()} ${esc(IGREJA.nome)}</span><a href="https://www.adventistas.org/pt/" target="_blank" rel="noopener">Igreja Adventista do Sétimo Dia</a></div>
    </div>`;
  }


  /* Itens que dependem dos dados */
  document.querySelectorAll("[data-mapa]").forEach(a => a.href = IGREJA.mapa);
  document.querySelectorAll("[data-campo]").forEach(el => {
    const c = el.dataset.campo;
    el.innerHTML = (c === "instagram" && IGREJA.instagramLink) ? `<a href="${esc(IGREJA.instagramLink)}" target="_blank" rel="noopener">${esc(IGREJA.instagram)}</a>` : txt(IGREJA[c]);
  });
  document.querySelectorAll("[data-endereco]").forEach(el => el.innerHTML = `${txt(IGREJA.endereco)}<br>${esc(IGREJA.bairro)} · ${esc(IGREJA.cidade)}<br>CEP ${esc(IGREJA.cep)}`);
  const hero = $(".hero[data-foto]");
  if (hero && IGREJA.fotoTopo) { hero.style.backgroundImage = `url('${IGREJA.fotoTopo}')`; const av = $(".aviso-foto", hero); if (av) av.remove(); }

  /* Horários */
  const hor = $("#lista-horarios");
  if (hor) {
    hor.innerHTML = IGREJA.horarios.map(h => `
      <div class="cartao"><div class="rotulo">${txt(h.dia)}</div><div class="grande">${txt(h.hora)}</div><div>${txt(h.nome)}</div>${h.link ? `<a href="${esc(h.link)}" style="display:inline-block;margin-top:.5em">Ver as datas →</a>` : ""}</div>`).join("") +
      `<div class="cartao cartao-endereco"><div><div class="rotulo">Endereço</div><p style="margin:.4em 0 0" data-endereco></p></div><a href="${esc(IGREJA.mapa)}" target="_blank" rel="noopener">Abrir no mapa →</a></div>`;
    hor.querySelector("[data-endereco]").innerHTML = `${txt(IGREJA.endereco)}<br>${esc(IGREJA.bairro)}`;
  }

  /* Data AAAA-MM-DD sem fuso */
  const lerData = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
  const chave = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  /* Página própria de cada evento (gerada por ferramentas/gerar-eventos.js): eventos/AAAA-MM-DD-titulo.html */
  const slugEvento = (ev) => ev.data + "-" + String(ev.titulo).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  const cartaoEvento = (ev) => { const d = lerData(ev.data); return `
    <div class="cartao evento${ev.arte ? " com-arte" : ""}">${ev.arte ? `<img class="arte" src="${esc(ev.arte)}" alt="Arte: ${esc(ev.titulo)}" loading="lazy">` : ""}<div class="data"><b>${d.getDate()}</b><span>${MES3[d.getMonth()]}</span></div>
    <div><span class="etiqueta">${esc(ev.depto)}</span><h3 style="margin:.4em 0 .2em">${txt(ev.titulo)}</h3>
    ${ev.descricao ? `<p style="margin:0 0 .3em">${txt(ev.descricao.split(/(?<=[.!?])\s/)[0])}</p>` : ""}<div class="dica">${[ev.ate ? `Até ${lerData(ev.ate).getDate()} de ${MESES[lerData(ev.ate).getMonth()]}` : "", ev.hora, ev.local].filter(Boolean).map(txt).join(" · ")}</div>
    ${ev.semanal ? "" : `<a class="link-compartilhar" href="eventos/${slugEvento(ev)}.html">Ver e compartilhar →</a>`}</div></div>`; };

  /* Próximas programações (início) */
  const prox = $("#proximas");
  if (prox) {
    const hoje = chave(new Date());
    const lista = PROGRAMACOES.filter(e => e.data >= hoje).sort((a, b) => a.data.localeCompare(b.data)).slice(0, 3);
    prox.innerHTML = lista.length ? lista.map(cartaoEvento).join("") : '<p>Nenhuma programação cadastrada para os próximos dias.</p>';
  }

  /* Calendário (programações) */
  const cal = $("#cal-grade");
  if (cal) {
    let ref = new Date(); ref.setDate(1); let escolhido = chave(new Date()); let filtro = "Todos";
    const filtros = $("#filtros-deptos");
    filtros.innerHTML = ["Todos", ...DEPARTAMENTOS].map(d => `<button type="button" class="${d === "Todos" ? "ativo" : ""}">${esc(d)}</button>`).join("");
    filtros.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filtro = b.textContent; filtros.querySelectorAll("button").forEach(x => x.classList.toggle("ativo", x === b)); desenhar(); });
    // Junta os cultos de toda semana com as programações especiais do mês mostrado
    const cultosDoMes = () => {
      const ano = ref.getFullYear(), mes = ref.getMonth(), total = new Date(ano, mes + 1, 0).getDate(), lista = [];
      for (let d = 1; d <= total; d++) {
        const dt = new Date(ano, mes, d);
        IGREJA.horarios.filter(h => h.diaSemana === dt.getDay()).forEach(h => lista.push({ data: chave(dt), hora: h.hora, titulo: h.nome, depto: "Cultos", local: "Templo", semanal: true }));
      }
      return lista;
    };
    const visiveis = () => [...cultosDoMes(), ...PROGRAMACOES].filter(e => filtro === "Todos" || e.depto === filtro).sort((a, b) => a.data.localeCompare(b.data));
    function desenhar() {
      const ano = ref.getFullYear(), mes = ref.getMonth();
      $("#cal-titulo").textContent = `${MESES[mes][0].toUpperCase() + MESES[mes].slice(1)} de ${ano}`;
      const dias = new Set(visiveis().map(e => e.data));
      const inicio = new Date(ano, mes, 1).getDay(), total = new Date(ano, mes + 1, 0).getDate(), hoje = chave(new Date());
      let h = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"].map(s => `<div class="sem">${s}</div>`).join("");
      for (let i = 0; i < inicio; i++) h += '<button class="dia vazio" tabindex="-1" aria-hidden="true"></button>';
      for (let d = 1; d <= total; d++) {
        const k = chave(new Date(ano, mes, d));
        h += `<button type="button" class="dia ${dias.has(k) ? "tem" : ""} ${k === hoje ? "hoje" : ""} ${k === escolhido ? "escolhido" : ""}" data-dia="${k}" aria-label="${d} de ${MESES[mes]}${dias.has(k) ? ", tem programação" : ""}">${d}</button>`;
      }
      $("#cal-grade").innerHTML = h;
      const d = lerData(escolhido);
      $("#dia-titulo").textContent = `${d.getDate()} de ${MESES[d.getMonth()]}`;
      const doDia = visiveis().filter(e => e.data === escolhido);
      $("#dia-eventos").innerHTML = doDia.length ? doDia.map(cartaoEvento).join("") : '<p class="dica">Nenhuma programação cadastrada neste dia.</p>';
      const doMes = visiveis().filter(e => !e.semanal).filter(e => { const x = lerData(e.data); return x.getMonth() === mes && x.getFullYear() === ano; });
      $("#lista-mes").innerHTML = doMes.length ? doMes.map(cartaoEvento).join("") : '<p class="dica">Nenhuma programação cadastrada neste mês.</p>';
    }
    $("#cal-grade").addEventListener("click", e => { const b = e.target.closest("[data-dia]"); if (!b) return; escolhido = b.dataset.dia; desenhar(); });
    $("#mes-anterior").addEventListener("click", () => { ref.setMonth(ref.getMonth() - 1); desenhar(); });
    $("#mes-seguinte").addEventListener("click", () => { ref.setMonth(ref.getMonth() + 1); desenhar(); });
    desenhar();
  }

  /* Boletim */
  if ($("#boletim-avisos")) {
    // Semana atual (domingo a sábado)
    const hojeB = new Date(), dom = new Date(hojeB.getFullYear(), hojeB.getMonth(), hojeB.getDate() - hojeB.getDay());
    const sab = new Date(dom.getFullYear(), dom.getMonth(), dom.getDate() + 6);
    const semanaAuto = dom.getMonth() === sab.getMonth() ? `${dom.getDate()} a ${sab.getDate()} de ${MESES[sab.getMonth()]}` : `${dom.getDate()} de ${MESES[dom.getMonth()]} a ${sab.getDate()} de ${MESES[sab.getMonth()]}`;
    $("#boletim-semana").innerHTML = BOLETIM.semana ? txt(BOLETIM.semana) : esc(semanaAuto);
    const dq = BOLETIM.destaque;
    if (!dq && !BOLETIM.avisos.length) {
      $("#boletim-destaque").outerHTML = emBreve("O boletim digital da igreja vai aparecer aqui, com o destaque e os avisos dos departamentos. Enquanto isso, acompanhe a igreja no Instagram.");
      $("#boletim-avisos").closest(".container").querySelector("h2").remove();
      $("#boletim-filtros").remove(); $("#boletim-avisos").remove();
    } else {
    if (!dq) $("#boletim-destaque").remove(); else $("#boletim-destaque").innerHTML = `
      ${dq.foto ? `<img src="${esc(dq.foto)}" alt="" style="width:100%;height:100%;object-fit:cover;min-height:320px">` : '<div style="background:var(--azul);display:grid;place-items:center;min-height:320px"><img src="imagens/logo-vertical-branco.png" alt="" style="width:180px"></div>'}
      <div class="texto"><div class="sobretitulo">Destaque da semana</div><h2>${txt(dq.titulo)}</h2><p>${txt(dq.texto)}</p><a class="botao azul" href="${esc(dq.link)}">${esc(dq.botao)}</a></div>`;
    let filtro = "Todos";
    const f = $("#boletim-filtros");
    const deptos = ["Todos", ...new Set(BOLETIM.avisos.map(a => a.depto))];
    f.innerHTML = deptos.map(d => `<button type="button" class="${d === "Todos" ? "ativo" : ""}">${esc(d)}</button>`).join("");
    const desenhaAvisos = () => $("#boletim-avisos").innerHTML = BOLETIM.avisos.filter(a => filtro === "Todos" || a.depto === filtro).map(a => `
      <article class="cartao aviso">${a.foto ? `<img src="${esc(a.foto)}" alt="" style="margin:-24px -24px 18px;width:calc(100% + 48px);max-width:none;border-radius:16px 16px 0 0">` : ''}
      <span class="etiqueta">${esc(a.depto)}</span><h3 style="margin:.5em 0 .3em">${txt(a.titulo)}</h3><p class="dica" style="margin:0">${txt(a.texto)}</p></article>`).join("");
    f.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filtro = b.textContent; f.querySelectorAll("button").forEach(x => x.classList.toggle("ativo", x === b)); desenhaAvisos(); });
    desenhaAvisos();
    }
  }

  /* Perguntas frequentes: cartão que vira */
  const carta = $("#carta");
  if (carta) {
    let i = 0;
    const mostrar = () => {
      carta.classList.remove("virada");
      $("#carta-pergunta").innerHTML = txt(PERGUNTAS[i].p);
      $("#carta-resposta").innerHTML = txt(PERGUNTAS[i].r);
      $("#contador").textContent = `${String(i + 1).padStart(2, "0")} / ${String(PERGUNTAS.length).padStart(2, "0")}`;
    };
    carta.addEventListener("click", () => carta.classList.toggle("virada"));
    $("#pergunta-anterior").addEventListener("click", () => { i = (i - 1 + PERGUNTAS.length) % PERGUNTAS.length; mostrar(); });
    $("#pergunta-seguinte").addEventListener("click", () => { i = (i + 1) % PERGUNTAS.length; mostrar(); });
    mostrar();
  }

  /* Linha do tempo */
  const lt = $("#linha-tempo");
  if (lt && !HISTORIA.length) lt.innerHTML = emBreve("Estamos reunindo a história da igreja e as fotos antigas, contadas por quem viveu cada momento.");
  else if (lt) lt.innerHTML = HISTORIA.map(m => `
    <div class="marco"><div class="ano">${txt(m.ano)}</div><h3>${txt(m.titulo)}</h3><p>${txt(m.texto)}</p>
    ${m.foto ? `<img src="${esc(m.foto)}" alt="" style="border-radius:16px">` : ''}</div>`).join("");

  /* Envia dados para um formulário do Google sem sair da página */
  function enviarGoogle(g, dados) {
    const envio = document.createElement("form");
    envio.method = "POST"; envio.action = g.endereco; envio.target = "envio-oculto"; envio.style.display = "none";
    Object.entries(g.campos || {}).forEach(([k, nomeCampo]) => { if (!nomeCampo) return; const i = document.createElement("input"); i.name = nomeCampo; i.value = dados[k] || ""; envio.appendChild(i); });
    let alvo = document.querySelector('iframe[name="envio-oculto"]');
    if (!alvo) { alvo = document.createElement("iframe"); alvo.name = "envio-oculto"; alvo.style.display = "none"; document.body.appendChild(alvo); }
    document.body.appendChild(envio); envio.submit(); envio.remove();
  }

  /* Divulgação dos departamentos (página interna) */
  const fd = $("#form-divulgar");
  if (fd) {
    fd.addEventListener("submit", e => {
      e.preventDefault();
      const campos = ["responsavel", "departamento", "evento", "data", "hora", "local", "descricao", "arte"];
      const dados = Object.fromEntries(campos.map(c => [c, (fd.elements[c].value || "").trim()]));
      const falta = ["responsavel", "departamento", "evento", "data", "hora"].find(c => !dados[c]);
      if (falta) { fd.elements[falta].focus(); aviso("Preencha os campos obrigatórios."); return; }
      const g = IGREJA.googleFormDivulgacao || {};
      if (!g.endereco) { aviso("A planilha de divulgação ainda não foi ligada ao site. Nada foi enviado."); return; }
      enviarGoogle(g, dados);
      fd.style.display = "none"; $("#obrigado-divulgar").style.display = "block";
    });
  }

  /* Pedido de oração e mensagens: vão para a planilha do Google da igreja */
  const form = $("#form-oracao");
  if (form && !(IGREJA.googleForm || {}).endereco) {
    // Enquanto a planilha da igreja não estiver ligada, o formulário fica como "Em breve"
    form.outerHTML = `<div class="cartao-em-breve"><span class="em-breve">Em breve</span><h3 style="margin:.6em 0 .3em">Formulário de pedidos de oração</h3><p style="margin:0">Em breve você vai poder enviar seu pedido de oração ou pedir uma visita por aqui.</p></div>`;
  } else if (form) {
    // Atalhos como oracao.html#estudo já chegam com a opção marcada
    const marcar = () => { const op = document.getElementById("op-" + location.hash.slice(1)); if (op) op.checked = true; };
    marcar(); window.addEventListener("hashchange", marcar);
    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = (n) => (form.elements[n].value || "").trim();
      if (!v("pedido")) { form.elements.pedido.focus(); return; }
      const extras = [];
      if (form.elements.visita.checked) extras.push("Gostaria de receber uma visita");
      if (form.elements.estudo.checked) extras.push("Quero estudar a Bíblia");
      if (form.elements.batismo.checked) extras.push("Quero ser batizado");
      if (form.elements.pg.checked) extras.push("Quero participar de um pequeno grupo");
      if (form.elements.voluntario.checked) extras.push("Quero ser voluntário");
      {
        const g = IGREJA.googleForm || {};
        if (!g.endereco) { aviso("A planilha que recebe os pedidos ainda não foi ligada ao site. Nada foi enviado."); return; }
        const dados = { nome: v("nome"), telefone: v("telefone"), bairro: v("bairro"), pedido: v("pedido"), pedidosExtras: extras.join("; ") };
        enviarGoogle(g, dados);
      }
      form.style.display = "none"; $("#obrigado").style.display = "block";
    });
  }

  /* Vídeos do canal do YouTube (página inicial) */
  const yt = $("[data-youtube]");
  if (yt && IGREJA.youtubeCanalId) {
    const lista = "UU" + IGREJA.youtubeCanalId.slice(2);
    yt.innerHTML = `<iframe src="https://www.youtube.com/embed/videoseries?list=${esc(lista)}" title="Vídeos do canal da igreja no YouTube" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
  document.querySelectorAll("[data-youtube-canal]").forEach(a => a.href = IGREJA.youtube);
  document.querySelectorAll("[data-youtube-aovivo]").forEach(a => a.href = IGREJA.youtube.replace(/\/$/, "") + "/live");

  /* Mapa dentro da página, com o botão Abrir rota */
  document.querySelectorAll("[data-mapa-embutido]").forEach(el => {
    el.innerHTML = `<div class="mapa-quadro"><iframe src="${esc(IGREJA.mapaEmbutido)}" title="Mapa: ${esc(IGREJA.endereco)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div class="botoes" style="margin-top:14px"><a class="botao dourado" href="${esc(IGREJA.rota)}" target="_blank" rel="noopener">Abrir rota</a><a class="botao contorno-azul" href="${esc(IGREJA.mapa)}" target="_blank" rel="noopener">Ver no Google Maps</a></div>`;
  });

  /* Botões de compartilhar (páginas de evento) */
  document.querySelectorAll("[data-compartilhar]").forEach(box => {
    const url = location.href.split("#")[0];
    const texto = box.dataset.texto || document.title;
    const msg = texto + "\n\n" + url;
    const img = box.dataset.imagem;
    box.innerHTML = `<a class="botao dourado" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Enviar no WhatsApp</a>
      <button type="button" class="botao contorno-azul" data-com-imagem hidden>Compartilhar com a imagem</button>
      <button type="button" class="botao contorno-azul" data-copiar>Copiar link</button>`;
    const btImg = $("[data-com-imagem]", box);
    if (img && navigator.canShare) {
      fetch(img).then(r => r.blob()).then(b => {
        const arq = new File([b], img.split("/").pop(), { type: b.type || "image/jpeg" });
        if (!navigator.canShare({ files: [arq] })) return;
        btImg.hidden = false;
        btImg.addEventListener("click", () => navigator.share({ files: [arq], text: msg }).catch(() => {}));
      }).catch(() => {});
    }
    $("[data-copiar]", box).addEventListener("click", () => {
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => aviso("Link copiado.")).catch(() => aviso("Copie o link na barra do navegador."));
    });
  });
})();
