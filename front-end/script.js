async function loadCollection(){
    try{
      const res = await fetch('/api/collection');
      const items = await res.json();
      const grid = document.getElementById('itemsGrid');
      grid.innerHTML = items.map(i=>`
        <div class="card">
          <img src="${i.image}" alt="${i.title}" />
          <h4>${i.title}</h4>
          <p style="color:#6b7280">${i.desc}</p>
        </div>
      `).join('');
    }catch(e){
      console.error(e);
      document.getElementById('itemsGrid').innerHTML = '<p style="color:#fff">Nu s-au putut încărca produsele.</p>';
    }
  }
  
  document.addEventListener('DOMContentLoaded',()=>{
    loadCollection();
  
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', async (ev)=>{
      ev.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      try{
        const res = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
        const json = await res.json();
        document.getElementById('contactResult').textContent = json.message || 'Trimis';
        form.reset();
      }catch(err){
        document.getElementById('contactResult').textContent = 'Eroare la trimitere.';
      }
    });
  
    document.getElementById('exploreBtn').addEventListener('click',()=>window.location.href='#collection');
    document.getElementById('fullCollectionBtn').addEventListener('click',()=>window.location.href='#collection');
  });
  