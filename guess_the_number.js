let num=Math.floor(Math.random() *10)+1;
let chances=0;
let guess;
do{ guess=prompt("enter the number? "); 
   guess=Number.parseInt(guess);
   chances++; 
   if(guess>num)
   { 
       console.log("guessed number is higher than generated Number"); 
   }else if(guess<num)
   { 
       console.log("guess is less than generated number");
   }
  }while(guess!==num); 
  alert(`Congratulations😍, you have guess the correct number, which is : ${num} in ${chances} attemps`);
