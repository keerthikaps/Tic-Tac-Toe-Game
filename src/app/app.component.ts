import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Tic-Tac-Game';
  grid: string[][] = [
    [" ", " ", " "],
    [" ", " ", " "],
    [" ", " ", " "]
  ];
  round: string = "X";
  message: string = "";

  X_Or_O(line: number, cell: number): void {
    if (this.message === "" && this.grid[line][cell] === " ") {
        this.grid[line][cell] = this.round;
        this.round = this.round === "X" ? "O" : "X";
        this.checkForSequence();
    }
  }

  resetGame(): void {
    this.grid = [
      [" ", " ", " "],
      [" ", " ", " "],
      [" ", " ", " "]
    ];
    this.round = "X";
    this.message = "";
  }

  disableAll(): void {
    //
  }

  checkForSequence(): void {
    const winningCombinations = [
      [[0, 0], [0, 1], [0, 2]],
      [[1, 0], [1, 1], [1, 2]],
      [[2, 0], [2, 1], [2, 2]],
      [[0, 0], [1, 0], [2, 0]],
      [[0, 1], [1, 1], [2, 1]],
      [[0, 2], [1, 2], [2, 2]],
      [[0, 0], [1, 1], [2, 2]],
      [[0, 2], [1, 1], [2, 0]]
    ];

    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (this.grid[a[0]][a[1]] !== " " &&
          this.grid[a[0]][a[1]] === this.grid[b[0]][b[1]] &&
          this.grid[a[0]][a[1]] === this.grid[c[0]][c[1]]) {
        this.message = `${this.grid[a[0]][a[1]]} is the Winner!!!`;
        return;
      }
    }

    if (this.grid.flat().every(cell => cell !== " ")) {
      this.message = "It's a Draw!";
    }
  }
}
