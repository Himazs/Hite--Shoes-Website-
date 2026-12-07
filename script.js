const products = [
 {id:1,name:"Velocity 2.0",type:"Running Shoes",category:"running",price:140,rating:4.9,reviews:342,tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"},
 {id:2,name:"Urban Flex",type:"Lifestyle Sneakers",category:"lifestyle",price:120,rating:4.8,reviews:271,image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=85"},
 {id:3,name:"Force Trainer",type:"Training Shoes",category:"training",price:110,rating:4.7,reviews:187,image:"https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=85"},
 {id:4,name:"Cloud Walk",type:"Lifestyle Sneakers",category:"lifestyle",price:130,rating:4.8,reviews:156,image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=85"},
 {id:5,name:"Enduro Trail",type:"Trail Running Shoes",category:"running",price:160,rating:4.9,reviews:211,image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=85"}
];
let cart = JSON.parse(localStorage.getItem("stryde-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("stryde-wishlist") || "[]");
let activeFilter = "all";
let searchTerm = "";
const $ = s => document.querySelector(s);
const money = n => "$" + n.toFixed(2);

function renderProducts(){
 const list = products.filter(p => (activeFilter==="all" || p.category===activeFilter) && (p.name+" "+p.type).toLowerCase().includes(searchTerm));
 $("#product-heading").textContent = activeFilter==="all" ? "Best Sellers" : activeFilter[0].toUpperCase()+activeFilter.slice(1);
 $("#product-grid").innerHTML = list.map(p=>`<article class="product-card">
   <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="tag">${p.tag}</span>`:""}<button class="heart ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div>
   <div class="product-info"><h3>${p.name}</h3><p>${p.type}</p><div class="price">${money(p.price)}</div><div class="rating">★★★★★ <small>(${p.reviews})</small></div><button class="primary-btn add-btn" data-add="${p.id}" style="margin-top:10px;padding:8px 10px;font-size:8px">ADD TO BAG&nbsp; +</button></div>
 </article>`).join("");
 $("#empty-state").hidden = list.length>0;
}
function persist(){localStorage.setItem("stryde-cart",JSON.stringify(cart));localStorage.setItem("stryde-wishlist",JSON.stringify(wishlist));}
function updateCart(){
 const count=cart.reduce((a,x)=>a+x.qty,0);
 $("#cart-count").textContent=count;$("#drawer-count").textContent=`(${count})`;
 $("#subtotal").textContent=money(cart.reduce((a,x)=>a+x.qty*products.find(p=>p.id===x.id).price,0));
 $("#cart-items").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-line"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button></div>`}).join(""):`<p class="cart-empty">Your bag is looking fresh. Add a pair to get moving.</p>`;
}
function renderWishlist(){
 $("#wishlist-items").innerHTML=wishlist.length?wishlist.map(id=>{const p=products.find(x=>x.id===id);return `<div class="cart-line"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><button class="primary-btn" data-add="${p.id}" style="padding:7px 9px;font-size:8px">ADD TO BAG</button></div><button class="remove-item" data-wish="${p.id}">✕</button></div>`}).join(""):`<p class="cart-empty">Save your favourite pairs here.</p>`;
}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
function openDrawer(id){$("#overlay").classList.add("show");document.querySelectorAll(".drawer").forEach(d=>{d.classList.remove("open");d.setAttribute("aria-hidden","true")});$(id).classList.add("open");$(id).setAttribute("aria-hidden","false")}
function closeDrawers(){$("#overlay").classList.remove("show");document.querySelectorAll(".drawer").forEach(d=>{d.classList.remove("open");d.setAttribute("aria-hidden","true")})}
function setFilter(filter){activeFilter=filter||"all";searchTerm="";$("#search-input").value="";renderProducts();document.querySelectorAll(".main-nav a").forEach(a=>a.classList.toggle("active",a.dataset.filter===activeFilter));$("#products").scrollIntoView({behavior:"smooth"});$(".main-nav").classList.remove("open");$(".menu-toggle").setAttribute("aria-expanded","false")}

document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){const id=Number(add.dataset.add);const line=cart.find(x=>x.id===id);line?line.qty++:cart.push({id,qty:1});persist();updateCart();toast("Added to your bag");return}
 const wish=e.target.closest("[data-wish]");if(wish){const id=Number(wish.dataset.wish);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);persist();renderProducts();renderWishlist();toast(wishlist.includes(id)?"Saved to wishlist":"Removed from wishlist");return}
 const qty=e.target.closest("[data-qty]");if(qty){const line=cart.find(x=>x.id===Number(qty.dataset.qty));line.qty+=Number(qty.dataset.change);if(line.qty<=0)cart=cart.filter(x=>x!==line);persist();updateCart();return}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));persist();updateCart();return}
 const filter=e.target.closest("[data-filter]");if(filter){e.preventDefault();setFilter(filter.dataset.filter);return}
});
$("#cart-toggle").addEventListener("click",()=>{updateCart();openDrawer("#cart-drawer")});
$("#wishlist-toggle").addEventListener("click",()=>{renderWishlist();openDrawer("#wishlist-drawer")});
$("#overlay").addEventListener("click",closeDrawers);
document.querySelectorAll(".close-drawer").forEach(b=>b.addEventListener("click",closeDrawers));
$("#search-toggle").addEventListener("click",()=>{$("#search-panel").classList.toggle("open");$("#search-input").focus()});
$("#search-close").addEventListener("click",()=>{$("#search-panel").classList.remove("open");searchTerm="";renderProducts()});
$("#search-input").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();activeFilter="all";renderProducts()});
$("#show-all").addEventListener("click",e=>{e.preventDefault();setFilter("all")});
$(".menu-toggle").addEventListener("click",()=>{const nav=$(".main-nav");nav.classList.toggle("open");$(".menu-toggle").setAttribute("aria-expanded",nav.classList.contains("open"))});
$("#account-btn").addEventListener("click",()=>toast("Customer accounts will be available when a store backend is connected."));
$("#checkout-btn").addEventListener("click",()=>toast(cart.length?"Demo checkout: connect a payment provider to accept real orders.":"Your bag is empty."));
$("#newsletter-form").addEventListener("submit",e=>{e.preventDefault();$("#newsletter-message").textContent="Thanks for joining the movement!";e.target.reset()});
$("#footer-form").addEventListener("submit",e=>{e.preventDefault();toast("Thanks for subscribing!");e.target.reset()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawers();$("#search-panel").classList.remove("open")}});
renderProducts();updateCart();renderWishlist();
