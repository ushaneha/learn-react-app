const nums = [1, 2, 3, 4, 5]
let numsMul = []
for (let index = 0; index < nums.length; index++) {
    const element = nums[index];
    numsMul[index] = element * 2
}
console.log(numsMul) // node src/scribble.js : [ 2, 4, 6, 8, 10 ]


const names = ["alice", "bob", "charlie", "danielle"]
let namesCap = []
for (let i = 0; i < names.length; i++ ) {
    namesCap[i] = names[i].charAt(0).toUpperCase() + names[i].slice(1)
}
console.log(namesCap) // node src/scribble.js : [ 'Alice', 'Bob', 'Charlie', 'Danielle' ]


const pokemon = ["Bulbasaur", "Charmander", "Squirtle"]
let pokemonPtag = pokemon.map((x)=>{
    return "<p>" + x + "</p>"
})
// for (let i = 0; i < pokemon.length; i++) {
//     pokemonPtag[i] = "<p>" + pokemon[i] + "</p>" 
// }
console.log(pokemonPtag) // node src/scribble.js : [ '<p>Bulbasaur</p>', '<p>Charmander</p>', '<p>Squirtle</p>' ]