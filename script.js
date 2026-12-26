// MIND READER - College Project
// Two prediction strategies + Random Mode

let playerScore = 0;
let aiScore = 0;
let drawScore = 0;

let playerHistory = [];
let experimentRecords = [];
let strategyStats = {
    frequency: { wins: 0, losses: 0, draws: 0 },
    pattern: { wins: 0, losses: 0, draws: 0 },
    random: { wins: 0, losses: 0, draws: 0 }
};
let gameStarted = false;

let selectedMode = "frequency";

let currentPrediction = null;
let currentAIMove = null;
let currentExplanation = "";

let predictionTotal = 0;
let predictionCorrect = 0;

const moves = ["rock", "paper", "scissors"];

const startButton = document.getElementById("startButton");
const choiceButtons = document.querySelectorAll(".choice");

const resultBox = document.getElementById("result");

const playerScoreDisplay = document.getElementById("playerScore");
const aiScoreDisplay = document.getElementById("aiScore");
const drawScoreDisplay = document.getElementById("drawScore");


// Find the move that beats another move
function counterMove(move) {
    if (move === "rock") return "paper";
    if (move === "paper") return "scissors";
    return "rock";
}


// Generate a random move
function randomMove() {
    return moves[Math.floor(Math.random() * moves.length)];
}


// STRATEGY 1: Most frequently played move
function predictByFrequency() {

    if (playerHistory.length === 0) {
        return null;
    }

    let counts = {
        rock: 0,
        paper: 0,
        scissors: 0
    };

    playerHistory.forEach(move => {
        counts[move]++;
    });

    let highest = Math.max(...Object.values(counts));

    let candidates = moves.filter(
        move => counts[move] === highest
    );

    return candidates[
        Math.floor(Math.random() * candidates.length)
    ];
}


// STRATEGY 2: Move played after the previous move
function predictByPattern() {

    if (playerHistory.length < 2) {
        return null;
    }

    let previousMove =
        playerHistory[playerHistory.length - 1];

    let counts = {
        rock: 0,
        paper: 0,
        scissors: 0
    };

    for (let i = 0; i < playerHistory.length - 1; i++) {

        if (playerHistory[i] === previousMove) {
            counts[playerHistory[i + 1]]++;
        }
    }

    let highest = Math.max(...Object.values(counts));

    if (highest === 0) {
        return null;
    }

    let candidates = moves.filter(
        move => counts[move] === highest
    );

    return candidates[
        Math.floor(Math.random() * candidates.length)
    ];
}


// Prepare AI move BEFORE the next player click
function prepareNextRound() {

    currentPrediction = null;

    if (selectedMode === "random") {

        currentAIMove = randomMove();

        currentExplanation =
            "Random mode: the computer selected a move randomly.";

        return;
    }

    if (selectedMode === "frequency") {

        currentPrediction = predictByFrequency();

        currentExplanation =
            "Frequency strategy: ";

        if (currentPrediction === null) {

            currentAIMove = randomMove();

            currentExplanation +=
                "Not enough history yet. The computer selected randomly.";

        } else {

            currentAIMove = counterMove(currentPrediction);

            currentExplanation +=
                "The computer predicts your most frequently played move: " +
                currentPrediction.toUpperCase() + ".";
        }

        return;
    }

    if (selectedMode === "pattern") {

        currentPrediction = predictByPattern();

        currentExplanation =
            "Pattern strategy: ";

        if (currentPrediction === null) {

            currentAIMove = randomMove();

            currentExplanation +=
                "Not enough pattern data yet. The computer selected randomly.";

        } else {

            currentAIMove = counterMove(currentPrediction);

            currentExplanation +=
                "The computer predicts your likely next move: " +
                currentPrediction.toUpperCase() + ".";
        }
    }
}


