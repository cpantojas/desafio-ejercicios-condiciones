function verificarPassword(){
    let msg = document.querySelector('.msg-text');
    let passwordOne = document.querySelector('.pwd-one');
    let passwordTwo = document.querySelector('.pwd-two');
    let passwordThree = document.querySelector('.pwd-three');
    let password = passwordOne.value + passwordTwo.value + passwordThree.value;

    if (password == "911") {
        msg.innerHTML = "Password 1 correcto";
    }
    else if (password == "714") {
        msg.innerHTML = "Password 2 correcto";
    }
    else{
        msg.innerHTML = "Password incorrecto";
    }
}