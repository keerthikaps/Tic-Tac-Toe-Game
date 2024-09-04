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
  currentPlayer: string = 'X';
  board: string[] = ['', '', '', '', '', '', '', '', ''];
  result: string = '';

  get cells(): string[] {
    return this.board;
  }

  makeMove(index: number): void {
    if (this.board[index] === '' && !this.result) {
      this.board[index] = this.currentPlayer;
      if (this.checkWinner()) {
        this.result = `${this.currentPlayer} wins!`;
      } else if (!this.board.includes('')) {
        this.result = "It's a draw!";
      } else {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
      }
    }
  }

  checkWinner(): boolean {
    const winConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for (let condition of winConditions) {
      const [a, b, c] = condition;
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        return true;
      }
    }

    return false;
  }

  newGame(): void {
    this.currentPlayer = 'X';
    this.board = ['', '', '', '', '', '', '', '', ''];
    this.result = '';
  }
}
