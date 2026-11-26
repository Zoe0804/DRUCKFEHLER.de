document.addEventListener('DOMContentLoaded',()=>{const timer=document.querySelector('[data-countdown]');if(timer){const target=new Date('2027-05-22T18:00:00+02:00').getTime();function update(){const ms=Math.max(0,target-Date.now());const days=Math.floor(ms/86400000),hrs=Math.floor(ms/3600000)%24,mins=Math.floor(ms/60000)%60,secs=Math.floor(ms/1000)%60;timer.textContent=ms?`${days} Tage · ${hrs} Std · ${mins} Min · ${secs} Sek`:'Die Ausstellung hat begonnen!'}update();setInterval(update,1000)}const dlg=document.querySelector('#lightbox');if(dlg){document.querySelectorAll('[data-lightbox]').forEach(el=>el.addEventListener('click',()=>{dlg.querySelector('img').src=el.src;dlg.querySelector('img').alt=el.alt;dlg.showModal()}));dlg.querySelector('button').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}const form=document.querySelector('#ticket-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const box=document.querySelector('#ticket-feedback');box.hidden=false;box.textContent='Danke für deine Anmeldung! Es wurde keine verbindliche Buchung ausgelöst und keine Nachricht versendet.';form.reset();box.focus();const popup=document.querySelector('#ticket-gif-popup');if(popup){popup.hidden=false;clearTimeout(window.druckfehlerPopupTimer);window.druckfehlerPopupTimer=setTimeout(()=>{popup.hidden=true},4200)}})});
document.querySelectorAll('[data-site-search]').forEach(form=>{form.addEventListener('submit',event=>{const raw=form.querySelector('input[name="suche"]').value.trim();if(!raw)return;event.preventDefault();const q=raw.toLocaleLowerCase('de-DE');const routes=[{words:['start','home','ausstellung','eröffnung','eroeffnung','druckfehler'],page:'index.html'},{words:['programm','ablauf','zeitplan','workshop','uhrzeit'],page:'programm.html'},{words:['story','geschichte','künstler','kuenstler','idee','team'],page:'story.html'},{words:['ticket','preis','kosten','anmeldung','reservierung'],page:'tickets.html'},{words:['info','anfahrt','adresse','ort','faq','frage','impressum','bildnachweis','kontakt'],page:'infos.html'}];const found=routes.find(route=>route.words.some(word=>q.includes(word)));window.location.href=found?found.page:'404.html?suche='+encodeURIComponent(raw)})});const missing=new URLSearchParams(window.location.search).get('suche');const output=document.querySelector('[data-missing-query]');if(missing&&output){output.textContent='Für „'+missing.slice(0,120)+'“ haben wir leider keinen Treffer.';output.hidden=false}

// Falt-Zine: alle Inhalte stehen schon im HTML und bleiben ohne JS lesbar.
document.querySelectorAll('[data-fold-widget]').forEach(widget=>{
 const panels=[...widget.querySelectorAll('.fold-panel')];
 const next=widget.querySelector('[data-fold-next]');
 const back=widget.querySelector('[data-fold-back]');
 const status=widget.querySelector('[data-fold-status]');
 let opened=0;
 widget.classList.add('is-interactive');
 function render(){
   panels.forEach((panel,i)=>panel.classList.toggle('is-folded',i>=opened));
   status.textContent=opened===0?'Cover · noch geschlossen':opened===panels.length?'Ganz aufgefaltet · alle 7 Stationen':`${opened} von ${panels.length} Stationen aufgeklappt`;
   back.disabled=opened===0;
   next.disabled=opened===panels.length;
   next.textContent=opened===panels.length?'Ganz geöffnet':'Weiter aufklappen';
 }
 const scroller=widget.querySelector('.fold-scroller');
 let scrollTimer;
 function follow(){clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{const target=opened?panels[opened-1]:widget.querySelector('.fold-cover');const delta=target.getBoundingClientRect().right-scroller.getBoundingClientRect().right+16;if(delta>0)scroller.scrollLeft+=delta;else if(!opened)scroller.scrollLeft=0;},550)}
 next.addEventListener('click',()=>{opened=Math.min(panels.length,opened+1);render();follow()});
 back.addEventListener('click',()=>{opened=Math.max(0,opened-1);render();follow()});
 render();
});

const popupClose=document.querySelector("#ticket-popup-close");if(popupClose)popupClose.addEventListener("click",()=>{document.querySelector("#ticket-gif-popup").hidden=true;clearTimeout(window.druckfehlerPopupTimer)});
// Keyboard access for the image gallery.
document.querySelectorAll('[data-lightbox]').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}));