// Play one round
function playGame(playerMove) {

    if (!gameStarted) {
        resultBox.textContent = "Press START GAME first.";
        return;
    }

    // Use the AI move that was already prepared
    let aiMove = currentAIMove;

    // Check prediction accuracy
    if (selectedMode !== "random" && currentPrediction !== null) {

        predictionTotal++;

        if (playerMove === currentPrediction) {
            predictionCorrect++;
        }
    }

    // Decide the winner
    let outcome = "";

    if (playerMove === aiMove) {

        drawScore++;
        outcome = "DRAW!";

    } else if (
        (playerMove === "rock" && aiMove === "scissors") ||
        (playerMove === "paper" && aiMove === "rock") ||
        (playerMove === "scissors" && aiMove === "paper")
    ) {

        playerScore++;
        outcome = "YOU WIN!";

    } else {

        aiScore++;
        outcome = "AI WINS!";
    }
// Save experiment result
experimentRecords.push({
    participant: document.getElementById("playerName").value.trim() || "Unknown",
    mode: selectedMode,
    playerMove: playerMove,
    aiMove: aiMove,
    outcome: outcome
});
  // Update strategy statistics
if (selectedMode === "frequency") {
    if (outcome === "AI WINS!") {
        strategyStats.frequency.wins++;
    } else if (outcome === "YOU WIN!") {
        strategyStats.frequency.losses++;
    } else {
        strategyStats.frequency.draws++;
    }
}

else if (selectedMode === "pattern") {
    if (outcome === "AI WINS!") {
        strategyStats.pattern.wins++;
    } else if (outcome === "YOU WIN!") {
        strategyStats.pattern.losses++;
    } else {
        strategyStats.pattern.draws++;
    }
}

else if (selectedMode === "random") {
    if (outcome === "AI WINS!") {
        strategyStats.random.wins++;
    } else if (outcome === "YOU WIN!") {
        strategyStats.random.losses++;
    } else {
        strategyStats.random.draws++;
    }
}
  // Update strategy comparison display

document.getElementById("frequencyWins").textContent =
    strategyStats.frequency.wins;

document.getElementById("frequencyLosses").textContent =
    strategyStats.frequency.losses;

document.getElementById("frequencyDraws").textContent =
    strategyStats.frequency.draws;


document.getElementById("patternWins").textContent =
    strategyStats.pattern.wins;

document.getElementById("patternLosses").textContent =
    strategyStats.pattern.losses;

document.getElementById("patternDraws").textContent =
    strategyStats.pattern.draws;


document.getElementById("randomWins").textContent =
    strategyStats.random.wins;

document.getElementById("randomLosses").textContent =
    strategyStats.random.losses;

document.getElementById("randomDraws").textContent =
    strategyStats.random.draws;
  // Automatic Winner Analysis

let modes = ["frequency", "pattern", "random"];

let bestMode = "";
let highestRate = -1;

modes.forEach(mode => {

    let stats = strategyStats[mode];

    let total = stats.wins + stats.losses + stats.draws;

    let rate = total === 0 ? 0 : (stats.wins / total) * 100;

    if (total > 0 && rate > highestRate) {
        highestRate = rate;
        bestMode = mode;
    }

});

let bestStrategy = document.getElementById("bestStrategy");
let analysisMessage = document.getElementById("analysisMessage");

if (bestMode !== "") {

    bestStrategy.textContent =
        bestMode.toUpperCase() + " MODE IS CURRENTLY LEADING!";

    analysisMessage.textContent =
        "AI win rate: " + highestRate.toFixed(2) +
        "%. This strategy currently has the highest AI win rate.";

} else {

    bestStrategy.textContent = "Waiting for results...";

    analysisMessage.textContent =
        "Play games in all three modes to compare their performance.";
}
    // Save the player's move for future rounds
    playerHistory.push(playerMove);
  // Update player move history
document.getElementById("moveHistory").textContent =
    playerHistory.map(move => move.toUpperCase()).join(" → ");

    // Update scoreboard
    playerScoreDisplay.textContent = playerScore;
    aiScoreDisplay.textContent = aiScore;
    drawScoreDisplay.textContent = drawScore;
  // Update computer win rate
let totalRounds = playerScore + aiScore + drawScore;

let winRate = totalRounds === 0
    ? 0
    : Math.round((aiScore / totalRounds) * 100);

document.getElementById("winRateBar").style.width =
    winRate + "%";

document.getElementById("winRateText").textContent =
    winRate + "%";

    // Calculate prediction accuracy
    let accuracy = predictionTotal === 0
        ? 0
        : Math.round(
            (predictionCorrect / predictionTotal) * 100
        );

    // Display result
    resultBox.innerHTML = `
        <strong>You chose:</strong> ${playerMove.toUpperCase()}<br>

        <strong>Computer chose:</strong> ${aiMove.toUpperCase()}<br><br>

        <strong>${outcome}</strong><br><br>

        <strong>How I guessed:</strong><br>
        ${currentExplanation}<br><br>

        <strong>Prediction accuracy:</strong>
        ${accuracy}%<br>

        <strong>Predictions correct:</strong>
        ${predictionCorrect} / ${predictionTotal}<br>

        <strong>Total moves remembered:</strong>
        ${playerHistory.length}
    `;

    // Prepare the next AI move after saving this move,
    // but BEFORE the next player click.
    prepareNextRound();
}


