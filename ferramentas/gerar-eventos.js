/* Gera uma página para cada programação, para compartilhar no WhatsApp com a imagem.
   Rode na pasta do site:  node ferramentas/gerar-eventos.js
   Rode de novo sempre que mudar PROGRAMACOES em js/dados.js. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const raiz = path.join(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(raiz, "js/dados.js"), "utf8") + "\n;this.IGREJA=IGREJA;this.PROGRAMACOES=PROGRAMACOES;", ctx);
const { IGREJA, PROGRAMACOES } = ctx;

const esc = (t) => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = (ev) => ev.data + "-" + String(ev.titulo).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DIAS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const ler = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
const dataLonga = (s) => { const d = ler(s); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
const absoluto = (rel) => IGREJA.siteUrl ? IGREJA.siteUrl.replace(/\/$/, "") + "/" + rel : rel;

const pasta = path.join(raiz, "eventos");
fs.mkdirSync(pasta, { recursive: true });
for (const f of fs.readdirSync(pasta)) if (f.endsWith(".html")) fs.unlinkSync(path.join(pasta, f));

let n = 0;
for (const ev of PROGRAMACOES) {
  const s = slug(ev);
  const quando = dataLonga(ev.data) + (ev.ate ? ` até ${ler(ev.ate).getDate()} de ${MESES[ler(ev.ate).getMonth()]}` : "") + (ev.hora ? `, ${ev.hora}` : "");
  const onde = ev.local ? `${ev.local}, ${IGREJA.endereco}` : "";
  const imagem = ev.arte || "imagens/og-padrao.jpg";
  const resumo = ev.descricao || `${quando}. ${IGREJA.nome}.`;
  const anra = ev.depto === "Associação (ANRA)";
  // Convite pronto que vai junto com o link. Use o campo "convite" do evento; sem ele, sai um convite simples.
  const horaConvite = !ev.hora ? "" : /^\d/.test(ev.hora) ? `, às ${ev.hora}` : `, ${ev.hora === "Manhã" ? "pela manhã" : ev.hora.toLowerCase()}`;
  const diaConvite = dataLonga(ev.data).replace(/ de \d{4}$/, "") + (ev.ate ? ` até ${ler(ev.ate).getDate()} de ${MESES[ler(ev.ate).getMonth()]}` : "");
  const textoZap = ev.convite || (ev.regional ? `Oi! Quero te convidar para ${ev.titulo}. ${diaConvite}${horaConvite}. Vamos juntos?` : `Oi! Quero te convidar para ${ev.titulo}, na Igreja Adventista Nova Porto Velho. ${diaConvite}${horaConvite}. Te espero lá!`);
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<base href="../">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(ev.titulo)} | ${esc(IGREJA.nome)}</title>
<meta name="description" content="${esc(resumo)}">
<meta property="og:type" content="article">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(IGREJA.nome)}">
<meta property="og:title" content="${esc(ev.titulo)}">
<meta property="og:description" content="${esc(resumo)}">
<meta property="og:image" content="${esc(absoluto(imagem))}">
${IGREJA.siteUrl ? `<meta property="og:url" content="${esc(absoluto("eventos/" + s + ".html"))}">\n` : ""}<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/estilo.css">
</head>
<body data-pagina="evento">
<header class="topo" id="topo"></header>
<main>
<section class="secao">
  <div class="container evento-pagina" style="max-width:760px">
    <p><a href="programacoes.html">← Todas as programações</a></p>
    ${ev.arte ? `<img class="arte-grande" src="${esc(ev.arte)}" alt="Arte: ${esc(ev.titulo)}">` : ""}
    <span class="etiqueta">${esc(ev.depto)}</span>
    <h1 style="margin:.3em 0 .2em">${esc(ev.titulo)}</h1>
    <p class="quando">${esc(quando)}</p>
    ${onde ? `<p style="margin:.2em 0">${esc(onde)}</p>` : ""}
    ${ev.descricao ? `<p class="intro">${esc(ev.descricao)}</p>` : ""}
    ${anra ? `<p class="dica">Esta data vem do calendário 2027 da Associação (ANRA), feito para todas as igrejas da região.</p>` : ""}
    <h2 style="font-size:1.3rem;margin-top:32px">Convide alguém</h2>
    <p class="dica" style="margin:.2em 0 12px">A mensagem abaixo vai junto com o link:</p>
    <blockquote class="convite-texto">${esc(textoZap)}</blockquote>
    <div class="compartilhar" data-compartilhar data-texto="${esc(textoZap)}" data-imagem="${esc(imagem)}"></div>
  </div>
</section>
</main>
<footer class="rodape" id="rodape"></footer>
<script src="js/dados.js"></script>
<script src="js/site.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(pasta, s + ".html"), html);
  n++;
}
console.log(`${n} páginas de evento geradas em eventos/` + (IGREJA.siteUrl ? "" : "  (siteUrl vazio: a imagem só aparece no WhatsApp depois de preencher siteUrl e rodar de novo)"));
