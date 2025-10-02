// // Get elements
// const taskInput = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const taskList = document.getElementById("taskList");

// // When Add button is clicked
// addBtn.addEventListener("click", function () {
//   let text = taskInput.value;

//   if (text !== "") {
//     // Create a new list item
//     let li = document.createElement("li");
//     li.textContent = text;

//     // Add delete button
//     let delBtn = document.createElement("button");
//     delBtn.textContent = "Delete";
//     delBtn.onclick = function () {
//       taskList.removeChild(li);
//     };

//     // Mark as completed when clicked
//     li.onclick = function () {
//       li.classList.toggle("completed");
//     };

//     li.appendChild(delBtn);
//     taskList.appendChild(li);

//     // Clear input
//     taskInput.value = "";
//   }
// });




const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
let newtask=null;

addBtn.addEventListener('click',function(e){
createtask();
})
function createtask(){
let taskInputvalue= taskInput.value;
    if(taskInputvalue !==""){
newtask=document.createElement('li');

newtask.textContent=taskInputvalue;


//create delete button 
let button =document.createElement('button')
button.textContent="delete";
button.onclick=function(){
    newtask.remove() ;
       console.log('clicked');
    
}
//appending the elements
newtask.appendChild(button);
taskList.appendChild(newtask);
// clear input 
taskInput.value="";
// completed or not 
newtask.onclick=function(){
  newtask.classList.toggle('completed',true)
}
}

}
//enter key is used to add new task 
taskInput.addEventListener('keydown',function(e){
  if(e.key==="Enter" ){
    createtask()
    // console.log('clicled')
  }
   //del key is used to delete li items 
    else if(e.key === "Delete") {
    if (taskList.lastChild) {   // check if tasks exist
      taskList.removeChild(taskList.lastChild);
    }
  }
})
