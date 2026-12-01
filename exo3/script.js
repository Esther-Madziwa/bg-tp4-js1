"use strict"; // Enable strict mode 

// Function B taking a single float parameter (moyenne) and returning a boolean 
function B(moyenne) {
    // Conditional if/else statement
    if (moyenne >= 10) {
        return true; // Return true if the student passed 
    } else {
        return false; // Return false if the student failed
    }
}

// Main function A called when clicking the Délibération button 
function A() {
    // Array of objects representing the Students dataset 
    let Students = [
        { matricule: 1000, nom: "JOHN", prenom: "DOE", moyenne: 14, absences: 5 },
        { matricule: 2000, nom: "BOB", prenom: "CARLTON", moyenne: 7, absences: 1 },
        { matricule: 3000, nom: "RAYANE", prenom: "SMITH", moyenne: 13, absences: 3 }
    ];

    // Loop through all students 
    for (let i = 0; i < Students.length; i++) {
        // Call function B with the current student's average grade 
        let isPassed = B(Students[i].moyenne);

        // Check the returned boolean and log the deliberation result 
        if (isPassed) {
            console.log(Students[i].matricule + ": ADMIS");
        } else {
            console.log(Students[i].matricule + ": AJOURNÉ");
        }
    }
}