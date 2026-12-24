function changebackground(color){
    document.body.style.backgroundColor = color;
}

const themebutton = document.getElementById('theme');

themebutton.addEventListener('click', () => {
    const bg = document.body.style.backgroundColor;
    if(!bg || bg=='white'){
        changebackground('black');
        themebutton.innerText='Light Mode'
    } else{
        changebackground('white');
        themebutton.innerText="Dark Mode";
    }
})

