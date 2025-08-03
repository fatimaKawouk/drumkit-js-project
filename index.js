function charSound(e){
      switch(e){
            case "w":
                var tom1 = new Audio("./sounds/tom-1.mp3"); 
                tom1.play();
                break;
            case "a":
                var tom2 = new Audio("./sounds/tom-2.mp3");
                tom2.play(); 
                break;
            case "s":
                var tom3 = new Audio("./sounds/tom-3.mp3"); 
                tom3.play();
                break;
            case "d":
                var tom4 = new Audio("./sounds/tom-4.mp3");
                tom4.play();
                break;
            case "j":
                var snare = new Audio("./sounds/snare.mp3"); 
                snare.play();
                break;
            case "k":
                var crash = new Audio("./sounds/crash.mp3");
                crash.play();
                break;
            case "l":
                var audio = new Audio("./sounds/kick-bass.mp3");
                audio.play();
                break; 
        }     
}
for(let i = 0 ; i <= 6 ; i++){
    document.querySelectorAll("button")[i].addEventListener("click" , function (){
        var characters =  this.innerHTML;
        charSound(characters);
        animation(characters);
  
    });
}

document.addEventListener("keydown",function(event){
     charSound(event.key);
     animation(event.key);

})

function animation(currentKey){
    var activeButton = document.querySelector("."+currentKey);
    activeButton.classList.add("pressed");
    setTimeout(function(){
        activeButton.classList.remove("pressed");
    },100);
    

}