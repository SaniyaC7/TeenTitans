let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let button = document.querySelector("button");
let img = document.querySelector("img");
let message = document.querySelector(".message");



button.onclick = function(){
  console.log("button check");
  
  
  let answer1 = input1.value;
  console.log("answer1");
  let answer2 = input2.value
  console.log("answer2");
  
  
  if(answer1 === "Zorkaberries" && answer2 === "tacos"){
    console.log("starfire");
    document.querySelector("div").innerHTML = "Congrats your Teen Titan is Starfire! You got Starfire because of your unwavering love for your planets fruit, and You are the warm-hearted, fiercely loyal, and incredibly naive person who wears their heart on their sleeve";
   img.src="starfire!.webp";
      } else if(answer1 === "Blue Fizzy Pop" && answer2 === "tacos"){
        console.log(".Cyborg");
    document.querySelector("div").innerHTML = "Congrats your Teen Titan is Cyborg!  You are the loyal, tech-savvy Older sibbling figure who loves solving problems and protecting your team, while occasionally indulging in your favorite drink.";
        img.src="Cyborg!.jpg";
      
    
} else if(answer1 === "Cherry pie" && answer2 === "Pizza"){
    console.log(".raven");
      document.querySelector("div").innerHTML = "Congrats your Teen Titan is Raven!  you are the emotional anchor and the secret powerhouse of the group";
  img.src="Raven!.jpg";
        
        
        
        
       
         } else if(answer1 === "Beasty's Burger" && answer2 === "Pizza"){
    console.log(".beastboy");
      document.querySelector("div").innerHTML = "Congrats your Teen Titan is Beastboy!  You are the lighthearted, energetic, and sometimes lazy comedian who uses humor to entertain their friends! ";
           img.src="Beasty!.jpg";      
           
           
       }  else {answer1 === "Strawberry pie" && answer2 === "Pizza";
    console.log(".Robin");
      document.querySelector("div").innerHTML = "Congrats your Teen titan is Robin!  You are the determined, strategic perfectionist who thrives on control and takes duty very seriously. ";
          }     
           img.src="Robin!.webp";
};