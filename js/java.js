// asks player for their name and further input
let playerName = prompt('Welcome to Bear Hunter Ninja! Please enter your name to get started:');
// checks if the player haven't entered a name
if (playerName === null || playerName.trim() === '') {
    playerName = 'Player';
}
// welcomes the player
alert(`Hi ${playerName} Let's Play!!`);

// Asks what character the player wants to choose
let playerChoice = prompt('Who are you: Bear, Ninja, or Hunter?');
// the variable for the computer's choice
let computerChoice = 'Bear';

// simple use of switch in case the player enters an invalid input 
switch(playerChoice) {
    case 'Bear':
    case 'Ninja':
    case 'Hunter':
        // if choice is valid the switch breaks and the game continues
        break;
    default:
        alert('Invalid input. Please restart and choose Bear, Ninja, or Hunter.');
        // researched a way to reload the page in case player enters an invalid input
        window.location.reload()
}

// makes the messages using concatenation with the values from the prompts
let playerMessage = playerName + ' you chose <span>' + playerChoice + '</span>!';
let computerChoiceMessage = 'The computer chose <span>' + computerChoice + '</span>!';
let winnerMessage = '';

// tell the winner based on all 9 possible outcomes of the game
if (playerChoice === computerChoice) {
    winnerMessage = 'Tie';
} else if (playerChoice === 'Bear' && computerChoice === 'Ninja') {
    winnerMessage = 'You Win!!';
} else if (playerChoice === 'Ninja' && computerChoice === 'Hunter') {
    winnerMessage = 'You Win!!';
} else if (playerChoice === 'Hunter' && computerChoice === 'Bear') {
    winnerMessage = 'You Win!!';
} else if (playerChoice === 'Hunter' && computerChoice === 'Ninja') {
    winnerMessage = 'Computer Wins!!';
} else if (playerChoice === 'Bear' && computerChoice === 'Hunter') {
    winnerMessage = 'Computer Wins!!';
} else if (playerChoice === 'Ninja' && computerChoice === 'Bear') {
    winnerMessage = 'Computer Wins!!';
}

// Show the results on the page and in the console
winnerMessage = '<span class="winnerMsg">' + winnerMessage + '</span>';
let resultsHtml = playerMessage + '<br>' + computerChoiceMessage + '<br>' + winnerMessage;
document.getElementById('gameResult').innerHTML = resultsHtml;

console.log(playerMessage);
console.log(computerChoiceMessage);
console.log(winnerMessage);
