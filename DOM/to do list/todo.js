const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-input");

const todoitemscontainer = document.getElementById("todo-items-container");

addBtn.addEventListener('click', () => {
    const value = todoInput.value;
    
    const li = document.createElement('li');
    li.innerText = value;

    const delButton = document.createElement('button');
    delButton.innerText='X';

    delButton.addEventListener('click' , function(){
        li.remove();
    })

    li.appendChild(delButton);

    todoitemscontainer.appendChild(li);
    todoInput.value='';
})