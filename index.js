const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordOneEL = document.getElementById("password-one");
let passwordTwoEL = document.getElementById("password-two");
let feedback = document.getElementById("clipboard-feedback")

function generatePasswords(){
    let passwordOne = randomizePassword();
    let passwordTwo = randomizePassword();
    passwordOneEL.textContent = passwordOne;
    passwordTwoEL.textContent = passwordTwo;
}

function randomizePassword(){
    password = ""
    for (let i = 0; i < 15; i++){
        let randomizer = Math.floor(Math.random()* 91);
        password += characters[randomizer]
    }
    return password;
}
passwordOneEL.addEventListener("click", function() {
    let text = passwordOneEL.textContent;
    console.log(text),
    navigator.clipboard.writeText(text);
    feedback.textContent="Erfolgreich kopiert"
    setTimeout(() => { feedback.textContent = ""; }, 2000);
});

passwordTwoEL.addEventListener("click", function() {
    let text = passwordTwoEL.textContent;
    console.log(text),
    navigator.clipboard.writeText(text);
    feedback.textContent="Erfolgreich kopiert";
    setTimeout(() => { feedback.textContent = ""; }, 2000);
});