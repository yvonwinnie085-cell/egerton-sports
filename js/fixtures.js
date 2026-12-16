// FIXTURES PAGE INTERACTIVITY

const fixtureCards = document.querySelectorAll(".fixture-card");

fixtureCards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("selected");
    });
});