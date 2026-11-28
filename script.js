const item1 = document.getElementById('item-1');
const item2 = document.getElementById('item-2');
const item3 = document.getElementById('item-3');
const header = document.getElementById('header');

item1.addEventListener('click', ()=>{
    header.textContent = "Fuck, who said you to click the first article :(";
});
item2.addEventListener('click', ()=>{
    header.textContent = "Fuck, who said you to click the second article :(";
});
item3.addEventListener('click', ()=>{
    header.textContent = "Fuck, who said you to click the third article :(";
});