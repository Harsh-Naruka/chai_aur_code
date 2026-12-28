const display = document.querySelector("#screen p");
const button = document.querySelectorAll("#cal buttons")
let expression = "";

button.forEach(function(button){
    button.addEventListener('click', function(){
        const value = button.textContent;

        if(value=='AC'){
            expression="";
        }
        else{
            expression += value;
        }

        display.textContent= expression || "0";
    })
})