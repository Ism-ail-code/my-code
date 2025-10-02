let textToType='the quick brown fox jumps over the lazy dog.'.split('');
// const textToType=document.querySelector('#textToType');
const user_input=document.querySelector('#inputBox')
const user_input_value=[];
let counter =-1


user_input.addEventListener('keydown',function(e){
    if( e.key === 'Backspace' && e.key.length >1)
        return;
counter++;
if(e.key===textToType[counter]){
    console.log('correct');
       user_input.style.color = 'green'; }
else
    {
    console.log('wrong')
           user_input.style.color = 'red'; 
    }

})

