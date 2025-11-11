// 追加したDOM Elements
const tutorialBtn = document.getElementById("tutorialBtn");
const tutorialScreen = document.getElementById("tutorialScreen");
const tutorialCommandText = document.getElementById("tutorialCommandText");
const tutorialEnemyHandImg = document.getElementById("tutorialEnemyHandImg");
const tutorialChoiceButtons = document.querySelectorAll("#tutorialChoiceButtons button");
const tutorialResultDiv = document.getElementById("tutorialResult");
const tutorialNextBtn = document.getElementById("tutorialNextBtn");

// チュートリアル用変数
let tutorialSuccessCount = 0;
const TUTORIAL_GOAL = 5;
let tutorialEnemyHand = "";
let tutorialCurrentCommand = "";

// チュートリアル画面表示・非表示関数
function showTutorialScreen() {
  titleScreen.style.display = "none";
  tutorialScreen.style.display = "flex";
  gameScreen.style.display = "none";
  gameOverScreen.style.display = "none";
  nicknameInput.style.display = "none";
  tutorialSuccessCount = 0;
  tutorialNextBtn.style.display = "none";
  tutorialResultDiv.textContent = "";
  nextTutorialRound();
}
function hideTutorialScreen() {
  tutorialScreen.style.display = "none";
}

// チュートリアル進行
function nextTutorialRound() {
  tutorialResultDiv.textContent = "";
  tutorialNextBtn.style.display = "none";
  tutorialEnemyHand = randomEnemyHand();
  tutorialEnemyHandImg.src = handImages[tutorialEnemyHand];
  tutorialCurrentCommand = getCommand();
  tutorialCommandText.textContent = tutorialCurrentCommand;
}

function tutorialPlayerChoice(playerHand) {
  const outcome = judge(playerHand, tutorialEnemyHand);
  const correct = isCorrectChoice(playerHand, tutorialEnemyHand, tutorialCurrentCommand);
  if (correct) {
    tutorialSuccessCount++;
    tutorialResultDiv.textContent = `正解！あと${TUTORIAL_GOAL - tutorialSuccessCount}回で終了`;
    if (tutorialSuccessCount >= TUTORIAL_GOAL) {
      tutorialResultDiv.textContent = "チュートリアル終了！ゲーム本編へ進みます。";
      tutorialNextBtn.textContent = "ゲーム開始";
      tutorialNextBtn.style.display = "block";
    } else {
      tutorialNextBtn.textContent = "次へ";
      tutorialNextBtn.style.display = "block";
    }
  } else {
    tutorialResultDiv.textContent = "不正解！最初からやり直し。";
    tutorialSuccessCount = 0;
    tutorialNextBtn.textContent = "やり直す";
    tutorialNextBtn.style.display = "block";
  }
}

// イベントリスナー追加

tutorialBtn.addEventListener("click", () => {
  showTutorialScreen();
});

tutorialNextBtn.addEventListener("click", () => {
  if (tutorialSuccessCount >= TUTORIAL_GOAL) {
    // チュートリアル終了して本編開始
    hideTutorialScreen();
    startGame();
  } else {
    // 次のチュートリアルラウンドへ
    nextTutorialRound();
  }
});

tutorialChoiceButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tutorialPlayerChoice(btn.getAttribute("data-choice"));
  });
});

// またはタイトル画面のスタートはそのまま本編開始

startBtn.addEventListener("click", () => {
  startGame();
});
