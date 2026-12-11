#!/usr/bin/env node

// import yargs from "yargs";
// const { argv } = yargs(process.argv);

// const printFiveMoves = async (pokemonName) => {
//   const response = await fetch(
//     `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
//   );

//   const pokemon = await response.json();
//   const moves = pokemon.moves.map(({ move }) => move.name);
//   console.log(moves.slice(0, 5));
// };

// printFiveMoves(argv.pokemon);

const username = process.argv[2];

const response = await fetch(`https://api.github.com/users/${username}/events`);

if (response.status == 200) {
  const events = await response.json();
  const mappedEvents = events.map((event) => {
    return { type: event.type, repo: event.repo.name };
  });
  for (const event of mappedEvents) {
    console.log(`Made ${event.type} in ${event.repo} repo`);
  }
} else {
  if (response.status === 404) {
    console.log("Enter a valid user name");
  } else {
    console.log(await response.json());
    console.log(response.status);
  }
}
