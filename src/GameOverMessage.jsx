import App from "./App"

function GameOverMessage ({playerHealth, enemyHealth, gameOver}) {


    return (
        <div className="GameOverMessage">
            <p>
                {gameOver} 
            </p>
        </div>
    )
}

//remove player is in the lead if game's over
export {GameOverMessage}