// FACILITIES PAGE INTERACTIVITY

const facilityCards = document.querySelectorAll(".facility-card");

facilityCards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("selected");
    });
});