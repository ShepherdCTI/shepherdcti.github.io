document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const filterButtons = document.querySelectorAll(".tag-btn");
  const articles = document.querySelectorAll(".article-card");
  const noResults = document.getElementById("no-results");

  let activeTag = "all";

  function filterArticles() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    articles.forEach((article) => {
      const text = article.textContent.toLowerCase();
      const tags = (article.dataset.tags || "")
        .toLowerCase()
        .split(",")
        .map((t) => t.trim());

      const matchesSearch = text.includes(query);
      const matchesTag = activeTag === "all" || tags.includes(activeTag);

      if (matchesSearch && matchesTag) {
        article.style.display = "";
        visibleCount++;
      } else {
        article.style.display = "none";
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterArticles);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTag = btn.dataset.tag.toLowerCase();
      filterArticles();
    });
  });
});