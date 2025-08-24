const button = document.getElementById("button");
const result = document.getElementById("result");
let names = ["Alhagie","Adama","Awa","Ebrima","Fatoumatta"];


button.onclick = function(){
  const randomIndex = Math.floor(Math.random() * names.length);
  const randomName = names[randomIndex];

  result.textContent = `🎊🎊🎊The name chosen is ${randomName}`;

};