// Note : We want to change the bg color based on the button we press
// so firstly we assign the element to a variable 

const body = document.getElementsByTagName("body")[0];

function setColor(name){
    body.style.backgroundColor = name;

}

// Note : we no need parameter for random 
function random(){
    // generally random values give huge decimal or floating point nums so 
    // we have to riund it off by using round func
     const red = Math.round(Math.random()*255);
     const green = Math.round(Math.random()*255);
     const blue = Math.round(Math.random()*255);
    //  we use `` for embeding variable inside the string 
     const color = `rgb(${red},${green},${blue})`;
     body.style.backgroundColor = color;

     
}
// setColor("violet");