// Start game and select mode
startButton.addEventListener("click", function() {

    let choice = prompt(
        "Choose game mode:\n\n" +
        "1 = Frequency Strategy\n" +
        "2 = Pattern Strategy\n" +
        "3 = Random Mode"
    );

    if (choice === "1") {
        selectedMode = "frequency";
    } else if (choice === "2") {
        selectedMode = "pattern";
    } else if (choice === "3") {
        selectedMode = "random";
    } else {
        alert("Please enter 1, 2, or 3.");
        return;
    }

    playerScore = 0;
    aiScore = 0;
    drawScore = 0;

    playerHistory = [];
  document.getElementById("moveHistory").textContent =
    "No moves played yet.";

    predictionTotal = 0;
    predictionCorrect = 0;

    gameStarted = true;

    playerScoreDisplay.textContent = 0;
    aiScoreDisplay.textContent = 0;
    drawScoreDisplay.textContent = 0;

  document.getElementById("winRateBar").style.width = "0%";
document.getElementById("winRateText").textContent = "0%";
    // AI prepares its move before the player clicks
    prepareNextRound();

    resultBox.textContent =
        "Game started! Mode: " +
        selectedMode.toUpperCase() +
        ". Choose your move.";

});


// Player move buttons
choiceButtons.forEach(button => {

    button.addEventListener("click", function() {

        let playerMove = this.dataset.move;

        playGame(playerMove);

    });

});
// Reset Game Button

const resetButton = document.getElementById("resetButton");

resetButton.addEventListener("click", function() {

    playerScore = 0;
    aiScore = 0;
    drawScore = 0;

    playerHistory = [];

    predictionTotal = 0;
    predictionCorrect = 0;

    playerScoreDisplay.textContent = 0;
    aiScoreDisplay.textContent = 0;
    drawScoreDisplay.textContent = 0;

    document.getElementById("winRateBar").style.width = "0%";
    document.getElementById("winRateText").textContent = "0%";

    document.getElementById("moveHistory").textContent =
        "No moves played yet.";

    gameStarted = false;

    currentPrediction = null;
    currentAIMove = null;

    resultBox.textContent =
        "Game reset! Press START GAME to play again.";

});
// Download detailed experiment results
const exportButton = document.getElementById("exportResultsButton");

exportButton.addEventListener("click", function() {
let selectedParticipant = document.getElementById("playerName").value.trim();

if (!selectedParticipant) {
    selectedParticipant = "Unknown";
}

let participantRecords = experimentRecords.filter(function(record) {
    return record.participant === selectedParticipant;
});
  if (participantRecords.length === 0) {
        alert("No experiment results recorded yet!");
        return;
    }

    let csv = "Type,Participant,Mode,Player Move,AI Move,Outcome,AI Wins,Player Wins,Draws,AI Win Rate\n";

    // Individual round records
    participantRecords.forEach(record => {

        csv += [
            "ROUND",
            record.participant,
            record.mode,
            record.playerMove,
            record.aiMove,
            record.outcome,
            "",
            "",
            "",
            ""
        ].join(",") + "\n";

    });

    // Summary for each participant and mode
    let summaries = {};

    experimentRecords.forEach(record => {

        let key = record.participant + "_" + record.mode;

        if (!summaries[key]) {
            summaries[key] = {
                participant: record.participant,
                mode: record.mode,
                wins: 0,
                losses: 0,
                draws: 0
            };
        }

        if (record.outcome === "AI WINS!") {
            summaries[key].wins++;
        } else if (record.outcome === "YOU WIN!") {
            summaries[key].losses++;
        } else {
            summaries[key].draws++;
        }

    });

    Object.values(summaries).forEach(item => {

        let total = item.wins + item.losses + item.draws;

        let rate = total === 0 ? 0 :
            ((item.wins / total) * 100).toFixed(2);

        csv += [
            "SUMMARY",
            item.participant,
            item.mode,
            "",
            "",
            "",
            item.wins,
            item.losses,
            item.draws,
            rate + "%"
        ].join(",") + "\n";

    });

    let file = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
let participantID = document.getElementById("playerName").value.trim();

if (!participantID) {
    participantID = "Unknown";
}

link.download = "Mind_Reader_" + participantID + ".csv";
    link.click();

    URL.revokeObjectURL(link.href);

});