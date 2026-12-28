const starredList = document.querySelector("#starred");

async function loadStarredRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load starred repositories (${response.status}).`);
    }

    const repositories = await response.json();
    const items = repositories.map((repository) => {
      const item = document.createElement("li");
      item.textContent = `${repository.name} — starred ${repository.starred}`;
      return item;
    });

    starredList.replaceChildren(...items);
  } catch (error) {
    console.error("Failed to load starred repositories:", error);
    const item = document.createElement("li");
    item.className = "error";
    item.setAttribute("role", "alert");
    item.textContent = "Starred repositories could not be loaded.";
    starredList.replaceChildren(item);
  }
}

loadStarredRepositories();
