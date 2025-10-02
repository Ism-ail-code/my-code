const buttons=document.querySelectorAll('.buttons button');
let counter=document.querySelector('#counter')
// const increase=document.querySelector(".increase");
// const reset=document.querySelector(".reset");
// const decrease=document.querySelector(".decrease");

buttons.forEach(element => {
    element.addEventListener('click',function(){
        console.log(counter.textContent)
if(element.classList.contains('increase')){
counter.textContent=parseInt(counter.textContent)+1
counter.style.border='none'//removes the b0rder
counter.style.border='5px solid green ' //add the border uppon clicking the increase btn 
}
if(element.classList.contains('reset')){
counter.textContent=0;//removes the border 
counter.style.border='5px solid blue'//add the border upon clicking decrease btn 
}
//decrease button 
if(element.classList.contains('decrease')){
counter.textContent=parseInt(counter.textContent)-1;//updating the value (decrease)
counter.style.border='none'; //remove the previous border
counter.style.border='5px solid red';// ADDING THE RED BORDER
}
    });

});