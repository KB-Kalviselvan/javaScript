let screctNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 1;

document.querySelector('.check').addEventListener('click' , function() {
    const guess = Number(document.querySelector('.guess').value);

    if (!guess){
        document.querySelector('.message').textContent = '⛔ No nomber!';
    }

    else if(guess === screctNumber){
        document.querySelector('.message').textContent = '🎉 Correct Number!'; 
    document.querySelector('.number').textContent = screctNumber;
    document.querySelector('body').style.backgroundColor ='#8de414';
    document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
        highscore = score;
        document.querySelector('.highscore').textContent = highscore;
    }
    }
    else if (guess !== screctNumber) {
        if (score > 1){
           document.querySelector('.message').textContent = guess > screctNumber ? 'too high score': 'too low score';
           score--;
           document.querySelector('.score').textContent = score;
           
        }  
        else {
            document.querySelector('.message').textContent = 'you lost game!';
            document.querySelector('.score').textContent = 0;
        }
    }

});

//use 'again' to match the class we added in html 

document.querySelector('.again').addEventListener('click', function(){
    score = 20;
    screctNumber = Math.trunc(Math.random() * 20) + 1;
   document.querySelector('.message').textContent = 'start guessing...';
   document.querySelector('.score').textContent = score;
   document.querySelector('.number').textContent = '?';
   document.querySelector('.guess').value='';
   document.querySelector('body').style.backgroundColor='#222';
   document.querySelector('.number').style.width='15rem';

});