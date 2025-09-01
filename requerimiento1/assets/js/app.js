function cambiaBorde() {
    const img = document.querySelector('img');
    if (img.style.border === '2px solid red') {
        img.style.border = '';
    } else {
        img.style.border = '2px solid red';     
    }
}