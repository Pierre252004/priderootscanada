(()=>{
const lang=document.documentElement.lang, fr=lang==='fr', page=document.body.dataset.page;
const nav=document.querySelector('nav'),menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
// Support older shared hash URLs, but never intercept in-page anchors.
if(page==='home'&&location.hash){let r=location.hash.slice(1),l=lang;if(r.startsWith('fr/')){l='fr';r=r.slice(3);}if(r.startsWith('en/')){l='en';r=r.slice(3);}if(/^(home|about|programs|pride-atlas|our-team|membership|contact|team\/(dakota|via|lexi|zoe|jason))$/.test(r)){location.replace((l==='fr'?'fr-':'')+(r==='home'?'index':r.replace('team/','team-'))+'.html');return;}}
if(page==='pride-atlas'){try{initAtlas(lang);}catch(e){console.error(e);document.querySelector('#atlas-map-status').textContent=fr?'Carte indisponible. Réessayez après avoir vérifié votre connexion.':'Map unavailable. Check your internet connection and try again.';}}
if(page==='membership'){try{initMembership(lang);}catch(e){console.error(e);document.querySelector('.membership').insertAdjacentHTML('beforeend','<p role="alert">'+(fr?'Le formulaire est indisponible. Écrivez à ':'The form is unavailable. Email ')+'<a href="mailto:info@priderootscanada.ca">info@priderootscanada.ca</a>.</p>');}}
for(const form of document.querySelectorAll('form[action*="formsubmit.co"]')){
 const next=page==='membership'?(fr?'adhesion-merci.html':'membership-thank-you.html'):(fr?'merci.html':'thank-you.html');
 let field=form.querySelector('[name="_next"]');if(!field){field=document.createElement('input');field.type='hidden';field.name='_next';form.append(field);}field.value=new URL(next,location.href).href;
 let status=form.querySelector('.form-status');if(!status){status=document.createElement('p');status.className='form-status';status.setAttribute('role','status');form.append(status);}
 form.addEventListener('submit',e=>{if(location.protocol==='file:'){e.preventDefault();status.textContent=fr?'Publiez le site sur GitHub Pages avant d’envoyer le formulaire.':'Deploy the site on GitHub Pages before submitting this form.';return;}status.textContent=fr?'Transmission au service de formulaire…':'Opening secure form submission…';});
}
})();
