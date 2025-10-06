
const music = document.getElementById('bg-music');
music.volume = 0.5;
const canvas = document.getElementById('flowerCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
class Flower { constructor(){ this.x=Math.random()*canvas.width; this.y=Math.random()*canvas.height; this.size=5+Math.random()*10; this.speed=1+Math.random()*2; } draw(){ ctx.beginPath(); ctx.fillStyle='pink'; ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fill(); } update(){ this.y+=this.speed; if(this.y>canvas.height){ this.y=-10; this.x=Math.random()*canvas.width; } } }
let flowers=Array.from({length:50},()=>new Flower());
function animate(){ ctx.clearRect(0,0,canvas.width,canvas.height); flowers.forEach(f=>{f.update();f.draw();}); requestAnimationFrame(animate); }
animate();
fetch('data/wishes.json').then(res=>res.json()).then(data=>{ const container=document.getElementById('guest-wishes'); data.forEach(w=>{ const p=document.createElement('p'); p.textContent=w.name+': '+w.message; container.appendChild(p); }); });
