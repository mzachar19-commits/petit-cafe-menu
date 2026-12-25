(function(){
 var lang = document.documentElement.lang === "en" ? "en" : "el";
 var data = window.WINE_LIST;
 if(!data) return;

 var I18N = {
  el: {
   back: "← Μενού",
   langSwitch: "English",
   lead: "Φιάλη, ποτήρι και πακέτο.",
   empty: "Δεν υπάρχουν διαθέσιμες ετικέτες.",
   bottle: "Φιάλη",
   glass: "Ποτήρι",
   takeaway: "Πακέτο",
   legend: "Υπόμνημα τιμών",
   unavailable: "—",
   allergy: "Ενημερώστε μας για τυχόν αλλεργίες.",
   top: "Επάνω"
  },
  en: {
   back: "← Menu",
   langSwitch: "Ελληνικά",
   lead: "Bottle, glass and takeaway.",
   empty: "No labels available.",
   bottle: "Bottle",
   glass: "Glass",
   takeaway: "Takeaway",
   legend: "Price legend",
   unavailable: "—",
   allergy: "Please inform us of any allergies.",
   top: "Top"
  }
 };
 var t = I18N[lang];

 function loc(value){
  if(!value) return "";
  if(typeof value === "string") return value;
  return value[lang] || "";
 }

 function formatPrice(value){
  if(value == null || value === "") return t.unavailable;
  var n = Number(value);
  var fixed = (Math.round(n * 100) / 100).toFixed(2);
  if(lang === "el") return fixed.replace(".", ",") + "€";
  return "€" + fixed;
 }

 var icons = {
  bottle: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" d="M10 2.8h4v3.2l1.6 2.2V20a1.6 1.6 0 0 1-1.6 1.6H10A1.6 1.6 0 0 1 8.4 20V8.2L10 6z"/><path fill="none" stroke="currentColor" stroke-width="1.4" d="M10 11.2h4"/></svg>',
  glass: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" d="M8 3.4h8l-1.2 8.2a3.8 3.8 0 0 1-7.6 0z"/><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" d="M12 15.4V20"/><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" d="M9 20.2h6"/></svg>',
  takeaway: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" d="M7 8.2h10l.8 11.2H6.2z"/><path fill="none" stroke="currentColor" stroke-width="1.4" d="M9 8.2V6.4A3 3 0 0 1 12 3.4a3 3 0 0 1 3 3v1.8"/></svg>'
 };

 function priceCell(kind, value){
  var empty = value == null || value === "";
  return '<div class="wine-price'+(empty ? " is-empty" : "")+'">'
   + icons[kind]
   + '<span class="label">'+t[kind]+'</span>'
   + '<span class="value">'+formatPrice(value)+'</span>'
   + '</div>';
 }

 function metaLine(wine){
  var place = [loc(wine.region), loc(wine.country)].filter(Boolean).join(", ");
  var grapes = loc(wine.grapes);
  return [place, grapes].filter(Boolean).join(" · ");
 }

 function wineCard(wine){
  var name = loc(wine.name);
  var winery = loc(wine.winery);
  var showWinery = winery && winery !== name;
  var meta = metaLine(wine);
  return '<article class="wine-item">'
   + '<h3 class="wine-name">'+name+'</h3>'
   + (showWinery ? '<p class="wine-winery">'+winery+'</p>' : '')
   + (meta ? '<p class="wine-meta">'+meta+'</p>' : '')
   + (wine.description ? '<p class="wine-meta">'+loc(wine.description)+'</p>' : '')
   + '<div class="wine-prices">'
   + priceCell("bottle", wine.bottle)
   + priceCell("glass", wine.glass)
   + priceCell("takeaway", wine.takeaway)
   + '</div>'
   + '</article>';
 }

 function platterRow(item){
  return '<div class="platter-item"><span class="name">'+item.name[lang]+'</span><span class="price">'+formatPrice(item.price)+'</span></div>';
 }

 function renderCategory(cat){
  if(cat.id === "platters"){
   return (data.platters || []).map(platterRow).join("") || '<p class="wine-empty">'+t.empty+'</p>';
  }
  var wines = (data.wines || []).filter(function(w){ return w.category === cat.id; });
  if(!wines.length) return '<p class="wine-empty">'+t.empty+'</p>';
  var subs = (data.subcategories || []).filter(function(s){ return s.category === cat.id; });
  var html = "";
  var used = {};
  if(cat.id === "sparkling"){
   html += wines.filter(function(w){ return w.subcategory !== "sweet-wine"; }).map(wineCard).join("");
   wines.filter(function(w){ return w.subcategory !== "sweet-wine"; }).forEach(function(w){ used[w.id] = true; });
  }
  subs.forEach(function(sub){
   var group = wines.filter(function(w){ return w.subcategory === sub.id; });
   if(!group.length) return;
   html += '<h3 class="wine-subhead">'+sub[lang]+'</h3>' + group.map(wineCard).join("");
   group.forEach(function(w){ used[w.id] = true; });
  });
  wines.forEach(function(w){
   if(!used[w.id]) html += wineCard(w);
  });
  return html;
 }

 var cats = document.getElementById("wine-cats");
 var main = document.getElementById("wine-main");
 cats.innerHTML = data.categories.map(function(cat){
  return '<a href="#'+cat.id+'">'+cat[lang]+'</a>';
 }).join("");

 var legend = '<aside class="wine-legend" aria-label="'+t.legend+'">'
  + '<p class="wine-legend-title">'+t.legend+'</p>'
  + '<div class="wine-legend-row">'
  + '<span>'+icons.bottle+t.bottle+'</span>'
  + '<span>'+icons.glass+t.glass+'</span>'
  + '<span>'+icons.takeaway+t.takeaway+'</span>'
  + '</div></aside>';

 main.innerHTML = legend + data.categories.map(function(cat){
  return '<section class="wine-section" id="'+cat.id+'"><h2>'+cat[lang]+'</h2>'+renderCategory(cat)+'</section>';
 }).join("") + '<p class="wine-allergy">'+t.allergy+'</p>';

 var lead = document.getElementById("wine-lead");
 if(lead) lead.textContent = t.lead;
 var back = document.getElementById("wine-back");
 if(back) back.textContent = t.back;
 var langLink = document.getElementById("wine-lang");
 if(langLink) langLink.textContent = t.langSwitch;

 var topBtn = document.getElementById("wine-top");
 if(topBtn){
  topBtn.textContent = t.top;
  topBtn.addEventListener("click", function(){
   window.scrollTo({top:0, behavior:"smooth"});
  });
  window.addEventListener("scroll", function(){
   topBtn.classList.toggle("is-visible", window.scrollY > 420);
  }, {passive:true});
 }

 var links = Array.prototype.slice.call(cats.querySelectorAll("a"));
 var sections = data.categories.map(function(cat){ return document.getElementById(cat.id); });

 function setActive(id){
  links.forEach(function(a){
   a.classList.toggle("is-active", a.getAttribute("href") === "#"+id);
  });
 }

 cats.addEventListener("click", function(e){
  var a = e.target.closest("a");
  if(!a) return;
  var id = (a.getAttribute("href") || "").replace("#","");
  var section = document.getElementById(id);
  if(!section) return;
  e.preventDefault();
  section.scrollIntoView({behavior:"smooth", block:"start"});
  if(history.replaceState) history.replaceState(null, "", "#"+id);
  setActive(id);
 });

 var observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
   if(entry.isIntersecting) setActive(entry.target.id);
  });
 },{rootMargin:"-28% 0px -62% 0px", threshold:0.01});
 sections.forEach(function(section){ if(section) observer.observe(section); });
 setActive(data.categories[0].id);

 if(location.protocol==="file:"){
  document.querySelectorAll("[data-local-href]").forEach(function(a){
   a.href = a.getAttribute("data-local-href");
  });
 }
})();
