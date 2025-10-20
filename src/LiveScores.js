function LiveScores() {
    const matches = [

        { team1: "Barcelona", team2: "Real", score: "2 : 1" },
        { team1: "PSG", team2: "Lyon", score: "1 : 0" },
        { team1: "Arsenal", team2: "Chelsea", score: "0 : 0" },
        { team1: "Juventus", team2: "Milan", score: "3 : 2" }

    ]
    return (
        <div className="live-scores">
            <h2>Wyniki na żywo</h2>
            <div className="scores-grid">

                {matches.map((m, i) => (
                    <div className="score-card" key={i}>
                        <div>{m.team1} vs {m.team2}</div>
                        <div className="score">{m.score}</div>
                    </div>

                ))}
            </div>
        </div>

    )

}

export default LiveScores
