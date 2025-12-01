/**
 * Game data configuration
 * Add new games here with their title, image URL, and game URL
 */

export interface Game {
  id: string;
  title: string;
  image: string;
  url: string;
  category?: string;
}

export const games: Game[] = [
  {
    id: "1",
    title: "Tic Tac Toe",
    image:
      "https://img.icons8.com/?size=100&id=UUghW4ZoBMxf&format=png&color=000000",
    url: "https://playtictactoe.org/",
    category: "Strategy",
  },
  {
    id: "2",
    title: "Crocword",
    image:
      "https://img.icons8.com/?size=100&id=o5xrp18avLkq&format=png&color=000000",
    url: "https://www.crazygames.com/game/crocword",
    category: "Board",
  },
  {
    id: "3",
    title: "Chess",
    image: "https://img.icons8.com/?size=100&id=64610&format=png&color=000000",
    url: "https://www.chess.com/play/computer",
    category: "Strategy",
  },
  {
    id: "4",
    title: "2048",
    image:
      "https://img.icons8.com/?size=100&id=xc77LZDp1FNP&format=png&color=000000",
    url: "https://play2048.co/",
    category: "Puzzle",
  },
  {
    id: "5",
    title: "Snake",
    image:
      "https://img.icons8.com/?size=100&id=TcxwS49rWq2q&format=png&color=000000",
    url: "https://playsnake.org/",
    category: "Arcade",
  },
  {
    id: "6",
    title: "Sudoku",
    image:
      "https://img.icons8.com/?size=100&id=JS5yyqih4zYG&format=png&color=000000",
    url: "https://sudoku.com/",
    category: "Puzzle",
  },
  {
    id: "7",
    title: "Minesweeper",
    image:
      "https://img.icons8.com/?size=100&id=fkjkauaIyFQt&format=png&color=000000",
    url: "https://minesweeperonline.com/",
    category: "Puzzle",
  },
  {
    id: "8",
    title: "Checkers",
    image:
      "https://img.icons8.com/?size=100&id=AVjywBMTE-mJ&format=png&color=000000",
    url: "https://cardgames.io/checkers/",
    category: "Board",
  },
  {
    id: "9",
    title: "Connect 4",
    image:
      "https://img.icons8.com/?size=100&id=EY37PKFPFw55&format=png&color=000000",
    url: "https://papergames.io/en/connect4",
    category: "Board",
  },
  {
    id: "10",
    title: "Gomoku (Five in a Row)",
    image: "https://img.icons8.com/?size=100&id=11907&format=png&color=000000",
    url: "https://papergames.io/en/gomoku",
    category: "Strategy",
  },
  {
    id: "11",
    title: "Slither.io",
    image:
      "https://img.icons8.com/?size=100&id=79MuHFX083Ic&format=png&color=000000",
    url: "https://slither.io/",
    category: "Arcade",
  },
  {
    id: "12",
    title: "Agar.io",
    image:
      "https://img.icons8.com/?size=100&id=rCMgUHUAhuWi&format=png&color=000000",
    url: "https://agar.io/",
    category: "Arcade",
  },
  {
    id: "13",
    title: "Solitaire",
    image:
      "https://img.icons8.com/?size=100&id=cUYWWFxz2YuO&format=png&color=000000",
    url: "https://solitaired.com/",
    category: "Card",
  },
  {
    id: "14",
    title: "Uno Online",
    image:
      "https://img.icons8.com/?size=100&id=UUiVGHcUwjtb&format=png&color=000000",
    url: "https://play.unofreak.com/",
    category: "Card",
  },
  {
    id: "15",
    title: "Tetris",
    image:
      "https://img.icons8.com/?size=100&id=kNOctwAnIu95&format=png&color=000000",
    url: "https://tetr.io/",
    category: "Arcade",
  },
  {
    id: "16",
    title: "GeoGuessr Free Map",
    image: "https://img.icons8.com/?size=100&id=113806&format=png&color=000000",
    url: "https://www.geoguessr.com/free",
    category: "Trivia",
  },
  {
    id: "17",
    title: "Krunker FPS",
    image:
      "https://img.icons8.com/?size=100&id=4E0RGWdOZqBN&format=png&color=000000",
    url: "https://krunker.io/",
    category: "Action",
  },
  {
    id: "18",
    title: "Higher Lower Game",
    image: "https://img.icons8.com/?size=100&id=64114&format=png&color=000000",
    url: "https://www.higherlowergame.com/",
    category: "Trivia",
  },
  {
    id: "19",
    title: "Quick Draw AI",
    image: "https://img.icons8.com/?size=100&id=22298&format=png&color=000000",
    url: "https://quickdraw.withgoogle.com/",
    category: "Fun",
  },
  {
    id: "20",
    title: "Slope",
    image: "https://img.icons8.com/?size=100&id=111401&format=png&color=000000",
    url: "https://slope-game.github.io/slope/",
    category: "Arcade",
  },
  {
    id: "21",
    title: "Bubbles Shooter",
    image:
      "https://img.icons8.com/?size=100&id=bDdyGR9fN5ny&format=png&color=000000",
    url: "https://bubble-shooter.freeonlinegames.com/",
    category: "Casual",
  },
];
