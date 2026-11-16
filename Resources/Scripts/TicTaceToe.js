echo "# Arcade-" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/00corbincombs-star/Arcade-.git
git push -u origin main

import java.util.Scanner;

public class TicTacToe {

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        char[] board = {
            '1', '2', '3',
            '4', '5', '6',
            '7', '8', '9'
        };

        char player = 'X';
        boolean gameOver = false;

        while (!gameOver) {

            System.out.println("\nTic Tac Toe");

            for (int i = 0; i < 9; i++) {
                System.out.print(" " + board[i] + " ");

                if (i % 3 == 2) {
                    System.out.println();
                } else {
                    System.out.print("|");
                }
            }

            System.out.println("Player " + player + ", choose a space (1-9):");

            int choice = input.nextInt() - 1;

            if (choice < 0 || choice > 8 || board[choice] == 'X' || board[choice] == 'O') {
                System.out.println("Invalid move. Try again.");
                continue;
            }

            board[choice] = player;

            if (checkWinner(board, player)) {
                System.out.println("Player " + player + " wins!");
                gameOver = true;
            } else if (isTie(board)) {
                System.out.println("It's a tie!");
                gameOver = true;
            } else {
                player = (player == 'X') ? 'O' : 'X';
            }
        }

        input.close();
    }

    public static boolean checkWinner(char[] board, char player) {

        int[][] wins = {
            {0, 1, 2},
            {3, 4, 5},
            {6, 7, 8},
            {0, 3, 6},
            {1, 4, 7},
            {2, 5, 8},
            {0, 4, 8},
            {2, 4, 6}
        };

        for (int[] win : wins) {
            if (board[win[0]] == player &&
                board[win[1]] == player &&
                board[win[2]] == player) {
                return true;
            }
        }

        return false;
    }

    public static boolean isTie(char[] board) {
        for (char space : board) {
            if (space != 'X' && space != 'O') {
                return false;
            }
        }

        return true;
    }
}


