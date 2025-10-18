const card= document.createElement('grid')
fetch('https://hp-api.onrender.com/api/characters')
.then(r=>r.json())
.then (d =>  {
document.getElementById('loading').remove();
d.filter(p=>p.image).forEach(p =>{
   const card=document.createElement('div')
    card.className = 'card';
    card.innerHTML =`
    <div class="portrait "> <img src=${p.image} alt=${p.name }></img></div>
      <div class="name">${p.name}</div>
      <div class="house">${p.house}</div>
      <div class="actor">${p.actor}</div>
      <div class="alive">${p.alive}</div></>`
      grid.append(card)
});
});




