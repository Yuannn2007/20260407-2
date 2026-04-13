let targetI, targetJ;
const gridSize = 100;
let gameState = 'START'; // START, PLAY, WIN, LOSE
let startTime; // 新增：紀錄開始時間
const gameDuration = 20; // 新增：總時長 20 秒

function setup() {
  createCanvas(windowWidth, windowHeight);
  resetGame();
}

function resetGame() {
  // 隨機選定一個方框的索引位置
  targetI = floor(random(width / gridSize));
  targetJ = floor(random(height / gridSize));
}

function draw() {
  background(255);

  if (gameState === 'PLAY') {
    // 計算剩餘時間
    let elapsed = (millis() - startTime) / 1000;
    let remaining = gameDuration - elapsed;

    // 如果時間到，進入失敗畫面
    if (remaining <= 0) {
      gameState = 'LOSE';
    }

  let cols = ceil(width / gridSize);
  let rows = ceil(height / gridSize);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * gridSize;
      let y = j * gridSize;

      // 繪製方框邊框
      stroke(200);
      noFill();
      // 注意：這裡移除了對 targetI/targetJ 的塗色，使其隱藏
      rect(x, y, gridSize, gridSize);

      // 當滑鼠滑過目前的方框時
      if (mouseX >= x && mouseX < x + gridSize && mouseY >= y && mouseY < y + gridSize) {
        // 計算目前方框與塗色方框的網格距離
        let d = dist(i, j, targetI, targetJ);
        let maxD = dist(0, 0, cols, rows); // 估算畫布內最大可能距離

        // 距離越近 (d越小)，圓越大；距離越遠，圓越小
        let circleSize = map(d, 0, maxD, gridSize * 0.9, 10);

        fill(255, 0, 0); // 紅色圓
        noStroke();
        ellipse(x + gridSize / 2, y + gridSize / 2, circleSize);
      }
    }
  }

    // 顯示倒數計時器
    fill(255, 0, 0); // 紅色
    noStroke();
    textAlign(CENTER, TOP);
    textSize(32);
    text("剩餘時間: " + nf(max(0, remaining), 1, 1) + " 秒", width / 2, 20);
  } else if (gameState === 'START') {
    drawOverlay("尋找隱藏的方框", "點擊螢幕開始遊戲\n滑動滑鼠觀察圓圈大小，圓圈越大代表離目標越近！");
  } else if (gameState === 'WIN') {
    drawOverlay("🎉 勝利！", "恭喜你找到了隱藏的位置！\n點擊螢幕重新開始");
  } else if (gameState === 'LOSE') {
    // 在失敗時顯示正確的格子
    let cols = ceil(width / gridSize);
    let rows = ceil(height / gridSize);

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        let x = i * gridSize;
        let y = j * gridSize;

        stroke(200);
        if (i === targetI && j === targetJ) {
          fill(100, 255, 100, 150); // 用半透明的綠色標示正確的格子
        } else {
          noFill();
        }
        rect(x, y, gridSize, gridSize);
      }
    }
    drawOverlay("❌ 失敗", "這不是目標位置...\n正確位置已標示\n點擊螢幕再試一次");
  }
}

function drawOverlay(title, subtitle) {
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(48);
  text(title, width / 2, height / 2 - 40);
  textSize(24);
  text(subtitle, width / 2, height / 2 + 40);
}

function mousePressed() {
  if (gameState === 'START') {
    gameState = 'PLAY';
    startTime = millis(); // 開始遊戲時重設時間
  } else if (gameState === 'PLAY') {
    // 計算點擊的是哪一個索引
    let clickedI = floor(mouseX / gridSize);
    let clickedJ = floor(mouseY / gridSize);

    if (clickedI === targetI && clickedJ === targetJ) {
      gameState = 'WIN';
    } else {
      gameState = 'LOSE';
    }
  } else if (gameState === 'WIN' || gameState === 'LOSE') {
    resetGame();
    gameState = 'START';
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
