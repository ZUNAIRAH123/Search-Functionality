const searchBox = document.getElementById("searchBox");
const imageCards = document.querySelectorAll(".image-card");

searchBox.addEventListener("input", () => {
  const searchTerm = searchBox.value.toLowerCase();

  imageCards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    if (name.includes(searchTerm)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
