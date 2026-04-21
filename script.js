const botonCargar = document.getElementById("btn-cargar");
const contenedor = document.getElementById("contenedor-pokemon");

botonCargar.addEventListener("click", () => {
	contenedor.innerHTML = "<p>Cargando datos desde la API...</p>";
	fetch("https://pokeapi.co/api/v2/pokemon?limit=50")
		.then((respuesta) => respuesta.json())
		.then((datos) => {
			contenedor.innerHTML = "";
			const listaPokemon = datos.results;
			listaPokemon.forEach((pokemon, index) => {
				let idPokemon = index + 1;

				// 1. Crear la tarjeta
				let tarjeta = document.createElement("div");
				tarjeta.className = "tarjeta";

				// 2. Crear la imagen
				let imagen = document.createElement("img");
				imagen.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${idPokemon}.png`;
				imagen.alt = pokemon.name;

				// 3. Crear el texto con el nombre
				let titulo = document.createElement("h3");
				titulo.textContent = pokemon.name;

				// 4. Meter la imagen y el título dentro de la tarjeta
				tarjeta.appendChild(imagen);
				tarjeta.appendChild(titulo);
				contenedor.appendChild(tarjeta);
			});
		})
		.catch((error) => {
			contenedor.innerHTML =
				"<p>Hubo un error al cargar los Pokémon.</p>";
			console.error("Detalle del error:", error);
		});
});
