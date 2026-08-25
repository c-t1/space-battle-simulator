function SpaceShips ({playerHealth, enemyHealth}) {


    return (
        <div className="ShipPanels">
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