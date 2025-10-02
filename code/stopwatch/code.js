const startBtn=document.querySelector('button');
const resetBtn =document.querySelector("#reset");
let lap=document.querySelector('#lap')
let time=document.querySelector("#time");
let lapvalue=document.querySelector('#lapvalue');
let arr_lap=[];
let unitVal=0;
let tenVal=0;
let hundredVal=0;
let interval=null;
let runnig=false;
startBtn.addEventListener('click',function(e){
    if(!runnig){
        runnig=true
interval=setInterval(()=>{
unitVal++;
    if(unitVal===59){
     unitVal=0;
     tenVal+=1;   
    }
    if(tenVal == 59){
        tenVal =0;
        hundredVal+=1
    }
    let sec= String(unitVal).padStart('2','0')
    let min= String(tenVal).padStart('2','0')
    let hour=String(hundredVal).padStart('2','0')
    time.textContent=`${hour}:${min}:${sec}`
    
},1000);
 }
 else{
    clearInterval(interval);
    runnig=false;
    interval=null;
 }
})
resetBtn.addEventListener('click',()=>{
    time.textContent="00:00:00"
    clearInterval(interval);
    interval=null
     unitVal=0;     // ✅ added reset values
    tenVal=0;
    hundredVal=0;
    lapvalue.innerHTML=""

})

lap.addEventListener('click',function(){
  if(time.textContent !== '00:00:00'){
 lapvalue.innerHTML+=time.textContent +'<br>'
}})