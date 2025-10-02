let form=document.querySelector('form')
let submitBtn=document.querySelector('#submit')
let usernameInputBox=document.querySelector('#username');
let emailInputBox=document.querySelector('#email');
let passwardInputBox=document.querySelector('#password');
let email_input;
let usernames = [
  "user123",
  "coolguy",
  "happy_coder",
  "fastlearner",
  "bluebird",
  "nightowl",
  "sunshine22",
  "tech_girl",
  "code_master",
  "alpha_wolf"
];
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const special="!@#$%^&*()_+[]{}|;:,.<>?/";

form.addEventListener('submit',(e)=>{
    e.preventDefault();
} 
)
submitBtn.addEventListener('click',function(e){
   checkUsername()
   checkEmail();
   checkPassward();

})

 function checkEmail(){
 email_input=emailInputBox.value.trim();   
 let check=email_input.includes("@");
let index=email_input.indexOf('@gmail.com');
let result=email_input.substring(index);
if(index !==-1 &&result==="@gmail.com" && check){
    emailInputBox.classList.toggle('correct');
    console.log("email is correct")
}
else{
    console.log("email is wrong")
    emailInputBox.classList.toggle('incorrect')
}
    }
function checkUsername(){
let usernameVal=usernameInputBox.value;
if(usernames.includes(usernameVal)){
console.log('username found')
}
}
function checkPassward(){
let passwardValue=passwardInputBox.value.split('');
if(passwardValue.length<8)
    {console.log('less than 8');
return;}
if(){
console.log("passward not correct")
}
else(
    console.log('passward correct')
)
}

