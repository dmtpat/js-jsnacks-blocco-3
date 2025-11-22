/*
Crea un array composto da 10 automobili.
Ogni oggetto automobile avrà le seguenti proprietà: marca, modello e alimentazione (benzina, diesel, gpl, elettrico, metano).

Dividi le automobili in 3 array separati: nel primo array solo le auto a benzina, nel secondo solo le auto a diesel, nel terzo il resto delle auto.

Infine stampa separatamente i 3 array.
*/
const cars = [
    {
        marca: "Audi" ,
        modello: "R8" ,
        alimentazione: "Diesel"
    },
    {
        marca: "Lancia",
        modello: "Y" ,
        alimentazione: "Gpl"
    },
    {
        marca: "Fiat",
        modello: "600",
        alimentazione: "Benzina"
    },
    {
        marca: "Renault",
        modello: "Twingo",
        alimentazione: "Elettrico"
    },
    {
        marca: "Volkswagen",
        modello: "Golf",
        alimentazione: "Metano"
    }
]

const benzina =  cars.filter((element)=>(element.alimentazione == "Benzina"));
const diesel = cars.filter((element)=>(element.alimentazione == "Diesel"));
const noBenzNoDies = cars.filter((element) => ((element.alimentazione != "Diesel") && (element.alimentazione != "Benzina")));
console.log("macchine a benzina", benzina);
console.log("macchine a diesel",diesel);
console.log("macchine non a diesel ne a benzina",noBenzNoDies);

/****************************************************************************************************************************/

// A partire da un array di stringhe, crea un secondo array formattando le stringhe del primo array in minuscolo e con l’iniziale maiuscola.

// Es: [‘pippo’, ‘PLUTO’, ‘Paperino’] => [‘Pippo’, ‘Pluto’, ‘Paperino’]
const stringhe = ["pippo", "PLUTO", "Paperino"];

// sostituisce i valori nell'array originale
// stringhe.forEach((element,i,array)=>{
//     //array[i] = element.toLowerCase();
//     array[i] = element.charAt(0).toUpperCase() + element.slice(1,element.lenght).toLowerCase()
// });
// console.log(stringhe);
const newString = stringhe.map(function (element) {
    return (element.charAt(0).toUpperCase() + element.slice(1, element.lenght).toLowerCase());
}
);
console.log("nuovo array di stringhe formattate",newString);

/***************************************************************************************************************************/
/*Crea un array di oggetti che rappresentano degli animali.
Ogni animale ha un nome, una famiglia e una classe.
Es:

[
  { nome: ‘leone’, famiglia: ‘felidi’, classe: ‘mammiferi’ },
  { nome: ‘cane’, famiglia: ‘canidi’, classe: ‘mammiferi’ },
  { nome: ‘gallina’, famiglia: ‘fasianidi’, classe: ‘uccelli’ },
]

Crea un nuovo array con la lista dei mammiferi.
*/
const animali = [
    {
        nome: "leone",
        famiglia: "felidi",
        classe: "mammiferi"
    },
    {
        nome: "cane",
        famiglia: "canidi",
        classe: "mammiferi"
    },
    {
        nome: "gallina",
        famiglia: "fasianidi",
        classe: "uccelli"
    },
];

const mammiferi = animali.filter((element) => (element.classe == "mammiferi"));
console.log("animali mammiferi",mammiferi);
/*************************************************************************************************************************************/

/**
 * Crea un array di oggetti che rappresentano delle persone.
Ogni persona ha un nome, un cognome e un’età.

Partendo da questo, crea quindi un nuovo array inserendo, per ogni persona, una frase (stringa) con il nome e cognome e l’indicazione se può guidare, in base all’età.
 */


const persone = [
    {
        nome: "Peppinella",
        cognome:"Missi" ,
        eta: 18
    },
    {
        nome: "Mao",
        cognome: "Zetung",
        eta: 8000
    },
    {
        nome:"Blue" ,
        cognome: "Orange",
        eta: 2
    },
    {
        nome: "Gina" ,
        cognome:"Cagnolina" ,
        eta: 14
    }
]

const stringheDescrit = persone.map(function(element){
    let valueEl = element.nome + " " + element.cognome;
    if (element.eta >= 18) {
        valueEl += " puo' guidare";
    } else {
        valueEl += " non puo' guidare";
    }
    return valueEl;
});

console.log(stringheDescrit);