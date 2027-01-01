{
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const F=window.FIRMA,B=window.BIDANG.senarai,P=window.PEGUAM;

/* menu telefon */
const nav=$('nav'),mb=$('#menu'),tutup=()=>{nav.classList.remove('buka');mb.setAttribute('aria-expanded','false')};
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('buka'));
nav.onclick=e=>{if(e.target.closest('a'))tutup()};
addEventListener('keydown',e=>{if(e.key==='Escape')tutup()});

/* bidang amalan */
const pilih=$('.pilih'),butir=$('.butir');
pilih.innerHTML=B.map(b=>`<button role="tab" id="t-${b.id}" aria-controls="butir"><b>${esc(b.nama)}</b><span>${esc(b.ringkas)}</span></button>`).join('');
const papar=i=>{const b=B[i];
  [...pilih.children].forEach((x,k)=>{x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1});
  butir.setAttribute('aria-labelledby','t-'+b.id);
  butir.innerHTML=`<h3>${esc(b.nama)}</h3><p>${esc(b.huraian)}</p><div class="dua"><div><h4>Urusan yang lazim</h4><ul>${b.urusan.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="kertas"><h4>Dokumen untuk dibawa</h4><ul>${b.dokumen.map((x,k)=>`<li><label><input type="checkbox" id="c-${b.id}-${k}">${esc(x)}</label></li>`).join('')}</ul></div></div>
  <div><a class="btn putih" href="#janji-temu">Buat janji temu untuk urusan ini</a></div>`;
  butir.querySelector('.btn').onclick=()=>{$('#f-urusan').value=b.nama}};
pilih.onclick=e=>{const x=e.target.closest('button');if(x){papar([...pilih.children].indexOf(x));if(innerWidth<=900)butir.scrollIntoView({block:'start'})}};
pilih.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();
  const n=([...pilih.children].indexOf(document.activeElement)+d+B.length)%B.length;papar(n);pilih.children[n].focus()};
papar(0);

/* peguam */
const siluet='<svg viewBox="0 0 200 210" aria-hidden="true"><circle cx="100" cy="72" r="40"/><path d="M14 210c0-54 34-82 86-82s86 28 86 82z"/><path d="M86 130h28l-6 34 8 46H84l8-46z" fill="#e9e7ec"/></svg>';
$('.org').innerHTML=P.senarai.map(p=>`<li><div class="foto">${p.foto?`<img src="${esc(p.foto)}" alt="${esc(p.nama)}">`:siluet}</div><h3>${esc(p.nama)}</h3><p class="j">${esc(p.jawatan)}</p><p>${esc(p.bidang)}</p><p>${esc(p.kelayakan)}</p></li>`).join('');
$('#nota-bidang').hidden=!window.BIDANG.contoh;$('#nota-peguam').hidden=!P.contoh;

/* maklumat pejabat */
$('.info').innerHTML=[['Telefon',F.telefon],['WhatsApp',F.whatsapp&&'+'+F.whatsapp],['Emel',F.emel],['Alamat pejabat',F.alamat],['Waktu pejabat',F.waktu]]
 .map(([a,b])=>`<div><dt>${a}</dt><dd${b?'':' class="x"'}>${esc(b||'Belum diisi')}</dd></div>`).join('')+(F.peta?`<div><dt>Peta</dt><dd><a href="${esc(F.peta)}">Buka Google Maps</a></dd></div>`:'');

/* borang */
const d=new Date(),hari=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
$('#f-tarikh').min=hari;
$('form').onsubmit=e=>{e.preventDefault();
  const v=i=>$('#f-'+i).value.trim(),t=v('tarikh')&&new Date(v('tarikh')+'T00:00').toLocaleDateString('ms-MY',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const m=['Salam, saya ingin membuat janji temu dengan Nurul Husna & Partners.','','Nama: '+v('nama'),'Telefon: '+v('tel'),'Urusan: '+v('urusan'),t&&'Tarikh pilihan: '+t,v('masa')&&'Masa: '+v('masa'),v('nota')&&'Ringkasan: '+v('nota')].filter((x,i)=>x||i===1).join('\n');
  $('#hasil pre').textContent=m;
  const w=$('#wa');w.hidden=!F.whatsapp;if(F.whatsapp)w.href='https://wa.me/'+F.whatsapp+'?text='+encodeURIComponent(m);
  $('#hasil p').textContent=F.whatsapp?'Mesej anda sudah sedia. Tekan butang WhatsApp untuk menghantarnya.':'Mesej sudah sedia, tetapi belum dihantar: nombor WhatsApp firma belum diisi.';
  $('#hasil').hidden=false;$('#hasil').scrollIntoView({block:'nearest'})};
$('#salin').onclick=async e=>{let ok=true;try{await navigator.clipboard.writeText($('#hasil pre').textContent)}catch{ok=false}
  e.target.textContent=ok?'Sudah disalin':'Tidak dapat salin, pilih teks di atas'};
$('#tahun').textContent=d.getFullYear();
}
