let money = [
1000,
2000,
5000,
10000,
20000,
50000,
100000,
200000,
500000
];

let container = document.getElementById("moneyList");

money.forEach(value => {

let html = `

<div class="money">

<img src="img/${value}.jpg">

<div>

<h3>${value.toLocaleString()} VNĐ</h3>

<div class="controls">

<button onclick="minus(${value})">-</button>

<input id="qty${value}" type="number" value="0">

<button onclick="plus(${value})">+</button>

</div>

</div>

</div>

`;

container.innerHTML += html;

});

function plus(v){

let input = document.getElementById("qty"+v);

input.value = parseInt(input.value) + 1;

}

function minus(v){

let input = document.getElementById("qty"+v);

if(input.value > 0){
input.value = parseInt(input.value) - 1;
}

}

function calculate(){

let total = 0;

money.forEach(v=>{

let qty = document.getElementById("qty"+v).value;

total += qty * v;

});

document.getElementById("total").innerText =
"Tổng: " + total.toLocaleString() + " VNĐ";

}