import React, { useEffect, useState } from 'react'
import './App.css'
import {GameOverMessage} from './GameOverMessage.jsx'
import {RoundOverview} from './RoundOverview.jsx'
// import {Ufo} from './Ufo.jsx'
import {SpaceShips} from './SpaceShips.jsx'

function App ({minDamage = 1, maxDamage = 10}) {

const [playerHealth, setPlayerHealth] = React.useState(100); //setting the player, and enemy health (change = useState needed)
const [enemyHealth, setEnemyHealth] = React.useState(100);

function gameOver () { //this will be what renders in the message at the bottom, use a paragraph for this and center it. 
  if (playerHealth <= 0 && enemyHealth <= 0)
    return "Draw"
  else if (enemyHealth <= 0)
    return "Player Wins"
  else if (playerHealth <= 0)
      return "Enemy Wins"
  else 
      return "The Fight Wages on..."
}

function fire() {
  const playerDamage = Math.floor(Math.random() * (maxDamage - minDamage + 1) + minDamage) //damage previously rendered the same value for both, has to be unique damage calculations for each this way. 
  const enemyDamage = Math.floor(Math.random() * (maxDamage - minDamage + 1) + minDamage)
  setPlayerHealth(prev => Math.max(0, prev - playerDamage));  //Math.max (whichever is higher is returned, 0 or prev-damage result)
  setEnemyHealth(prev => Math.max(0, prev - enemyDamage)); 

  // console.log(playerHealth)
  // console.log(enemyHealth)
}

function restart() {
    setPlayerHealth(100);
    setEnemyHealth(100);
}

const isGameOver = playerHealth <= 0 || enemyHealth <= 0

    return (
      <div className="App">
        <h1>Space Battle Simulator</h1>
          {isGameOver 
          ? <button className="RestartButton" onClick={restart}>Restart? 🔄️</button> 
          : <button className="FireButton" onClick={fire}>Fire! 🚀</button>}
          <SpaceShips playerHealth={playerHealth} enemyHealth={enemyHealth}/>
          {/* <Ufo playerHealth={playerHealth} enemyHealth={enemyHealth}/> */}
          <RoundOverview playerHealth={playerHealth} enemyHealth={enemyHealth} gameOver={gameOver()}/>
          <GameOverMessage playerHealth={playerHealth} enemyHealth={enemyHealth} gameOver={gameOver()}/>
      </div>
      
    )

}
export default App

// setPlayerHealth(playerHealth - Math.floor(Math.random() * 10)) set as a damage variable instead, this will give negative numbers;
// setEnemyHealth(enemyHealth - Math.floor(Math.random() * 10));

// import {useEffect, useState } from "react";
// function App() {

const [number, setNumber] = useState(0);

useEffect(() => {
  console.log("effect")
  //toggle

  setInterval(() => {
    setNumber(prev=>prev+1);
  }, 1000);

  return ()=> {
    clearInterval(interval) //clean up function
  }
}, []);

return <div>{number} cleaning time</div>

//const controller = new AbortController(); cancels an API requests

