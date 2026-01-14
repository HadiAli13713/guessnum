let again = document.getElementById("again")
let input = document.getElementById("input")
let start = document.getElementById("start")
let check = document.getElementById("check")
let schore = document.getElementById("schore")
let highschore = document.getElementById("highschore")

let number = Math.floor(Math.random() *20)
let counter = 20
schore.innerText = counter

check.addEventListener('click' , function(e){
    // console.log(number);
     if(counter == 2){
        alert('Game oyer')
        start.innerText = 'Start Guessing'
        schore.innerText = '20'
        highschore.innerText = '0'
        input = ""
        return;
    }
    if(input.value == ""){
        alert('please enter number')
        return;
    }
    if(input.value == number){
      highschore.innerText = counter
      start.innerText = 'Start Guessing'  
      alert('Yuo win the guess')
      input.value = null
    }
    
    else if(input.value < +number){
        start.innerText = 'To low'
        input.value = null
        --counter
    }else if(input.value > +number){
        start.innerText = 'To High'
        input.value = null
        --counter  
    }
    
    schore.innerText = counter
    
    
})
function Again(){
start.innerText = 'Start Guessing'
        schore.innerText = '20'
        highschore.innerText = '0'
        input = ""
}

