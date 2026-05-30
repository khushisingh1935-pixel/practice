const resultEl = document.querySelector(".result");
const calculateEl = document.querySelector(".calculate");
const height = document.getElementById("height");
const weight = document.getElementById("weight");
const bodyType = document.getElementById("body-type");
calculateEl.addEventListener("click", () => {
    calculateBmi();
});

function calculateBmi(){
    let h = height.value / 100;
    let w = weight.value;
    let bmi = w / (h * h);
    resultEl.innerText = bmi.toFixed(2);
    if(bmi < 18.5){
        bodyType.innerText = "Underweight";
    }else if(bmi < 25){
        bodyType.innerText = "Normal";
    }else if(bmi < 30){
        bodyType.innerText = "Overweight";
    }else{
        bodyType.innerText = "Obese";
    }
}