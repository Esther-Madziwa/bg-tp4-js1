"use strict"; // Enable strict mode (seen in slide [X])

function f1() {
    // Declare a 1D array (seen in slide [X])
    let etudiants = ["Etudiant1", "Etudiant2", "Etudiant3"];

    // Loop through the array using a for loop 
    for (let i = 0; i < etudiants.length; i++) {
        console.log(etudiants[i]);
    }
}

function f2() {
    // Declare an object with key-value pairs 
    let etudiant = {
        nom: "John",
        prenom: "DOE",
        age: 30
    };

    // Log the entire object to the console
    console.log(etudiant);
}

function f3() {
    // Declare an array of objects 
    let etudiants = [
        { nom: "nom1", prenom: "prenom1", age: 21 },
        { nom: "nom2", prenom: "prenom2", age: 22 },
        { nom: "nom3", prenom: "prenom3", age: 23 }
    ];

    // Loop through each object in the array and concatenate its properties 
    for (let i = 0; i < etudiants.length; i++) {
        console.log(etudiants[i].nom + "-" + etudiants[i].prenom + "-" + etudiants[i].age);
    }
}