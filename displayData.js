const cardDeck = document.querySelector(".card_deck");

class Card {
    constructor(element, name, weapon, hp, ability) {
        console.log('Creating a card');
        this.element = element;
        this.name = name;
        this.weapon = weapon;
        this.hp = hp;
        this.ability = ability;

        this.element.classList.add('card');
    }

    displayCharacter() {
        this.element.innerHTML = '';

        const inner = document.createElement('div');
        inner.classList.add('card-inner');

        const front = document.createElement('div');
        front.classList.add('card-front');

        const img = document.createElement('img');

        // Map character names to image files
        let fileName = '';
        if (this.name === "Madoka Kaname") fileName = "MadokaCard.png";
        else if (this.name === "Sayaka Miki") fileName = "SayakaCard.png";
        else if (this.name === "Homura Akemi") fileName = "HomuraCard.png";
        else if (this.name === "Mami Tomoe") fileName = "MamiCard.png";
        else if (this.name === "Kyoko Sakura") fileName = "KyokoCard.png";

        img.src = fileName; 
        img.alt = this.name;
        img.classList.add('card-img');
        front.appendChild(img);

        
        const back = document.createElement('div');
        back.classList.add('card-back');

        const nameEl = document.createElement('p');
        nameEl.classList.add("char_name");
        nameEl.innerText = this.name;
        back.appendChild(nameEl);

        const weaponEl = document.createElement('p');
        weaponEl.classList.add("char_weapon");
        weaponEl.innerText = `Weapon: ${this.weapon}`;
        back.appendChild(weaponEl);

        const hpEl = document.createElement('p');
        hpEl.classList.add("char_hp");
        hpEl.innerText = `HP: ${this.hp}`;
        back.appendChild(hpEl);

        const abilityEl = document.createElement('p');
        abilityEl.classList.add("char_ability");
        abilityEl.innerText = `Ability: ${this.ability}`;
        back.appendChild(abilityEl);

        // Combine front and back
        inner.appendChild(front);
        inner.appendChild(back);
        this.element.appendChild(inner);
    }
}


for (let i = 0; i < characters.length; i++) {
    const cardEl = document.createElement('div');
    const card1 = new Card(cardEl, characters[i].name, characters[i].weapon, characters[i].hp, characters[i].ability);
    card1.displayCharacter();
    cardDeck.appendChild(cardEl);
}
