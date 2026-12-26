🧠 Mind Reader

A Behaviour-Based Predictive Rock-Paper-Scissors Game

📌 About the Project

Mind Reader is a browser-based Rock-Paper-Scissors game developed using HTML, CSS, and JavaScript.

Unlike a traditional Rock-Paper-Scissors game, Mind Reader attempts to predict the player's next move by studying their previous choices and behaviour patterns.

The computer learns from past moves and selects a response that can beat its prediction.

The main purpose of this project is to explore how simple behaviour patterns and historical data can help a computer make predictions.

🎯 Project Objectives

- To develop an interactive Rock-Paper-Scissors game.
- To understand how computers can learn from previous user behaviour.
- To implement behaviour-based prediction strategies.
- To compare a learning computer with a random computer.
- To analyse game results using collected experimental data.

⚙️ Technologies Used

- HTML – Game structure.
- CSS – Styling and user interface.
- JavaScript – Game logic and prediction algorithms.
- Arrays and Objects – Storing and analysing previous moves.
- CSV – Exporting experiment records.
- GitHub – Project repository and version control.
- GitHub Pages – Publishing the game online.

🎮 Game Features

1. Rock, Paper, Scissors Gameplay: Players can select one of three moves.
2. Learning Mode: The computer studies previous player moves and identifies patterns.
3. Random Mode: The computer selects moves randomly.
4. Frequency Strategy: Predicts the player's most frequently selected move.
5. Pattern Strategy: Predicts the player's next move based on what they usually play after their previous move.
6. Scoreboard: Displays player wins, computer wins and draws.
7. Prediction Explanation: Shows a simple explanation of how the computer made its prediction.
8. Win-Rate Display: Displays the computer's win rate.
9. CSV Export: Allows experiment records to be downloaded for analysis.
10. No-Cheating Mechanism: The computer prepares its move before the player makes a selection.

🧠 How Does Mind Reader Work?

The computer stores the player's previous moves in memory.

In Learning Mode, it analyses the player's behaviour and attempts to predict the next move.

It then selects the move that beats its prediction.

For example, if the computer predicts that the player will choose Rock, it selects Paper.

In Random Mode, the computer chooses its move randomly without studying the player's behaviour.

🧪 Experiment

The game was tested with 20 participants.

Each participant played:

- 30 rounds in Learning Mode.
- 30 rounds in Random Mode.

Total Experiment

- Participants: 20
- Learning Mode rounds: 600
- Random Mode rounds: 600
- Total rounds: 1,200

📊 Overall Experiment Results

Mode| AI Wins| Player Wins| Draws| AI Win Rate
Learning Mode| 306| 156| 138| 51%
Random Mode| 180| 202| 218| 30%

Result Analysis

The computer achieved a 51% win rate in Learning Mode compared with 30% in Random Mode.

This represents a difference of 21 percentage points.

The results suggest that studying previous player behaviour can improve the computer's performance compared with random selection.

📈 Comparison of Two Prediction Strategies

Two prediction strategies were compared through an offline simulation using the same 600 player moves collected during the Learning Mode experiment.

Strategies

1. Frequency Strategy

The computer predicts the player's most frequently selected move from previous moves.

2. Pattern Strategy

The computer predicts the player's next move based on the moves they usually select after their previous move.

Offline Simulation Results

Strategy| AI Wins| Player Wins| Draws| AI Win Rate
Frequency Strategy| 170| 250| 180| 28.33%
Pattern Strategy| 291| 169| 140| 48.50%

Strategy Analysis

The Pattern Strategy achieved a 48.50% AI win rate, while the Frequency Strategy achieved 28.33%.

The Pattern Strategy performed better by 20.17 percentage points in this offline simulation.

Note: This comparison was conducted through offline simulation using previously collected player moves. It was not a separate live participant experiment.

🔍 Why Does It Work?

People sometimes repeat familiar choices or follow patterns in their decisions.

By studying previous moves, the computer can identify repeated behaviour and use it to predict possible future choices.

However, the prediction is not always correct because players can change their behaviour or choose moves randomly.

🏁 Conclusion

Mind Reader demonstrates how a computer can use previous user behaviour to make predictions in a simple game.

The experiment showed that Learning Mode achieved a higher computer win rate than Random Mode.

The offline strategy comparison also showed that the Pattern Strategy performed better than the Frequency Strategy on the recorded player-move sequences.

This project demonstrates the practical application of JavaScript, data storage, pattern recognition, prediction logic and experimental data analysis.

🚀 How to Play

1. Open the Mind Reader game using its GitHub Pages website.
2. Enter the participant ID when conducting an experiment.
3. Select the desired game mode.
4. Choose Rock, Paper or Scissors.
5. Observe the result and prediction explanation.
6. Use the CSV export feature to save experiment records.

🌐 Live Project

Play Mind Reader:https://itzkrutikam0re.github.io/Mind-Reader/



🖼️ Project Screenshots

1. Homepage

![Homepage](./screenshots/homepage.png)
2. About Project

![About Project](./screenshots/about%20project.png)

3. Scoreboard

![Scoreboard](./screenshots/Scoreboard.png)

4. Move History

![Move History](./screenshots/move%20history.png)

5. Winner Analysis

![Winner Analysis](./screenshots/winner%20analysis.png)


📊 Experiment Data

The experiment data collected during the testing of Mind Reader is available in the "Data" folder.

The folder contains CSV files recording the results of the Rock-Paper-Scissors experiments conducted with 20 participants.

These datasets are used to:

- Analyse the AI's performance in Learning Mode and Random Mode.
- Compare AI wins, player wins, and draws.
- Evaluate the prediction strategies.
- Support the experimental results presented in this project.

"View Experiment Data (CSV Files)" https://github.com/itzkrutikam0re/Mind-Reader/tree/main/Data


🎥 Project Demo Video

Watch the complete demonstration of my Mind Reader project:

"▶ Watch Mind Reader Demo on YouTube" https://youtu.be/4lAJsnCvNR4

👨‍💻 Project Information

- Project: Mind Reader
- Course: FY BSc Data Science (FY BSc DS)
- Project Type: Quick Build
- Domain: Behaviour-Based Prediction
- Development Languages: HTML, CSS and JavaScript

---

Developed as an academic project to explore behaviour-based prediction through an interactive game.
