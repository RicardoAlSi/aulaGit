document.addEventListener('DOMContentLoaded', ()=>{


    let squares = document.querySelectorAll(".square")

    squares.forEach((square)=>{
        square.addEventListener('click', handClick)
    })

})

function handClick(event){
    console.log(event.target)

    let square = event.target
    let position = square.id
    let player1 = document.getElementById('player1')
    let player2 = document.getElementById('player2')
    
    if (handleMov(position)){

        setTimeout(()=>{
            alert("O jogo acabou! O jogador foi o " + (playerTime==0?'\uD83D\uDEE1️':'\u2694️') )
            if (playerTime == 0){
                player1.innerHTML = parseInt(player1.innerHTML) + 1
            }else{
                player2.innerHTML = parseInt(player2.innerHTML) + 1
            }
            resetJogo()
        }, 10)
        
    }
    updateSquare(position)
}

function updateSquare(position){
    let square = document.getElementById(position.toString())
    let symbol = board[position]
    square.innerHTML = `<div class='${symbol} belezinha' ></div>`
}

function resetJogo(){
    let squares = document.querySelectorAll(".square")
    
    squares.forEach((square)=>{
        let symbols = square.querySelectorAll('.belezinha')
        symbols.forEach(symbol => symbol.remove())
    })
    board = ['', '', '', '', '', '', '', '', '']
    gameOver = false
    playerTime = 0
} 

function recomecarPont(){
    let player1 = document.getElementById('player1')
    let player2 = document.getElementById('player2')

    player1.innerHTML = parseInt(0)
    player2.innerHTML = parseInt(0)
}