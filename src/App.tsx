import { useState } from "react";
import "./App.css";

type Player = "X" | "O";
type Cell = Player | null;

const emptyBoard: Cell[] = Array(9).fill(null);

function checkWinner(board: Cell[]): { winner: Player; line: number[] } | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, line: [a, b, c] };
    }
  }
  return null;
}


function App() {
  const [board, setBoard] = useState<Cell[]>([...emptyBoard]);
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [wins, setWins] = useState<{ X: number; O: number }>({ X: 0, O: 0 });

  function handleClick(idx: number) {
    if (board[idx] || winner) return;
    const newBoard = board.slice();
    newBoard[idx] = currentPlayer;
    const winResult = checkWinner(newBoard);
    setBoard(newBoard);
    if (winResult) {
      setWinner(winResult.winner);
      setWinningLine(winResult.line);
      setWins((w) => ({ ...w, [winResult.winner]: w[winResult.winner] + 1 }));
      setGamesPlayed((g) => g + 1);
    } else if (newBoard.every((cell) => cell)) {
      // Draw
      setWinner(null);
      setWinningLine(null);
      setGamesPlayed((g) => g + 1);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  }

  function resetBoard() {
    setBoard([...emptyBoard]);
    setWinner(null);
    setWinningLine(null);
    setCurrentPlayer(gamesPlayed % 2 === 0 ? "X" : "O");
  }

  return (
    <div>
      <h1>Tuq Tac Toe</h1>
      <div className="info-panel">
        <div>Games Played: {gamesPlayed}</div>
        <div>
          Wins - X: {wins.X} | O: {wins.O}
        </div>
      </div>
      <div className="board">
        {board.map((cell, idx) => (
          <button
            style={{
              width: "60px",
              height: "60px",
              fontSize: "24px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor:
                winningLine && winningLine.includes(idx)
                  ? "#36a2bdff"
                  : undefined,
              color:
                winningLine && winningLine.includes(idx)
                  ? "#222"
                  : undefined,
              fontWeight:
                winningLine && winningLine.includes(idx)
                  ? "bold"
                  : undefined,
              border:
                winningLine && winningLine.includes(idx)
                  ? "3px solid #ffffffff"
                  : undefined,
            }}
            key={idx}
            className="cell"
            onClick={() => handleClick(idx)}
            disabled={!!cell || !!winner}
          >
            {cell}
          </button>
        ))}
      </div>
      {winner !== null || board.every((cell) => cell) ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }} className="status-panel">
          {winner ? (
            <span>
              Winner: {" "}
              <span className={winner === "X" ? "x-turn" : "o-turn"}>
                {winner}
              </span>
            </span>
          ) : (
            <span>It's a draw!</span>
          )}
          <button className="reset-btn" onClick={resetBoard}>
            Play Again
          </button>
        </div>
      ) : (
        <div>
          Turn: {" "}
          <span className={currentPlayer === "X" ? "x-turn" : "o-turn"}>
            {currentPlayer}
          </span>
        </div>
      )}
    </div>
  );
}

export default App;
