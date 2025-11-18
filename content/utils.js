// Small utilities injected into page
(function(){
if(window.__dafut_utils_loaded) return;
window.__dafut_utils_loaded = true;


// Simple selector helpers
window.DaftAuto = {
findInputByLabelText(labelText){
const labels = Array.from(document.querySelectorAll('label'));
for(const l of labels){
if(l.innerText && l.innerText.toLowerCase().includes(labelText.toLowerCase())){
const forId = l.getAttribute('for');
if(forId){
const el = document.getElementById(forId);
if(el) return el;
}
// fallback: input inside label
const inside = l.querySelector('input,textarea');
if(inside) return inside;
}
}
return null;
},
safeQuery(selectors){
for(const s of selectors){
const el = document.querySelector(s);
if(el) return el;
}
return null;
}
};
})();