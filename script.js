let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
  let userGuess = document.getElementById("guess").value;
  userGuess = Number(userGuess);  

  if (userGuess < 1 | userGuess > 10) {
    alert("Please enter a number between 1 and 10");
  } else {
    if (userGuess === randomNumber) {
      document.getElementById("result").innerHTML =
        " You guessed it right, try again";
    } else {
      document.getElementById("result").innerHTML =
        " you guessed wrong. Try again";
    }
  }                                              
}
