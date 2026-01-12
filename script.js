//ESEMPIO CON PAROLE CASUALI//

//mi creo una variabile randomWord
let randomWord;

//definisco l'endpoint
const endpoint = "https://flynn.boolean.careers/exercises/api/random/word";
//richiamo il div contenitore
const wordOut = document.getElementById("container");
//richiamo il bottone generatore
const btnGen = document.getElementById("btn");


//parte la chiamata
btnGen.addEventListener('click',  () =>{
    
    axios.get(endpoint)
        .then(res =>{
            randomWord = res.data.response;
            console.log(randomWord);
            wordOut.innerText = randomWord;
             
        })
        .catch(error => {
            console.error(error);
        })

})