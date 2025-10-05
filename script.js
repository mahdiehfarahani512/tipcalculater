const billEl=document.getElementById("bill");
const tipEl=document.getElementById("tip");
const calEl=document.getElementById("calculate");
const totalEl=document.getElementById("total");



calEl.addEventListener(("click"),()=>{
const sum=Number(billEl.value)+Number(tipEl.value);
totalEl.innerText=sum;
});