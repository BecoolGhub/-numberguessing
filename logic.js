var msg1 = document.getElementById("message1");
var msg2 = document.getElementById("message2");
var msg3 = document.getElementById("message3");

var answer = Math.floor(Math.random() * 100) + 1;
var no_of_guesses = 0;
var guessed_nums = [];

function findout(){
    var userguess = document.getElementById("inputArea").value;
    if( userguess < 1 || userguess > 100 ){
        alert("you shit .. Enter the value b/w 1 - 100 ")
    }else{
        guessed_nums.push(userguess);
        no_of_guesses += 1;
    }
}