import App from "./App"

function RoundOverview ({playerHealth, enemyHealth, gameOver}) {


    return (
        <div className="RoundOverview">
            <p>
                {playerHealth > enemyHealth ? "Player is in the lead! 🧑‍🚀" : "Enemy is in the lead! 👽"}
            </p>
        </div>
    )
}

export {RoundOverview}