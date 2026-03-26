const box = document.getElementById("box");
const body = document.getElementById("body")

box.addEventListener("click", () => {
  const randomColor = `rgb(${Math.floor(Math.random()*256)}, 
                            ${Math.floor(Math.random()*256)}, 
                            ${Math.floor(Math.random()*256)})`;

  body.style.backgroundColor = randomColor;
});
// __________________________________________________________
const plus = document.getElementById("plus");
const moins = document.getElementById("moins");
const para = document.getElementById("para");
let compt =0;
plus.addEventListener("click",()=>{
    compt+=1
    para.innerHTML=compt
})
moins.addEventListener("click",()=>{
    compt-=1
    para.innerHTML=compt
})
para.innerHTML=compt
// --------------------------------------------------------------
const input = document.getElementById("input")
const afichage =document.getElementById("afichage")
input.addEventListener("input",(e)=>{
    afichage.innerHTML=e.target.value
})
// __________________________________________________________
const mode = document.getElementById("mode")
const card = document.getElementById("card")

mode.addEventListener("click", () => {
  card.classList.toggle("noir");

  if (card.classList.contains("noir")) {
    mode.textContent = "Light";
  } else {
    mode.textContent = "Dark";
  }
});