/*Crea un array composto da 10 automobili. 
Ogni oggetto automobile avrà le seguenti proprietà: 
marca, modello e alimentazione (benzina, diesel, gpl, elettrico, metano). 
Dividi le automobili in 3 array separati: nel primo array solo le auto a benzina, 
nel secondo solo le auto a diesel, nel terzo il resto delle auto. Infine stampa separatamente i 3 array.
*/

const autos = [
    { marca: "Fiat", modello: "Panda", alimentazione: "metano" },
    { marca: "Toyota", modello: "Yaris", alimentazione: "benzina" },
    { marca: "Volkswagen", modello: "Golf", alimentazione: "diesel" },
    { marca: "Tesla", modello: "Model 3", alimentazione: "elettrico" },
    { marca: "Dacia", modello: "Sandero", alimentazione: "gpl" },
    { marca: "Ford", modello: "Focus", alimentazione: "diesel" },
    { marca: "Renault", modello: "Zoe", alimentazione: "elettrico" },
    { marca: "Audi", modello: "A3", alimentazione: "benzina" },
    { marca: "Lancia", modello: "Ypsilon", alimentazione: "gpl" },
    { marca: "Skoda", modello: "Octavia", alimentazione: "metano" }
];

const benzinaFiltered = autos.filter((auto) => auto.alimentazione === 'benzina');
//console.log(benzinaFiltered);

const diselFiltered = autos.filter((auto) => auto.alimentazione === 'diesel');
//console.log(diselFiltered);

const altroCarburanteFiltered = autos.filter((auto) => {

    if (auto.alimentazione !== 'benzina' && auto.alimentazione !== 'diesel') {
        return true;
    } else {
        return false;
    }
})
//console.log(altroCarburanteFiltered);

console.log(benzinaFiltered, diselFiltered, altroCarburanteFiltered);

/*
A partire da un array di stringhe, 
crea un secondo array formattando le stringhe del primo array in minuscolo e con l’iniziale maiuscola.
*/

const paroleMiste = [
    "jAvAsCrIpT",
    "bOoTsTrAp",
    "fRoNtEnD",
    "bAcKeNd",
    "FuLlStRaCk",
    "vArIaBiLe",
    "fUnZiOnE",
    "oGgEtTo",
    "aRrAy",
    "cAlLbAcK"
];

const paroleFormattate = paroleMiste.map((parolaElemento) => { //uso map per creare un secondo array e rielaborare il primo

    const primaLetteraMaiuscola = parolaElemento.charAt(0).toUpperCase(); //considero la prima lettera della stringa e la rendo mauscola
    
    const restoDekkaParola = parolaElemento.substring(1).toLowerCase(); //considero il resto della stringa da i = 1 fiano alla fine e la rendo minuscola
    
    return primaLetteraMaiuscola + restoDekkaParola //ritorno le due variabili appena create concatenate

})
console.log(paroleFormattate); //mostro iin conslo la mia parola formattata

/*
Crea un array di oggetti che rappresentano delle persone. Ogni persona ha un nome, un cognome e un’età.
Crea quindi un nuovo array inserendo, per ogni persona, una frase con il nome e cognome e l’indicazione se può guidare, in base all’età.
*/


const persone = [
    { nome: "Mario", cognome: "Rossi", eta: 15 },
    { nome: "Giulia", cognome: "Bianchi", eta: 22 },
    { nome: "Luca", cognome: "Verdi", eta: 17 },
    { nome: "Anna", cognome: "Neri", eta: 35 },
    { nome: "Paolo", cognome: "Gialli", eta: 12 },
    { nome: "Elena", cognome: "Viola", eta: 28 },
    { nome: "Marco", cognome: "Blu", eta: 40 },
    { nome: "Sofia", cognome: "Arancioni", eta: 16 },
    { nome: "Matteo", cognome: "Marroni", eta: 65 },
    { nome: "Francesca", cognome: "Grigi", eta: 9 }
];

const arrayMessaggio = persone.map((personaMessaggio) => {
    const { nome, cognome, eta } = personaMessaggio; 
    const puoGuidare = eta >= 18 ? "puó" : "non puó";
    return `${nome} ${cognome} ${puoGuidare}'guidare'`;
})

console.log(arrayMessaggio);
