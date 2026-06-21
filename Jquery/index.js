//$(document).ready(function(){
$("h1").css("color","red");
//})

$("h1").click(function(){
    $("h1").css("color","purple");
    setTimeout(function(){
        $("h1").css("color","red");
    },300);
})

$("button").click(function(){
    $("h1").css("color","blue");
});

$(document).keypress(function(event){
    $("h1").text(event.key);
});


$("h1").on("mouseover",function(){
    $("h1").css("color","green");
})

$("h1").on("mouseleave",function(){
    $("h1").css("color","red");
})