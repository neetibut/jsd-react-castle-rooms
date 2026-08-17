import { useState, useEffect } from "react";

const pokemonOptions = ["pikachu", "bulbasaur", "charmander", "squirtle"];

export default function PokemonApi({
  defaultPokemon = "pikachu",
  title = "",
  hasBorder = true,
  imageSize = "h-24 w-24",
}) {
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${defaultPokemon}`,
      );
      const data = await response.json();
      setPokemon(data);
    }

    fetchPokemon();
  }, [defaultPokemon]);

  

  return (
    <div
      className={`flex flex-col items-center gap-1 text-center ${
        hasBorder
          ? "border-4 border-rose-500 rounded-2xl bg-slate-900 p-6 shadow-lg max-w-xs"
          : "p-1 min-w-[70px]"
      }`}
    >
      {title && <p className="text-rose-400 font-bold text-lg mb-2">{title}</p>}
      {pokemon ? (
        <>
          <div className="flex aspect-square items-center justify-center">
            <img
              alt={pokemon.name}
              src={
                pokemon.sprites.other?.showdown?.front_default ||
                pokemon.sprites.versions?.["generation-v"]?.["black-white"]
                  ?.animated?.front_default ||
                pokemon.sprites.front_default
              }
              className={`${imageSize} object-contain`}
            />
          </div>
          <p className="capitalize text-slate-300 text-sm font-medium">
            {pokemon.name}
          </p>
        </>
      ) : (
        <p className="text-slate-400 text-sm">Loading...</p>
      )}
    </div>
  );
}