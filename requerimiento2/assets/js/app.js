function verficarStickers(){

    let msg = document.querySelector('.msg-text');
    let catstickers = document.querySelector('.cat');
    let dogstickers = document.querySelector('.dog');
    let rabbitstickers = document.querySelector('.rabbit');

    if (catstickers.value == "") {
        catstickers.value = 0;
    }
    if (dogstickers.value == "") {
        dogstickers.value = 0;
    }
    if (rabbitstickers.value == "") {
        rabbitstickers.value = 0;
    }

    let totalstickers = Number(catstickers.value) + Number(dogstickers.value) + Number(rabbitstickers.value);

    if (totalstickers <= 10) {
        msg.innerHTML = "Llevas " + totalstickers + " stickers";
    }
    else{
        msg.innerHTML = "Llevas demasiados stickers";
    }
}