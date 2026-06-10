let score = 0;

const quest1 = prompt(`How much can you bench press?"
    1) 90 lb
    2) 200 lb
    3) 400 lb`
);

const answer1 = Number(quest1);

if (Number.isNaN(answer1)) {
  alert("You must enter a number.");
} else if(answer1 < 1 || answer1 > 3) {
  alert("Your number must be 1, 2, or 3.");
}
if(answer1 === 2){
    score++
}


const quest2 = prompt(`Who is the best F1 driver?
    1) Max Verstappen
    2) Lando Norris
    3) Charles Leclerc`
);
const answer2 = Number(quest2);

if (Number.isNaN(answer2)) {
  alert("You must enter a number.");
} else if(answer2 < 1 || answer2 > 3) {
  alert("Your number must be 1, 2, or 3.");
}
if(answer2 === 3){
    score++
}

const quest3 = prompt(`The best morning drink?
    1) Coffee
    2) Tea
    3) Monster`
);
const answer3 = Number(quest3);

if (Number.isNaN(answer3)) {
  alert("You must enter a number.");
} else if(answer3 < 1 || answer3 > 3) {
  alert("Your number must be 1, 2, or 3.");
}
if(answer3 === 1){
    score++
}
const quest4 = prompt(`True or False: You can never get enough protein powder.
    1) True
    2) False`
);
const answer4 = Number(quest4);

if (Number.isNaN(answer4)) {
  alert("You must enter a number.");
} else if (answer4 < 1 || answer4 > 3) {
  alert("Your number must be 1, 2, or 3.");
}
if(answer4 === 1){
    score++
}
const quest5 = prompt(`What is the best city in the US?
    1) New York
    2) Houston
    3) Boston`
);
const answer5 = Number(quest5);

if (Number.isNaN(answer5)) {
  alert("You must enter a number.");
} else if(answer5 < 1 || answer5 > 3) {
  alert("Your number must be 1, 2, or 3.");
}
if(answer5 === 3){
    score++
}

if(score < 3){
alert(`Your score is ${score}/5. Better luck next time.`);
}
else if(score === 4){
    alert(`Your score is ${score}/5. Not too shabby.`);
}
else if(score === 5){
    alert(`Your score is ${score}/5. Great Job!.`);
}
