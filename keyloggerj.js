console.log("jjjh")

let a = document.getElementById("buttonstart");
 const b = document.getElementById("buttonstop");
 const c = document.getElementById("buttlog1");
 const d = document.getElementById("buttlog2");

 a.addEventListener("click",()=>{
  document.addEventListener("keydown",keydon)

document.addEventListener("keyup",keyup);
a.disabled = true;
b.disabled=false;
})


b.addEventListener("click",()=>{
  document.removeEventListener("keydown",keydon)

document.removeEventListener("keyup",keyup);
c.textContent="";
d.textContent="";
b.disabled = true;
a.disabled = false;
})

function keyup(e){
  c.textContent = `${e.key} is released up`;
  d.textContent = "key is released";
}

function keydon(e){
  c.textContent= `${e.key} is pressed down`;
  d.textContent="key is pressed";
}