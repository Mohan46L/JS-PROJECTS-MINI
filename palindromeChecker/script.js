const input = document.getElementById('input');

// We have to reverse the string inoredr to check whether it is palindrome or not 
function reverseString(str){
    // here we used split to split the string into array of chars
    // based on the delimiter we specified in split func which is empty string.
    // join() is opp to split() and it is used to combine the characters of the array into a str

    return str.split("").reverse().join("");

}
const para = document.getElementById("para");

function check(){
    if(input.value != ""){
    value = input.value;//actual value
    reverse = reverseString(input.value);//reversed value
    }
    if(reverse === value){
        // alert("P A L I N D R O M E");
       
        para.innerText = "P A L I N D R O M E";
    }
    else{
        // alert("Not today !");
        para.innerText = "N O T  A   P A L I N D R O M E";
    }
    // alert(reverse);
    
    input.value = "";
}
