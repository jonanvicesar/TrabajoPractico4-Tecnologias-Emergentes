let pokemonesAMostrar = 20;
let pokemonesCargados = 1;

async function getPokemones(pokemon) {

    try {
        const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

        if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`);
           
        const data = await resp.json();

        console.log("data", data);

        return data;

    }

    catch (err) {
        console.log(err.message)
        return [];
    }
    
}

async function cargarPokemon() {

    for (;pokemonesCargados <= pokemonesAMostrar; pokemonesCargados++) {
        const pokemon = await getPokemones(pokemonesCargados);

        if (!pokemon) continue;

        const tarjeta = document.createElement('div');
        const imagen = document.createElement('img');
        const nombre = document.createElement('p');

        const imgPokemon = pokemon.sprites.front_shiny;
        const nombrePokemon = pokemon.name;

        imagen.src = imgPokemon;
        imagen.alt = nombrePokemon;
        nombre.textContent = nombrePokemon;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(nombre);
        galeria.appendChild(tarjeta);
        
    }
}

function recargarPokemones(){
    pokemonesAMostrar += 10;
    cargarPokemon();
}


cargarPokemon();
