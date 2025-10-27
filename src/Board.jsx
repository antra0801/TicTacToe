import { useState } from 'react'
import './App.css'
import Square from './Square'

function calculateWinner(sqr){
    //array containing indexes for a win condition
    const lines = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]

    for (let index = 0; index < lines.length; index++) {
        //storing indexes say; [0,1,2] = lines[0]
        const [a , b , c] = lines[index];     
        //checking with the indexes of val array
        if(sqr[a] && sqr[a] === sqr[b] && sqr[a]=== sqr[c] ){
            return sqr[a]
        }
    }
}



function Board() {
    const [val, setVal] = useState(Array(9).fill(null))
    // filling all the values of all square to null

    const [chance, setchance] = useState(true)

    const handleClick = (i) => {
        // console.log(i);

        //if any of the square / button already clicked , say ; "x" should not change to "o" when clicked again
        if(calculateWinner(val)||val[i]){
            return;
        }

        //copying the val array to nestSquares 
        const nextSquare = val.slice()
        if (chance) {
            nextSquare[i] = "X";
        }
        else {
            nextSquare[i] = "O";
        }

        setVal(nextSquare)
        setchance(!chance)
    }


    const winner = calculateWinner(val)
    let status ;
    if(winner) {
        status =  `winner of the game : ${winner}`
    }
    else if (!val.includes(null)) {
        status ="Try your luck next time"
    } 
    else{
        status = `Next Player : ${chance? "X" : "O"}`
    }


    return (
        <>
       <div>{status}</div>
            <div className='board'>
                {/* passing the button numbers to dynamically handle the  button click */}
                <Square value={val[0]} onclick={() => handleClick(0)} />
                <Square value={val[1]} onclick={() => handleClick(1)} />
                <Square value={val[2]} onclick={() => handleClick(2)} />
            </div>

            <div className='board'>
                <Square value={val[3]} onclick={() => handleClick(3)} />
                <Square value={val[4]} onclick={() => handleClick(4)} />
                <Square value={val[5]} onclick={() => handleClick(5)} />
            </div>
            <div className='board'>
                <Square value={val[6]} onclick={() => handleClick(6)} />
                <Square value={val[7]} onclick={() => handleClick(7)} />
                <Square value={val[8]} onclick={() => handleClick(8)} />
            </div>

        </>
    )
}

export default Board
