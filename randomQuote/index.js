const quoteElement = document.getElementById('quote');
const quotes = [
    "Hii , This is Vs code ",
    "Super Hello there ",
    "Welcome to Space of coding ",
    "Say Hii to vs code editor ",
    "Its time to code and build something great!",
    "Sit relax and enjoy coding",
    "Dont wait for weekends to enjoy",
    "Code , make fun and enjoy ",
    "here is the thing you like ",
    "Set goals and focus on that !"
]
// set is a data structiure in js which allows only unique collection of values 
// Set is for faster performance 

const usedindexes = new Set();
// const quoteElement = document.getElementById('quote');
function quoteGenerator(){
    if(usedindexes.size >= quotes.length){
        usedindexes.clear();
    }

    
    // quoteElement.innerHTML = " Hello World ";/
    while(true ){//which means always to be true 
    // We need to get the random index from the collection of quotes (list )
    const randomIdx = Math.floor(Math.random() * quotes.length);
    // here we check the random index value is it aldready exist in the set 
    // if exist then we will skip the below stmts and go back to while loop again 
    if(usedindexes.has(randomIdx)) continue;
    const quote = quotes[randomIdx];
    quoteElement.innerHTML = quote;
    // We are storing the used quotes to this set inorder to avoid them in future
    usedindexes.add(quote);
    break;
}

}