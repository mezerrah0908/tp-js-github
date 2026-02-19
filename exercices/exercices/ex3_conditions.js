let notes = [12, 8, 15, 10, 7];

let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;

let max = Math.max(...notes);

let admis = notes.filter(n => n >= 10).length;

console.log("Moyenne :", moyenne);
console.log("Meilleure note :", max);
console.log("Nombre de notes ≥ 10 :", admis);

