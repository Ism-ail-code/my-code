
// my code 

// calc_btn.addEventListener('click',()=>{
// if(mydob_input.value === '' || current_date<2026){
//     final_age.textContent='please enter valid age '
// }
// else{let dob_value=mydob_input.value;
//    let x=new Date(dob_value).getFullYear();
//    let result=current_date-x;
//    console.log(result);
// final_age.textContent=`You are ${result} years old `
// }
// })

//also my code but coded after seeing from GPT


let current_date=new Date().getFullYear();
let mydob_input=document.querySelector('#dob');
const calc_btn=document.querySelector('#calcBtn');
const final_age=document.querySelector('#result');


calc_btn.addEventListener('click',function(){
if(!mydob_input.value){
    final_age.textContent="please enter the correct age"
return;
}

const dob = new Date(mydob_input.value)
if(dob> new Date()){
    final_age.textContent='date of birth cant be in future';
    return;
}
let age = current_date-dob.getFullYear();
const today=new Date();
const hasbirthdaypass=
today.getMonth()>dob.getMonth()
||
today.getMonth() === dob.getMonth()
&&
 today.getDate()>=dob.getDate();
 if (!hasbirthdaypass) {
  age--;
}

final_age.textContent=age
})