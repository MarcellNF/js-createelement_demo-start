console.clear();

const form = document.querySelector('[data-js="card-form"]');
const textInput = document.querySelector('[data-js="text-input"]');
const cardContainer = document.querySelector('[data-js="card-container"]');

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const card = document.createElement("li");
    cardContainer.append(card);
    const cardText = textInput.value;
    card.classList.add("card");
    card.innerHTML = `
        <h2>Karte</h2>
        <p>${cardText}</p>
    `;
})