//View
////View: Vis robotstatus (navn, batteri, gjenstander).

vis(); 

function vis() {
    let html = ""; 

    html = /*HTML*/`
    <h2>Rydderobot simulator</h2>
    <br> 
    `; 


//Loop gjennom alle roboter 
for (let i = 0; i < model.data.robots.length; i++) {
    //Henter en robot om gangen 
    let r = model.data.robots[i]; 

    //Lager HTML for hver robot 
    html += `
    <div> 
    ${r.navn} | ${r.batteri} | ${r.ryddet}
    <button onclick="rydd(${i})">Rydd</button>
    <button onclick="lad(${i})">Lad</button> 
    </div> 
    `; 
}
//Oppdaterer siden 
model.app.innerHTML = html; 
}