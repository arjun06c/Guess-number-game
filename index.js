const output=document.querySelector(".output");
let secretNumber=Math.floor(Math.random()*100)+1;
console.log(secretNumber)
count=0;
function checkguess(){
    const inputval=document.querySelector(".input").value;
    const input=Number(inputval);
    
    if (isNaN(input) || inputval.trim() === "") {
        output.textContent = "Enter a valid number!";
        return;
    }    
    ++count;
   
    if(input>secretNumber)
    {
        output.textContent="Too high! Enter a Smaller number";
    }
    else if(input<secretNumber)
    {
     output.textContent="Too low! Enter a Higher number";
    }
    else{
        output.textContent="Congrats, you got the number in "+count +" Attemts " ;
    }
}
function resetnum(){
    secretNumber=Math.floor(Math.random()*100)+1;
    output.textContent="";
    document.querySelector("input").value="";
    count=0;
}