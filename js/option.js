// SEARCH FILTER
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".topic-card");

searchInput.addEventListener("keyup", function () {
  const text = searchInput.value.toLowerCase();

  cards.forEach(card => {
    let name = card.getAttribute("data-name");

    card.style.display =
      name.includes(text) ? "block" : "none";
  });
});


cards.forEach(card => {
  card.addEventListener("click", () => {
    alert("Topic selected: " + card.innerText.trim());
  });
});
