for(let i=0;i<40;i++){

let heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.animationDelay=Math.random()*8+"s";

heart.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(heart);

}
window.addEventListener("scroll",()=>{

let reveals=document.querySelectorAll(".reveal");

reveals.forEach((element)=>{

let windowHeight=window.innerHeight;

let top=element.getBoundingClientRect().top;

if(top<windowHeight-100){

element.classList.add("active");

}

});

});
function acepto(){

for(let i=0;i<150;i++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*40)+"px";

heart.style.zIndex="9999";

document.body.appendChild(heart);

heart.animate(

[
{transform:"translateY(0)"},
{transform:"translateY(-120vh)"}
],

{
duration:4000,
iterations:1
}

);

}

setTimeout(()=>{

document.body.innerHTML=`

<div class="final-romantico">

<h1>❤️</h1>

<h2>Gracias por decir que sí ❤️</h2>

<p>
Prometo seguir creando recuerdos contigo.
</p>

</div>

`;

},2000);

}
for(let i=0;i<25;i++){

let star=document.createElement("div");

star.classList.add("sparkle");

star.innerHTML="✨";

star.style.left=Math.random()*100+"%";

star.style.animationDelay=Math.random()*6+"s";

document.body.appendChild(star);

}
document.addEventListener("click",()=>{

let musica=document.getElementById("musica");

if(musica){
musica.play();
}

},{once:true});