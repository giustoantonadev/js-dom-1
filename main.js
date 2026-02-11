console.log('it works');
/*
Inseriamo in pagina l’immagine della lampadina spenta che trovate in allegato e accanto un bottone con la scritta “Accendi”.

Al click del bottone, la lampadina dovrà accendersi (dovremo quindi utilizzare l’immagine della lampadina accesa, sempre in allegato)

BONUS

Facciamo accendi e spegni:

Al primo click la lampadina si accende e nel bottone compare la scritta "Spegni",
Al secondo click la lampadina si spegne e nel bottone compare la scritta "Accendi",
E così via...
*/
//crea variabile prendendo il valore tramite l'id con .getElementByIt()
const buttonEl = document.getElementById('on-off')
//crea variabile prendendo il valore tramite .querySelector che prende il primo elemento che in questo caso ha la classe "the-lamp"
const imageEl = document.querySelector('.the-lamp')

console.log(buttonEl);
console.log(imageEl);
//aggiunge un evento dinamico al bottone: quando viene clickato cambia l'immagine di partenza con una nuova inserita nella funzione
/* buttonEl.addEventListener('click', function () {

    imageEl.src = "./img/yellow_lamp.png"
}) */
//crea una variabile con valore booleano 
let itsOn = false;
//aggiunge evento dinamico al bottone, quando viene premuto
buttonEl.addEventListener('click', function () {
    //SE il valore booleano è uguale a false allora premendo il tasto l'immagine diventerà quella della lampadina accesa, cambiando anche nome bottone da accendi a spegni
    if (itsOn === false) {
        imageEl.src = "./img/yellow_lamp.png"
        buttonEl.textContent = 'Spegni'
        document.body.style.backgroundColor = 'grey'
        itsOn = true
        //cambia il valore booleano in true
        //ALTRIMENTI l'immagine diventerà quella della lampadina spenta, con il tasto che diventa accendi 
    } else {
        imageEl.src = "./img/white_lamp.png"
        buttonEl.textContent = 'Accendi'
        document.body.style.backgroundColor = 'black'
        itsOn = false
        //e cambia il valore booleano in false
    }
})


//versione con .includes
/* buttonEl.addEventListener('click', function () {
    if (imageEl.src.includes('white')) {
        imageEl.src = './img/yellow_lamp.png'
    } else{
        imageEl.src = './img/white_lamp.png'
    }
}) */