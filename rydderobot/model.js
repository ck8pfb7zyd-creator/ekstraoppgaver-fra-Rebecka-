//Oppgave 4. Rydderobot Simulator Du styrer en gjeng små roboter som rydder et rotete rom!
//Model: Lag en Robot-liste med navn, batterinivå og antall gjenstander ryddet.


//Model
const model = {
    //Referanse til HTML så man slipper å skrige getElementBYId hver gang 
    app: document.getElementById("app"), 
    viewState: {}, 

    data: {
        robots: [
            {navn: "Bot1", batteri: 100, ryddet: 0}, 
            {navn: "Bot2", batteri: 100, ryddet: 0},
            {navn: "Bot3", batteri: 100, ryddet: 0},
            {navn: "Bot4", batteri: 100, ryddet: 0}

        ]
    }
}; 





    
