let home = 0
let guest = 0

let scoreELh = document.getElementById("score_card_h")
let scoreELg = document.querySelector("#score_card_g")


let h1 = document.querySelector("#h1_btn")
let h2 = document.querySelector("#h2_btn")
let h3 = document.querySelector("#h3_btn")
let a1 = document.querySelector("#a1_btn")
let a2 = document.querySelector("#a2_btn")
let a3 = document.querySelector("#a3_btn")

function adding_h1(){
    home += 1
    scoreELh.innerText = home
    }

function adding_h2(){
    home += 2
    scoreELh.innerText = home
    }

function adding_h3(){
    home += 3
    scoreELh.innerText = home
    }

function adding_a1(){
    guest += 1
    scoreELg.innerText = guest
}

function adding_a2(){
    guest += 2
    scoreELg.innerText = guest
}

function adding_a3(){
    guest += 3
    scoreELg.innerText = guest
}