let display = document.getElementById('display');
let shBtn = document.getElementById('shuffle');
let rmvBtn = document.getElementById('pop');
let addBtn = document.getElementById('add');
let input = document.getElementById('text');

let quotes = [];

input.addEventListener('keydown', function(event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});

shBtn.addEventListener('click', function(){
    display.innerText = quotes[Math.floor(Math.random() * quotes.length)]
    if(quotes.length === 0){
    display.innerText = "Empty"}
});

addBtn.addEventListener('click', function(){
    if(input.value.trim() !== '') {
        quotes.push(input.value);
        input.value = "";
    }
});

rmvBtn.addEventListener('click', function(){
    let removed = quotes.pop();
    if (display.innerText === removed) {
        display.innerText = quotes[quotes.length - 1] || "Empty";
    }
});

console.log(quotes);