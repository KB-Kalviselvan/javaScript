//'again' class ku irukura elemnt selet panni click eventaddlistener pannanum
document.querySelector('.again').addEventListener('click', function() {
    //variables intial values restore pannanum
    score = 20;
    secrectNumber = Math.trunc(Math.random() * 20) +1;

    //UI condition restore pannanum (textContent and input)

    document.querySelector('.message').textContent = 'Start guessing';
    document.querySelector('.number').textContent = '?';
    doucment.querySelector('.score').textContent = score;
    document.querySelector('.guess').value ='';

    //visual style restore (css)
    doucment.querySelector('body').style.backgroundcolor = '#222';
    doucment.querySelector('.number').style.witdh = "15rem";
})