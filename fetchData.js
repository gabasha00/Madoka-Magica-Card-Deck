
function getCardData() {
    fetch('characters.json')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            displayCardData(data);
        });
}



async function getCardDataAsync() {
    const response = await fetch('characters.json');
    const data = await response.json();
    console.log(data);
    displayCardData(data);
}



function displayCardData(data) {
    const cardDeck = document.querySelector('.card_deck');

    for (let i = 0; i < data.length; i++) {
        const el = document.createElement('div');
        const card1 = new Card(
            el,
            data[i].name,
            data[i].weapon,
            data[i].hp,
            data[i].ability
        );
        card1.displayCharacter();
        cardDeck.appendChild(el);
    }
}

getCardData();
