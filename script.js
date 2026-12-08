// ===== EDIT THESE =====
var WHATSAPP_NUMBER = "977XXXXXXXXXX"; // country code + number, digits only (e.g. 9779812345678)
var CURRENCY = "NPR";
// Set a price (a number) on any product below to show it and total the cart.
var PRODUCTS = [
 {id:"b1",cat:"bouquet",kind:"bouquet",color:"#C94F6D",name:"Classic Rose Bouquet",desc:"Romantic roses, wrapped and ribboned.",price:null},
 {id:"b2",cat:"bouquet",kind:"bouquet",color:"#E9A0B0",name:"Blush Pink Bouquet",desc:"Soft pink blooms for gentle, happy moments.",price:null},
 {id:"b3",cat:"bouquet",kind:"bouquet",color:"#F0B429",name:"Sunshine Bouquet",desc:"Bright yellow flowers that lift any day.",price:null},
 {id:"b4",cat:"bouquet",kind:"bouquet",color:"#B9A6E0",name:"Pastel Dream Bouquet",desc:"Dreamy pastel mix, ideal for gifts and events.",price:null},
 {id:"b5",cat:"bouquet",kind:"bouquet",color:"#F28C6F",name:"Mixed Garden Bouquet",desc:"A cheerful mix of seasonal flowers.",price:null},
 {id:"m1",cat:"material",kind:"ribbon",color:"#C94F6D",name:"Satin Ribbon Roll",desc:"Smooth ribbon for bows and bouquet wrapping.",price:null},
 {id:"m2",cat:"material",kind:"paper",color:"#E9A0B0",name:"Wrapping Paper",desc:"Pretty sheets to wrap your bouquet.",price:null},
 {id:"m3",cat:"material",kind:"sleeve",color:"#B9A6E0",name:"Cellophane Sleeves",desc:"Clear wrap for a neat, finished look.",price:null},
 {id:"m4",cat:"material",kind:"foam",color:"#6f8f74",name:"Floral Foam",desc:"Holds flowers fresh and in place.",price:null},
 {id:"m5",cat:"material",kind:"stems",color:"#F28C6F",name:"Artificial Flower Stems",desc:"Lasting blooms for everlasting bouquets.",price:null},
 {id:"m6",cat:"material",kind:"tape",color:"#6f8f74",name:"Floral Tape & Wire",desc:"Bind and shape stems with ease.",price:null},
 {id:"m7",cat:"material",kind:"tag",color:"#C94F6D",name:"Gift Tags & Cards",desc:"Add your message to the bouquet.",price:null}
];
// ======================
var cart = {}, filter = "all", lastFocus = null;
var $ = function(id){return document.getElementById(id)};
var K = "#5B2A44";
function art(k,c){
 var s='<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
 if(k==="bouquet"){
  s+='<g stroke="#6f8f74" stroke-width="4" stroke-linecap="round"><path d="M80 110 L80 50"/><path d="M80 110 L50 62"/><path d="M80 110 L110 62"/><path d="M80 110 L35 80"/><path d="M80 110 L125 80"/></g>';
  s+='<g fill="'+c+'"><circle cx="80" cy="42" r="17"/><circle cx="48" cy="56" r="15"/><circle cx="112" cy="56" r="15"/><circle cx="32" cy="80" r="13"/><circle cx="128" cy="80" r="13"/></g><g fill="#FBF3EE" opacity=".7"><circle cx="80" cy="42" r="5"/><circle cx="48" cy="56" r="4"/><circle cx="112" cy="56" r="4"/></g>';
  s+='<path d="M40 88 L120 88 L92 148 L68 148 Z" fill="#fff" stroke="'+K+'" stroke-width="3" stroke-linejoin="round"/><path d="M62 108 L98 108" stroke="'+c+'" stroke-width="7" stroke-linecap="round"/>';
 }else if(k==="ribbon"){
  s+='<circle cx="80" cy="76" r="52" fill="'+c+'"/><g fill="none" stroke="#fff" stroke-width="3"><circle cx="80" cy="76" r="40"/><circle cx="80" cy="76" r="28"/><circle cx="80" cy="76" r="16"/></g><circle cx="80" cy="76" r="6" fill="#fff"/><path d="M96 124 C110 146 130 136 140 152" fill="none" stroke="'+K+'" stroke-width="9" stroke-linecap="round"/>';
 }else if(k==="paper"){
  s+='<rect x="30" y="40" width="80" height="90" rx="6" fill="'+c+'" transform="rotate(-8 70 85)"/><rect x="48" y="34" width="80" height="90" rx="6" fill="#fff" stroke="'+K+'" stroke-width="3"/><g fill="'+c+'"><circle cx="70" cy="58" r="6"/><circle cx="100" cy="58" r="6"/><circle cx="85" cy="82" r="6"/><circle cx="70" cy="104" r="6"/><circle cx="100" cy="104" r="6"/></g>';
 }else if(k==="sleeve"){
  s+='<path d="M80 22 L132 138 L28 138 Z" fill="#fff" fill-opacity=".6" stroke="'+K+'" stroke-width="3" stroke-linejoin="round"/><path d="M80 22 L80 138" stroke="'+c+'" stroke-width="5"/><path d="M52 84 L108 84" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>';
 }else if(k==="foam"){
  s+='<path d="M30 70 L70 50 L130 62 L90 84 Z" fill="#8fb095"/><path d="M30 70 L90 84 L90 130 L30 112 Z" fill="'+c+'"/><path d="M90 84 L130 62 L130 108 L90 130 Z" fill="#587a5e"/><g fill="#fff" opacity=".7"><circle cx="50" cy="96" r="4"/><circle cx="70" cy="104" r="4"/></g>';
 }else if(k==="stems"){
  s+='<g stroke="#6f8f74" stroke-width="4" stroke-linecap="round"><path d="M50 140 L50 66"/><path d="M80 140 L80 40"/><path d="M110 140 L110 70"/></g><g fill="'+c+'"><circle cx="50" cy="58" r="14"/><circle cx="80" cy="32" r="16"/><circle cx="110" cy="62" r="14"/></g><g fill="#fff" opacity=".75"><circle cx="50" cy="58" r="4"/><circle cx="80" cy="32" r="5"/><circle cx="110" cy="62" r="4"/></g><ellipse cx="64" cy="108" rx="12" ry="6" fill="#6f8f74" transform="rotate(-30 64 108)"/>';
 }else if(k==="tape"){
  s+='<circle cx="68" cy="82" r="44" fill="'+c+'"/><circle cx="68" cy="82" r="20" fill="#FBF3EE"/><path d="M110 98 C128 98 134 116 148 118" fill="none" stroke="'+c+'" stroke-width="12" stroke-linecap="round"/><path d="M30 138 Q80 118 138 140" fill="none" stroke="'+K+'" stroke-width="3"/>';
 }else{
  s+='<rect x="38" y="30" width="84" height="104" rx="10" fill="#fff" stroke="'+K+'" stroke-width="3"/><circle cx="80" cy="48" r="7" fill="#FBF3EE" stroke="'+K+'" stroke-width="3"/><path d="M80 41 C70 18 100 14 92 4" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round"/><path d="M56 80 H104 M56 98 H92 M56 116 H100" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>';
 }
 return s+'</svg>';
}
function money(n){return CURRENCY+" "+n.toLocaleString()}
function find(id){return PRODUCTS.filter(function(p){return p.id===id})[0]}
function renderGrid(){
 var h="";
 PRODUCTS.forEach(function(p){
  if(filter!=="all"&&p.cat!==filter)return;
  h+='<article class="card"><div class="art">'+art(p.kind,p.color)+'</div><div class="body"><span class="tag">'+(p.cat==="bouquet"?"Bouquet":"Material")+'</span><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="row"><span class="price">'+(p.price!=null?money(p.price):"Ask for price")+'</span><button class="btn" data-add="'+p.id+'">Add to cart</button></div></div></article>';
 });
 $("grid").innerHTML=h;
}
function total(){var n=0,sum=0,priced=true;Object.keys(cart).forEach(function(id){var p=find(id);n+=cart[id];if(p.price!=null)sum+=p.price*cart[id];else priced=false});return{n:n,sum:sum,priced:priced}}
function renderCart(){
 var ids=Object.keys(cart),h="",t=total();
 ids.forEach(function(id){var p=find(id);h+='<div class="it"><div><b>'+p.name+'</b><div class="note" style="margin:0">'+(p.price!=null?money(p.price):"Price on request")+'</div></div><div class="qty"><button data-dec="'+id+'" aria-label="Remove one">−</button><span>'+cart[id]+'</span><button data-inc="'+id+'" aria-label="Add one">+</button></div></div>'});
 $("items").innerHTML=ids.length?h:'<div class="empty">Your cart is empty.<br>Add something lovely from the shop.</div>';
 $("count").textContent=t.n;
 $("cartFoot").hidden=!ids.length;
 $("fab").hidden=!ids.length;
 $("fab").textContent="Confirm order ("+t.n+")";
 $("orderBtn").textContent="Order now ("+t.n+(t.n===1?" item":" items")+")";
}
function openCart(){lastFocus=document.activeElement;$("drawer").classList.add("on");$("scrim").classList.add("on");$("drawer").setAttribute("aria-hidden","false");$("closeCart").focus()}
function closeAll(){$("drawer").classList.remove("on");$("scrim").classList.remove("on");$("modal").classList.remove("on");$("drawer").setAttribute("aria-hidden","true");if(lastFocus)lastFocus.focus()}
function lines(){return Object.keys(cart).map(function(id){var p=find(id);return cart[id]+" x "+p.name+(p.price!=null?" ("+money(p.price*cart[id])+")":"")})}
function openForm(){
 var t=total(),h=lines().map(function(l){return "• "+l}).join("<br>");
 if(t.priced)h+="<br><b>Total: "+money(t.sum)+"</b>";
 $("sum").innerHTML=h;$("drawer").classList.remove("on");$("modal").classList.add("on");$("fn").focus();
}
document.addEventListener("click",function(e){
 var t=e.target.closest("button");if(!t)return;
 if(t.dataset.add){cart[t.dataset.add]=(cart[t.dataset.add]||0)+1;renderCart();var o=t.textContent;t.textContent="Added ✓";setTimeout(function(){t.textContent=o},900)}
 else if(t.dataset.inc){cart[t.dataset.inc]++;renderCart()}
 else if(t.dataset.dec){if(--cart[t.dataset.dec]<=0)delete cart[t.dataset.dec];renderCart()}
 else if(t.dataset.f){filter=t.dataset.f;document.querySelectorAll(".tab").forEach(function(b){b.setAttribute("aria-pressed",b===t?"true":"false")});renderGrid()}
});
$("openCart").onclick=openCart;$("closeCart").onclick=closeAll;$("closeModal").onclick=closeAll;$("scrim").onclick=closeAll;$("orderBtn").onclick=openForm;$("fab").onclick=openForm;
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
$("form").addEventListener("submit",function(e){
 e.preventDefault();
 var t=total(),m="Hello Oohribbonrolls! I would like to order:\n"+lines().map(function(l){return "- "+l}).join("\n");
 if(t.priced)m+="\nTotal: "+money(t.sum);
 m+="\n\nName: "+$("fn").value.trim()+"\nPhone: "+$("fp").value.trim()+"\nAddress: "+$("fa").value.trim();
 if($("fd").value)m+="\nDelivery date: "+$("fd").value;
 if($("fm").value.trim())m+="\nNote: "+$("fm").value.trim();
 window.open("https://wa.me/"+WHATSAPP_NUMBER.replace(/\D/g,"")+"?text="+encodeURIComponent(m),"_blank");
});
$("heroArt").innerHTML=art("bouquet","#C94F6D");
renderGrid();renderCart();
