import App from "./App"

function SpaceShips ({playerHealth, enemyHealth}) {


    return (
        <div>
            <p  className="SpaceShips">
                🧑‍🚀 Health: {playerHealth} 
            </p>
            <p className="Ufo">
                👽 Health: {enemyHealth}
            </p>
        </div>
    )
}

export {SpaceShips}