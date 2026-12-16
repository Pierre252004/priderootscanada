/* Public resource directory. Coordinates intentionally represent city centres.
   Review and replace with approved public-location coordinates before publishing exact pins. */
const atlasLocations = [
 {name:'Kind Space',city:'Ottawa',province:'Ontario',category:'Community centre',lat:45.4215,lng:-75.6972,url:'https://www.kindspace.ca/contact'},
 {name:'The 519',city:'Toronto',province:'Ontario',category:'Community centre',lat:43.6532,lng:-79.3832,url:'https://www.the519.org/'},
 {name:'QMUNITY',city:'Vancouver',province:'British Columbia',category:'Community centre',lat:49.2827,lng:-123.1207,url:'https://www.qmunity.ca/contact'},
 {name:'Pride Centre of Edmonton',city:'Edmonton',province:'Alberta',category:'Community centre',lat:53.5461,lng:-113.4938,url:'https://pridecentreofedmonton.ca/'},
 {name:'Rainbow Refugee',city:'Vancouver',province:'British Columbia',category:'Support & advocacy',lat:49.275,lng:-123.112,url:'https://www.rainbowrefugee.com/'}
];
let atlasMap=null;
function destroyAtlas(){if(atlasMap){atlasMap.remove();atlasMap=null;}}
function initAtlas(language='en'){
 const fr=language==='fr'; const tr=(en,frText)=>fr?frText:en;
 const cat=i=>tr(i.category,i.category==='Community centre'?'Centre communautaire':'Soutien et défense des droits');
 const province=i=>fr&&i.province==='British Columbia'?'Colombie-Britannique':i.province;

 const search=document.getElementById('atlas-search'),category=document.getElementById('atlas-category'),list=document.getElementById('atlas-list'),count=document.getElementById('atlas-count'),status=document.getElementById('atlas-map-status');
 const markers=new Map(); let layer;
 if(window.L){
 atlasMap=L.map('atlas-map',{scrollWheelZoom:false}).setView([56,-96],3);
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(atlasMap);
 tiles.on('tileerror',()=>{status.textContent=tr('Some map tiles could not load. The resource directory remains available.','Certaines tuiles de la carte sont indisponibles. Le répertoire reste accessible.');});
 layer=L.layerGroup().addTo(atlasMap);
 requestAnimationFrame(()=>atlasMap?.invalidateSize());
 }else{status.textContent=tr('The map library could not load. Check your internet connection; you can still browse the directory.','La carte n’a pas pu charger. Vérifiez votre connexion Internet; le répertoire reste accessible.');}
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function element(tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;}
 function website(item){const a=element('a',tr('Visit official website ↗','Visiter le site officiel ↗'));a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';return a;}
 function show(){
 const q=normalize(search.value.trim());const matches=atlasLocations.filter(i=>(!category.value||i.category===category.value)&&normalize([i.name,i.city,i.province,i.category,province(i),cat(i)].join(' ')).includes(q));
 list.replaceChildren();markers.clear();if(layer)layer.clearLayers();count.textContent=fr?`${matches.length} ressource${matches.length===1?'':'s'} trouvée${matches.length===1?'':'s'}`:`${matches.length} resource${matches.length===1?'':'s'} found`;
 for(const item of matches){
 const card=element('article','','atlas-result');card.append(element('small',cat(item)),element('h3',item.name),element('p',`${item.city}, ${province(item)}`));
 if(atlasMap){const marker=L.circleMarker([item.lat,item.lng],{radius:10,color:'#fff',weight:2,fillColor:item.category==='Community centre'?'#7036a1':'#16775c',fillOpacity:1}).addTo(layer);const popup=element('div','');popup.append(element('strong',item.name),element('p',`${item.city}, ${province(item)} — ${tr('approximate location','emplacement approximatif')}`),website(item));marker.bindPopup(popup);markers.set(item,marker);const btn=element('button',tr('Show on map','Afficher sur la carte'),'atlas-button');btn.type='button';btn.addEventListener('click',()=>{atlasMap.setView([item.lat,item.lng],11);marker.openPopup();document.getElementById('atlas-map').scrollIntoView({block:'nearest'});});card.append(btn);}
 card.append(website(item));list.append(card);
 }
 if(!matches.length)list.append(element('p',tr('No matching resources. Try a different search or category.','Aucune ressource correspondante. Essayez une autre recherche ou catégorie.')));
 if(atlasMap&&matches.length){if(matches.length===1)atlasMap.setView([matches[0].lat,matches[0].lng],10);else atlasMap.fitBounds(matches.map(i=>[i.lat,i.lng]),{padding:[35,35],maxZoom:10});}
 }
 search.addEventListener('input',show);category.addEventListener('change',show);document.getElementById('atlas-reset').addEventListener('click',()=>{search.value='';category.value='';show();if(atlasMap)atlasMap.setView([56,-96],3);});show();
}
