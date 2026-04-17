//Controller
// Controller: Lag funksjoner for å:
//La robotene rydde (hvert rydd gir -10% batteri, pluss 1 til ryddet).
//Lade opp batteriet (full oppladning)

function rydd (index) {
    //Henter riktig robot fra array 
    let robot = model.data.robots[index]; 

    //Sjekker om det er nok batteri 
    if (robot.batteri >= 10) {
        robot.batteri -= 10; 
    //Øker antall ryddet 
        robot.ryddet += 1; 
    } else {
        alert("Denne roboten har for lite batteri!"); 
    }
     vis(); 
}

function lad(index) {
    //Henter riktig robot 
    let robot = model.data.robots[index]; 

    //Setter batteri til 100 
    robot.batteri = 100; 

    vis(); 
}

//Kan også legge til clearViewState for å nullstille input 