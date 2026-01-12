/* Utilizzare Postman per effettuare una richiesta HTTP a un’API REST e analizzare correttamente la risposta JSON. */
//mi definisco una variabile randomNum
let randomNum;
//definisco l'endpoint generato da postman 
const endpoint = "https://flynn.boolean.careers/exercises/api/random/int?min=1&max=10";
//mi richiamo il div numOut
const outputNum = document.getElementById("numOut");
//richiamo il button
const btn = document.getElementById("btn-gen");
//faccio una variabile per non ripetere 
btn.addEventListener('click', () => {
    axios.get(endpoint) //axios fammi una richiesta HTTP GET all'URL contenuto in const endpoint
        .then(response => { //codice da eseguire in caso di successo
            randomNum = response.data.response;
            outputNum.innerText = randomNum
        })
        .catch(error => { //messaggio di errore se qualcosa va storto
            console.error(error);

        });

})








