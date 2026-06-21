var btnlist = document.querySelectorAll(".drum");
// btnlist.forEach(element => {
//     element.addEventListener("click",playSound);
// });

// document.addEventListener("keypress",playSound);

btnlist.forEach(element => {
    element.addEventListener("click",function(){
        playSound(element.innerHTML);
        addAnimation(element.innerHTML);
    });
});

document.addEventListener("keypress",function(event){
    playSound(event.key);
    addAnimation(event.key);
});

function playSound(key){
    var s;
    //var key;
    // if(event.type=="keypress"){
    //     key = event.key;
    // }else{
    //     key = event.target.innerHTML;
    // }
    //console.log(key);
    switch (key) {
        case 'w':
            s = new Audio("sounds/crash.mp3");break;
        case 'a': 
            s = new Audio("sounds/kick-bass.mp3");break;
        case 's':
            s = new Audio("sounds/snare.mp3");break;
        case 'd':
            s = new Audio("sounds/tom-1.mp3");break;
        case 'j':
            s = new Audio("sounds/tom-2.mp3");break;
        case 'k': 
            s = new Audio("sounds/tom-3.mp3"); break;
        case 'l':
            s = new Audio("sounds/tom-4.mp3");break;
    }
    s.play();
}

function addAnimation(letter){
    var element = document.querySelector("."+letter);
    console.log(element);
    element.classList.add("pressed");
    setTimeout(function(){
        element.classList.remove("pressed"); 
    }, 100);
}