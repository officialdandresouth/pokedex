let button = document.querySelector("#color-mode");
let header = document.querySelector("header");
let footer = document.querySelector("footer");
let icon = button.querySelector("img");

let mode = 0;

icon.src = "images/groudon.jpg";
icon.removeAttribute("srcset");

function changeMode() {

    if (mode == 0) {

        icon.src = "images/kyogre.jpg";
        header.style.backgroundColor = "#234da5";
        footer.style.backgroundColor = "#234da5";

        mode = 1;

    } else if (mode == 1) {

        icon.src = "images/rayquaza.jpg";
        header.style.backgroundColor = "#23754b";
        footer.style.backgroundColor = "#23754b";

        mode = 2;

    } else {

        icon.src = "images/groudon.jpg";
        header.style.backgroundColor = "#a82032";
        footer.style.backgroundColor = "#a82032";

        mode = 0;
    }
}

button.addEventListener("click", changeMode);


let randomButton = document.querySelector("#random-button");
let randomName = document.querySelector("#random-name");
let randomImage = document.querySelector("#random-image");

let pokemon = [
    "Bulbasaur", "Charmander", "Squirtle", "Blastoise",
    "Pikachu", "Gengar", "Snorlax", "Dragonite",
    "Cyndaquil", "Ampharos", "Espeon", "Umbreon",
    "Tyranitar", "Treecko", "Torchic", "Mudkip",
    "Gardevoir", "Metagross", "Turtwig", "Piplup",
    "Lucario", "Garchomp", "Rotom", "Snivy",
    "Oshawott", "Zoroark", "Chandelure", "Hydreigon",
    "Froakie", "Greninja", "Sylveon", "Noivern",
    "Rowlet", "Decidueye", "Mimikyu", "Grookey",
    "Corviknight", "Dragapult", "Sprigatito", "Ceruledge"
];

let previousIndex = 0;

function randomPokemon() {

    let index = Math.floor(Math.random() * pokemon.length);

    while (index === previousIndex) {
        index = Math.floor(Math.random() * pokemon.length);
    }

    previousIndex = index;

    let name = pokemon[index];
    let file = "images/" + name.toLowerCase();

    randomImage.srcset = file + ".png 1x, " +
                         file + "-2x.png 2x";

    randomImage.src = file + ".png";
    randomImage.alt = name;
    randomName.innerText = name;
}

if (randomButton && randomName && randomImage) {
    randomButton.addEventListener("click", randomPokemon);
}