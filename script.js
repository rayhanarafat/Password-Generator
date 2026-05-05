let characters = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
  "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
  "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
  "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@",
  "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "}",
  "[", "]", "|", ":", ";", "<", ">", "?", "."
];

let resultOne = document.getElementById("result_one")
let resultTwo = document.getElementById("result_two")


let randomNumOne 
let  randomNumTwo 

function generateNum() {
  let randomNum = Math.floor(Math.random() * characters.length)
  return randomNum
}



let newPassOne = ""
let newPassTwo = ""

function finalPass(){
    for (let i = 0; i < 15; i++){
    randomNumOne = generateNum()
    randomNumTwo = generateNum()
    newPassOne += characters[randomNumOne]
    newPassTwo += characters[randomNumTwo]
  }
  }

function generatePass(){
  if(newPassOne.length < 1 && newPassTwo.length < 1){
  finalPass()
  
}else {
  newPassOne = ""
  newPassTwo = ""
  finalPass()
}

  resultOne.textContent = newPassOne
  resultTwo.textContent = newPassTwo
}




resultOne.addEventListener("click", () => {
  navigator.clipboard.writeText(newPassOne)
  alert("Password Copied")
})

resultTwo.addEventListener("click", () => {
  navigator.clipboard.writeText(newPassTwo);
  alert("Password copied!");
});