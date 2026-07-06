const libraryList = document.querySelector("#library-list");
const categoryButtons = document.querySelectorAll("[data-category]");

const mediaLibrary = [
  {
    title: "Wonder",
    creator: "R. J. Palacio",
    category: "Book",
    rating: 5
  },
  {
    title: "Inside Out",
    creator: "Pixar",
    category: "Movie",
    rating: 5
  },
  {
    title: "Minecraft",
    creator: "Mojang",
    category: "Game",
    rating: 4
  }
];

function renderLibrary(category) {
  libraryList.innerHTML = "";

  for (const item of mediaLibrary) {
    const matchesCategory = category === "all" || item.category === category;

    if (matchesCategory) {
      libraryList.innerHTML += `
        <article class="item-card">
          <span class="badge">${item.category}</span>
          <h2>${item.title}</h2>
          <p>Creator: ${item.creator}</p>
          <p>Rating: ${item.rating}/5</p>
        </article>
      `;
    }
  }
}

for (const button of categoryButtons) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.category;
    renderLibrary(selectedCategory);
  });
}

renderLibrary("all");
