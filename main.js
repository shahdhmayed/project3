const letters ='abcdefghijklmnopqrstuvwxyz';

let lettersarray=Array.from(letters);

let letterscontainer= document.querySelector('.letters');

lettersarray.forEach(letter =>{
    let span= document.createElement('span');
    let theletter= document.createTextNode(letter);
    span.appendChild(theletter);
    span.className='letter-box';
    letterscontainer.appendChild(span);
})
const words ={
    programing:['php','java','python','mysql'],
    movies:['coco','up','memento'],
    people:['alexandar','cleopara'],
    countries:['egypt','alxandria']
}

let alkeys = Object.keys(words);
// console.log(alkeys);
let randomnumber = Math.floor(Math.random()*alkeys.length);
// console.log(randomnumber);
let randomname = alkeys[randomnumber];
// console.log(randomname);
let randomvalue = words[randomname];
// console.log(randomvalue);
let randomvaluenum =Math.floor(Math.random()*randomvalue.length)
let randomValuee =randomvalue[randomvaluenum];

document.querySelector('.game-info .category span').innerHTML =randomname;

let lettersguess = document.querySelector('.letters-guess');

let lettersandspace = Array.from(randomValuee);
// console.log(lettersandspace);

lettersandspace.forEach(letter =>{
    let span =document.createElement('span');
    if(letter == ''){
        span.className ='with-space';
    }
    lettersguess.appendChild(span);
});

let guessspans = document.querySelectorAll('.letters-guess span');
let wrongattempts = 0;
let thedraw = document.querySelector('.hangman-draw');


document.addEventListener("click", (e) => {
    let thestatus = false;
    if(e.target.className === 'letter-box'){
        e.target.classList.add('clicked');
        let theclickedletter = e.target.innerHTML.toLowerCase();
            let thechosenword = Array.from(randomValuee.toLowerCase())
        // console.log(theclickedletter);
            //  console.log(lettersandspace);
        
            lettersandspace.forEach((wordletter , wordindex) =>{
            if(theclickedletter == wordletter){
                thestatus = true;
                // console.log(`found at index number ${wordindex}`);
                guessspans.forEach((span , spanidex) => {
                    if( wordindex == spanidex){
                        span.innerHTML = theclickedletter;

                    }

                });


            }
        });
        // console.log(thestatus);
        if(thestatus !== true){
            wrongattempts++;
            thedraw.classList.add(`wrong-${wrongattempts}`);
            if(wrongattempts ==8){
                // endgame();
                letterscontainer.classList.add('finished');
            }
        }
    
    }
});




