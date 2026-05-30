const amount = document.getElementById("amount");
const intrest = document.getElementById("intrest");
const months = document.getElementById("months");
const result = document.getElementById("result");

function calculateLoan(){
    let r = intrest.value / 100 /12;
    let p = amount.value;
    let t = months.value;
    let payment = (p * r * Math.pow(1 + r, t)) / (Math.pow(1 + r, t) - 1);
    result.innerText = payment.toFixed(2);
}