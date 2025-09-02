var buttonColours = ["red", "blue", "green", "yellow"]
var gamePattern = []
var userPattern = [];
var started = false;
var level = 0;

// var randomChosenColour



$(document).keydown(function(){
    if (!started) { nextSequence(); started = true; }
})


function nextSequence(){
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber]
    $(`#${randomChosenColour}`).fadeOut(100).fadeIn(100);
    playAudio(randomChosenColour)
    gamePattern.push(randomChosenColour)
    level+=1
    userPattern = []
    $("h1").text("Level " + level)
}


// playing sound for choosing and clicking the button
function playAudio(buton){
    var newAudio = new Audio(`./sounds/${buton}.mp3`); // Create a new Audio object
    newAudio.play(); // Play the new instance
}



$(".btn").click(function () {
    var userChosenColour = $(this).attr("id");
    userPattern.push(userChosenColour);
    playAudio(userChosenColour)
    $(`#${userChosenColour}`).addClass("pressed")
    setTimeout(function() {
        $(`#${userChosenColour}`).removeClass('pressed');
      }, 300);
      checkAnswer(userPattern.length - 1)
  });

function startOver(){
    level = 0;
    gamePattern = []
    userPattern =[]
    started = false;
}


function checkAnswer(currentIndex){
    if(userPattern[currentIndex]=== gamePattern[currentIndex]) {
        if(userPattern.length === gamePattern.length){ setTimeout(nextSequence , 2000)}
       
    }
    else {
        $("h1").text("Game Over, Press Any Key to Restart")
        var fail = new Audio(`./sounds/wrong.mp3`); // Create a new Audio object
        fail.play();
        $("body").addClass("game-over")
       setTimeout(function(){
        $("body").removeClass("game-over")
       }, 400)
       startOver();
       
    }
    
}