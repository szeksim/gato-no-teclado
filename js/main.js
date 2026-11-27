
// =====================================
// GATO NO TECLADO
// Main application
// =====================================

document.addEventListener("DOMContentLoaded", () => {

  // Containers das categorias
  const generalContainer = document.getElementById("general-cards");
  const impactContainer = document.getElementById("impact-cards");

  // Mensagem para categorias vazias
  function showEmptyMessage(container) {
    const message = document.createElement("p");
    message.textContent = "Nenhuma fonte cadastrada nesta categoria.";
    container.appendChild(message);
  }

  // Criação individual dos cards
  function createJobCard(source) {
    const card = document.createElement("article");
    card.className = "job-card";

    const title = document.createElement("h4");
    title.textContent = source.name;

    const description = document.createElement("p");
    description.textContent =
      "Acesse a plataforma para consultar oportunidades disponíveis.";

    const filterTag = document.createElement("span");
    filterTag.className = "filter-tag";
    filterTag.textContent = source.filterStatus;

    const link = document.createElement("a");
    link.className = "job-link";
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Visitar plataforma →";
    link.setAttribute(
      "aria-label",
      `Visitar ${source.name} em uma nova aba`
    );

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(filterTag);
    card.appendChild(link);

    return card;
  }

  // Renderização das categorias
  function renderCategory(sources, container) {

    if (!container) {
      console.error("Container da categoria não encontrado.");
      return;
    }

    if (sources.length === 0) {
      showEmptyMessage(container);
      return;
    }

    sources.forEach(source => {
      const card = createJobCard(source);
      container.appendChild(card);
    });
  }

  // Verificação dos dados
  if (typeof jobSources === "undefined") {
    console.error("Os dados das plataformas não foram encontrados.");
    return;
  }

  // Separação automática
  const generalSources = jobSources.filter(
    source => source.category === "general"
  );

  const impactSources = jobSources.filter(
    source => source.category === "impact"
  );

  // Exibição dos cards
  renderCategory(generalSources, generalContainer);
  renderCategory(impactSources, impactContainer);

  // Informação no console para testes
  console.log("Gato no Teclado iniciado!");
  console.log("Fontes gerais:", generalSources.length);
  console.log("Fontes de impacto social:", impactSources.length);

});
