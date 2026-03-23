function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

function playEffect(api, name, volume = 0.6) {
  api.sound?.play?.(name, volume);
}

function createGameShell(root, options) {
  root.innerHTML = `
    <section class="game-shell">
      <div class="game-shell__head">
        <div>
          <span class="game-shell__label">${options.label || "live game"}</span>
          <h3>${options.title}</h3>
        </div>
        <p class="game-shell__hint">${options.hint || ""}</p>
      </div>
      <div class="game-shell__body"></div>
      <p class="game-shell__status status-neutral" data-stage-status>${options.status || ""}</p>
    </section>
  `;

  return {
    body: root.querySelector(".game-shell__body"),
    status: root.querySelector("[data-stage-status]")
  };
}

export function mountGame(root, game, hooks) {
  const mountMap = {
    dodge: mountDodge,
    brick: mountBrick,
    snake: mountSnake,
    memory: mountMemory,
    merge: mountMerge,
    tic: mountTic,
    reflex: mountReflex,
    word: mountWord,
    simon: mountSimon,
    code: mountCode,
    mine: mountMine,
    typing: mountTyping
  };

  const mount = mountMap[game.engine];
  if (!mount) {
    root.innerHTML = '<p class="game-shell__status status-negative">Engine chưa được hỗ trợ.</p>';
    return { cleanup() {} };
  }

  return mount({ root, game, ...hooks });
}

export function renderThumbnail(canvas, game) {
  if (!(canvas instanceof HTMLCanvasElement)) {
    return;
  }

  const context = canvas.getContext("2d");
  const width = canvas.width || 600;
  const height = canvas.height || 338;
  canvas.width = width;
  canvas.height = height;

  const [primary, secondary, dark] = game.colors;
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, dark);
  background.addColorStop(1, "#08111d");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  const glow = context.createRadialGradient(width * 0.78, height * 0.24, 10, width * 0.78, height * 0.24, width * 0.48);
  glow.addColorStop(0, `${primary}88`);
  glow.addColorStop(1, "transparent");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  drawThumbnailScene(context, width, height, game, primary, secondary);

  context.fillStyle = "rgba(255,255,255,0.9)";
  context.font = '700 24px "Chakra Petch"';
  context.fillText(game.title, 22, height - 34);
  context.fillStyle = "rgba(255,255,255,0.58)";
  context.font = '500 12px "Sora"';
  context.fillText(`${game.genre} • ${game.difficulty}`, 22, height - 12);
}

function drawThumbnailScene(context, width, height, game, primary, secondary) {
  const sceneMap = {
    dodge() {
      for (let index = 0; index < 26; index += 1) {
        context.fillStyle = "rgba(255,255,255,0.85)";
        context.fillRect(randomBetween(0, width), randomBetween(0, height), 2, 2);
      }
      context.fillStyle = secondary;
      context.beginPath();
      context.moveTo(width * 0.24, height * 0.72);
      context.lineTo(width * 0.29, height * 0.86);
      context.lineTo(width * 0.19, height * 0.86);
      context.closePath();
      context.fill();
      for (let index = 0; index < 4; index += 1) {
        context.fillStyle = primary;
        context.beginPath();
        context.arc(width * (0.45 + index * 0.12), height * (0.24 + index * 0.12), 18 + index * 4, 0, Math.PI * 2);
        context.fill();
      }
    },
    brick() {
      for (let row = 0; row < 4; row += 1) {
        for (let col = 0; col < 7; col += 1) {
          context.fillStyle = row % 2 === 0 ? primary : secondary;
          context.fillRect(42 + col * 72, 34 + row * 28, 56, 16);
        }
      }
      context.fillStyle = "#f2f5fb";
      context.fillRect(width * 0.58, height * 0.82, 120, 12);
      context.fillStyle = secondary;
      context.beginPath();
      context.arc(width * 0.72, height * 0.58, 14, 0, Math.PI * 2);
      context.fill();
    },
    snake() {
      context.strokeStyle = "rgba(255,255,255,0.06)";
      for (let x = 0; x < width; x += 28) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = 0; y < height; y += 28) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }
      const body = [[7,5],[6,5],[5,5],[4,5]];
      body.forEach((segment, index) => {
        context.fillStyle = index === 0 ? primary : secondary;
        context.fillRect(segment[0] * 28, segment[1] * 28, 24, 24);
      });
      context.fillStyle = "#ff7a66";
      context.fillRect(12 * 28, 6 * 28, 20, 20);
    },
    memory() {
      for (let index = 0; index < 8; index += 1) {
        const x = 54 + (index % 4) * 92;
        const y = 40 + Math.floor(index / 4) * 92;
        context.fillStyle = index % 3 === 0 ? primary : secondary;
        context.fillRect(x, y, 72, 72);
        context.fillStyle = "rgba(7,17,29,0.76)";
        context.fillRect(x + 10, y + 10, 52, 52);
      }
    },
    merge() {
      for (let row = 0; row < 4; row += 1) {
        for (let col = 0; col < 4; col += 1) {
          const x = 74 + col * 74;
          const y = 34 + row * 58;
          context.fillStyle = "rgba(255,255,255,0.08)";
          context.fillRect(x, y, 56, 44);
        }
      }
      const blocks = [2, 4, 8, 16];
      blocks.forEach((value, index) => {
        const x = 74 + index * 74;
        const y = 34 + index * 58;
        context.fillStyle = index % 2 === 0 ? primary : secondary;
        context.fillRect(x, y, 56, 44);
        context.fillStyle = "#08111d";
        context.font = '700 20px "Chakra Petch"';
        context.fillText(String(value), x + 14, y + 29);
      });
    },
    tic() {
      context.strokeStyle = "rgba(255,255,255,0.2)";
      context.lineWidth = 6;
      context.strokeRect(width * 0.28, 40, width * 0.34, width * 0.34);
      context.beginPath();
      context.moveTo(width * 0.39, 40);
      context.lineTo(width * 0.39, width * 0.34 + 40);
      context.moveTo(width * 0.51, 40);
      context.lineTo(width * 0.51, width * 0.34 + 40);
      context.moveTo(width * 0.28, 104);
      context.lineTo(width * 0.62, 104);
      context.moveTo(width * 0.28, 168);
      context.lineTo(width * 0.62, 168);
      context.stroke();
      context.strokeStyle = primary;
      context.beginPath();
      context.moveTo(width * 0.31, 54);
      context.lineTo(width * 0.37, 98);
      context.moveTo(width * 0.37, 54);
      context.lineTo(width * 0.31, 98);
      context.stroke();
      context.strokeStyle = secondary;
      context.beginPath();
      context.arc(width * 0.46, 132, 24, 0, Math.PI * 2);
      context.stroke();
    },
    reflex() {
      context.fillStyle = "rgba(255,255,255,0.05)";
      context.fillRect(38, 28, width - 76, height - 90);
      context.fillStyle = primary;
      context.beginPath();
      context.arc(width * 0.42, height * 0.48, 34, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = secondary;
      context.beginPath();
      context.arc(width * 0.68, height * 0.38, 18, 0, Math.PI * 2);
      context.fill();
    },
    word() {
      context.fillStyle = "rgba(255,255,255,0.06)";
      context.fillRect(34, 36, width - 68, 94);
      context.fillStyle = primary;
      context.font = '700 40px "Chakra Petch"';
      context.fillText("ARCDEA", 56, 94);
      context.fillStyle = secondary;
      context.fillRect(34, 156, width - 68, 54);
    },
    simon() {
      const cells = [
        [width * 0.22, 34, primary],
        [width * 0.53, 34, secondary],
        [width * 0.22, 150, "#ffbf66"],
        [width * 0.53, 150, "#ff7a66"]
      ];
      cells.forEach(([x, y, fill]) => {
        context.fillStyle = fill;
        context.fillRect(x, y, 120, 94);
      });
    },
    code() {
      context.fillStyle = "rgba(255,255,255,0.06)";
      context.fillRect(28, 30, width - 56, 52);
      context.fillStyle = primary;
      context.font = '700 34px "Chakra Petch"';
      context.fillText("4217", 42, 66);
      for (let index = 0; index < 3; index += 1) {
        context.fillStyle = index % 2 === 0 ? primary : secondary;
        context.fillRect(42, 116 + index * 48, width - 84, 32);
      }
    },
    mine() {
      for (let row = 0; row < 4; row += 1) {
        for (let col = 0; col < 5; col += 1) {
          context.fillStyle = "rgba(255,255,255,0.08)";
          context.fillRect(42 + col * 56, 34 + row * 50, 42, 38);
        }
      }
      context.fillStyle = primary;
      context.fillText("2", 98, 94);
      context.fillStyle = secondary;
      context.fillText("1", 210, 144);
      context.fillStyle = "#ff7a66";
      context.fillText("X", 322, 194);
    },
    typing() {
      context.fillStyle = "rgba(255,255,255,0.06)";
      context.fillRect(30, 34, width - 60, 78);
      context.fillStyle = primary;
      context.font = '700 34px "Chakra Petch"';
      context.fillText("PORTAL", 52, 84);
      context.fillStyle = secondary;
      context.fillRect(30, 146, width - 60, 48);
      context.fillStyle = "rgba(255,255,255,0.18)";
      context.fillRect(30, 208, width * 0.55, 10);
    }
  };

  const scene = sceneMap[game.engine] || sceneMap.dodge;
  scene();
}
function mountDodge(api) {
  const shell = createGameShell(api.root, {
    label: "action lane",
    title: api.game.title,
    hint: api.game.summary,
    status: "Mũi tên trái/phải hoặc A/D để di chuyển."
  });

  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.width = 720;
  canvas.height = 420;
  shell.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const keys = new Set();
  const config = api.game.settings || {};
  let rafId = 0;
  let score = 0;
  let gameOver = false;
  let spawnTick = 0;

  const ship = { x: 360, y: 374, width: 52, height: 18, speed: 6.2 * (config.speed || 1) };
  const meteors = [];
  const stars = Array.from({ length: 42 }, () => ({ x: randomBetween(0, canvas.width), y: randomBetween(0, canvas.height), speed: randomBetween(0.5, 1.8) }));

  function reset() {
    ship.x = 360;
    meteors.length = 0;
    score = 0;
    spawnTick = 0;
    gameOver = false;
    api.setScore(0);
    shell.status.textContent = "Mũi tên trái/phải hoặc A/D để di chuyển.";
    shell.status.className = "game-shell__status status-neutral";
  }

  function drawShip() {
    context.save();
    context.translate(ship.x, ship.y);
    context.fillStyle = api.game.colors[1];
    context.beginPath();
    context.moveTo(0, -18);
    context.lineTo(24, 18);
    context.lineTo(-24, 18);
    context.closePath();
    context.fill();
    context.fillStyle = api.game.colors[0];
    context.fillRect(-8, 10, 16, 10);
    context.restore();
  }

  function createMeteor() {
    const radius = randomBetween(14, 28);
    meteors.push({
      x: randomBetween(radius, canvas.width - radius),
      y: -40,
      radius,
      speed: (randomBetween(2.8, 5.6) + score * 0.02) * (config.speed || 1)
    });
  }

  function collides(meteor) {
    const nearestX = Math.max(ship.x - ship.width / 2, Math.min(meteor.x, ship.x + ship.width / 2));
    const nearestY = Math.max(ship.y - ship.height / 2, Math.min(meteor.y, ship.y + ship.height / 2));
    const deltaX = meteor.x - nearestX;
    const deltaY = meteor.y - nearestY;
    return deltaX * deltaX + deltaY * deltaY < meteor.radius * meteor.radius;
  }

  function gameLoop() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, api.game.colors[2]);
    gradient.addColorStop(1, "#04101d");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = -4;
        star.x = randomBetween(0, canvas.width);
      }
      context.fillStyle = "rgba(255,255,255,0.8)";
      context.fillRect(star.x, star.y, 2, 2);
    });

    if (!gameOver) {
      if (keys.has("ArrowLeft") || keys.has("a") || keys.has("A")) {
        ship.x -= ship.speed;
      }
      if (keys.has("ArrowRight") || keys.has("d") || keys.has("D")) {
        ship.x += ship.speed;
      }
      ship.x = Math.max(28, Math.min(canvas.width - 28, ship.x));

      spawnTick += 1;
      const spawnFactor = config.spawn || 1;
      if (spawnTick >= Math.max(8, Math.floor((22 - Math.floor(score / 30)) / spawnFactor))) {
        createMeteor();
        spawnTick = 0;
      }

      for (let index = meteors.length - 1; index >= 0; index -= 1) {
        const meteor = meteors[index];
        meteor.y += meteor.speed;
        context.fillStyle = api.game.colors[0];
        context.beginPath();
        context.arc(meteor.x, meteor.y, meteor.radius, 0, Math.PI * 2);
        context.fill();

        if (!gameOver && collides(meteor)) {
          gameOver = true;
          playEffect(api, "error", 0.78);
          shell.status.textContent = "Va chạm rồi. Nhấn Space để chơi lại.";
          shell.status.className = "game-shell__status status-negative";
        }

        if (meteor.y - meteor.radius > canvas.height + 12) {
          meteors.splice(index, 1);
        }
      }

      score += 1;
      api.setScore(Math.floor(score / 5));
    }

    drawShip();
    if (gameOver) {
      context.fillStyle = "rgba(0,0,0,0.55)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#f2f5fb";
      context.font = '700 34px "Chakra Petch"';
      context.textAlign = "center";
      context.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 12);
      context.font = '500 18px "Sora"';
      context.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 24);
    }

    rafId = window.requestAnimationFrame(gameLoop);
  }

  function onKeyDown(event) {
    if (event.code === "Space" && gameOver) {
      event.preventDefault();
      playEffect(api, "launch", 0.64);
      reset();
      return;
    }
    keys.add(event.key);
  }

  function onKeyUp(event) {
    keys.delete(event.key);
  }

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  reset();
  gameLoop();
  return { cleanup() { window.cancelAnimationFrame(rafId); window.removeEventListener("keydown", onKeyDown); window.removeEventListener("keyup", onKeyUp); } };
}

function mountBrick(api) {
  const shell = createGameShell(api.root, { label: "arcade smash", title: api.game.title, hint: api.game.summary, status: "Điều khiển paddle bằng chuột hoặc mũi tên trái/phải." });
  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.width = 720;
  canvas.height = 420;
  shell.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const keys = new Set();
  const config = api.game.settings || {};
  const rows = config.rows || 5;
  const cols = config.cols || 8;
  const bricks = [];
  const paddle = { x: 310, y: 388, width: 110, height: 14, speed: 7 };
  const ball = { x: 360, y: 280, radius: 9, dx: 4.2, dy: -4.2 };
  let lives = config.lives || 3;
  let score = 0;
  let rafId = 0;
  let finished = false;

  function resetBricks() {
    bricks.length = 0;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        bricks.push({ x: 36 + col * 72, y: 52 + row * 28, width: 56, height: 16, alive: true });
      }
    }
  }

  function resetBall() {
    ball.x = 360;
    ball.y = 280;
    ball.dx = Math.random() > 0.5 ? 4.2 : -4.2;
    ball.dy = -4.2;
  }

  function fullReset() {
    lives = config.lives || 3;
    score = 0;
    finished = false;
    paddle.x = 310;
    resetBricks();
    resetBall();
    api.setScore(0);
  }

  function onMove(event) {
    const rect = canvas.getBoundingClientRect();
    const position = ((event.clientX - rect.left) / rect.width) * canvas.width;
    paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, position - paddle.width / 2));
  }

  function onKeyDown(event) {
    if (event.code === "Space" && finished) {
      fullReset();
    }
    keys.add(event.key);
  }

  function onKeyUp(event) { keys.delete(event.key); }

  function drawRoundedRect(x, y, width, height, radius, fillStyle) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.lineTo(x + width - radius, y);
    context.quadraticCurveTo(x + width, y, x + width, y + radius);
    context.lineTo(x + width, y + height - radius);
    context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    context.lineTo(x + radius, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - radius);
    context.lineTo(x, y + radius);
    context.quadraticCurveTo(x, y, x + radius, y);
    context.closePath();
    context.fillStyle = fillStyle;
    context.fill();
  }

  function loop() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = api.game.colors[2];
    context.fillRect(0, 0, canvas.width, canvas.height);
    if (keys.has("ArrowLeft")) { paddle.x -= paddle.speed; }
    if (keys.has("ArrowRight")) { paddle.x += paddle.speed; }
    paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));

    if (!finished) {
      ball.x += ball.dx;
      ball.y += ball.dy;
      if (ball.x <= ball.radius || ball.x >= canvas.width - ball.radius) { ball.dx *= -1; }
      if (ball.y <= ball.radius) { ball.dy *= -1; }
      if (ball.y + ball.radius >= paddle.y && ball.x >= paddle.x && ball.x <= paddle.x + paddle.width && ball.dy > 0) {
        const hitPoint = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
        ball.dx = hitPoint * 5.6;
        ball.dy = -Math.abs(ball.dy);
        playEffect(api, "tap", 0.35);
      }
      for (const brick of bricks) {
        if (brick.alive && ball.x >= brick.x && ball.x <= brick.x + brick.width && ball.y - ball.radius <= brick.y + brick.height && ball.y + ball.radius >= brick.y) {
          brick.alive = false;
          ball.dy *= -1;
          score += 10;
          api.setScore(score);
          playEffect(api, "score", 0.48);
          break;
        }
      }
      if (ball.y - ball.radius > canvas.height) {
        lives -= 1;
        if (lives <= 0) {
          finished = true;
          playEffect(api, "error", 0.78);
        } else {
          playEffect(api, "error", 0.5);
          resetBall();
        }
      }
      if (bricks.filter((brick) => brick.alive).length === 0) {
        finished = true;
        playEffect(api, "success", 0.8);
      }
    }

    bricks.forEach((brick, index) => {
      if (!brick.alive) { return; }
      drawRoundedRect(brick.x, brick.y, brick.width, brick.height, 8, index % 2 === 0 ? api.game.colors[0] : api.game.colors[1]);
    });
    drawRoundedRect(paddle.x, paddle.y, paddle.width, paddle.height, 8, "#f2f5fb");
    context.beginPath();
    context.fillStyle = api.game.colors[0];
    context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#9fb0ca";
    context.font = '500 16px "Sora"';
    context.textAlign = "left";
    context.fillText(`Mạng: ${lives}`, 18, 28);

    if (finished) {
      context.fillStyle = "rgba(0,0,0,0.46)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#f2f5fb";
      context.font = '700 30px "Chakra Petch"';
      context.textAlign = "center";
      context.fillText(api.game.title, canvas.width / 2, canvas.height / 2 - 14);
      context.font = '500 18px "Sora"';
      context.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 20);
    }
    rafId = window.requestAnimationFrame(loop);
  }

  canvas.addEventListener("mousemove", onMove);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  fullReset();
  loop();
  return { cleanup() { window.cancelAnimationFrame(rafId); canvas.removeEventListener("mousemove", onMove); window.removeEventListener("keydown", onKeyDown); window.removeEventListener("keyup", onKeyUp); } };
}

function mountSnake(api) {
  const shell = createGameShell(api.root, { label: "classic mode", title: api.game.title, hint: api.game.summary, status: "Dùng mũi tên hoặc W/A/S/D để di chuyển." });
  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.width = 720;
  canvas.height = 420;
  shell.body.appendChild(canvas);

  const context = canvas.getContext("2d");
  const size = 30;
  const cols = 24;
  const rows = 14;
  const config = api.game.settings || {};
  let direction = "right";
  let pendingDirection = "right";
  let snake = [];
  let food = { x: 0, y: 0 };
  let timerId = 0;
  let score = 0;
  let gameOver = false;

  function placeFood() {
    let placed = false;
    while (!placed) {
      const next = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
      placed = !snake.some((segment) => segment.x === next.x && segment.y === next.y);
      if (placed) { food = next; }
    }
  }

  function draw() {
    context.fillStyle = api.game.colors[2];
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "rgba(255,255,255,0.05)";
    for (let x = 0; x <= cols; x += 1) { context.beginPath(); context.moveTo(x * size, 0); context.lineTo(x * size, canvas.height); context.stroke(); }
    for (let y = 0; y <= rows; y += 1) { context.beginPath(); context.moveTo(0, y * size); context.lineTo(canvas.width, y * size); context.stroke(); }
    snake.forEach((segment, index) => {
      context.fillStyle = index === 0 ? api.game.colors[0] : api.game.colors[1];
      context.fillRect(segment.x * size + 3, segment.y * size + 3, size - 6, size - 6);
    });
    context.fillStyle = "#ff7a66";
    context.fillRect(food.x * size + 4, food.y * size + 4, size - 8, size - 8);
    if (gameOver) {
      context.fillStyle = "rgba(0,0,0,0.55)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#f2f5fb";
      context.font = '700 30px "Chakra Petch"';
      context.textAlign = "center";
      context.fillText(api.game.title, canvas.width / 2, canvas.height / 2 - 12);
      context.font = '500 18px "Sora"';
      context.fillText("Nhấn Space để chơi lại", canvas.width / 2, canvas.height / 2 + 22);
    }
  }

  function reset() {
    direction = "right";
    pendingDirection = "right";
    snake = [{ x: 5, y: 6 }, { x: 4, y: 6 }, { x: 3, y: 6 }];
    score = 0;
    gameOver = false;
    api.setScore(0);
    placeFood();
    draw();
  }

  function nextTick() {
    if (gameOver) { draw(); return; }
    direction = pendingDirection;
    const head = { ...snake[0] };
    if (direction === "right") { head.x += 1; } else if (direction === "left") { head.x -= 1; } else if (direction === "up") { head.y -= 1; } else { head.y += 1; }
    const hitWall = head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows;
    const hitSelf = snake.some((segment) => segment.x === head.x && segment.y === head.y);
    if (hitWall || hitSelf) { gameOver = true; playEffect(api, "error", 0.75); draw(); return; }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) { score += 10; api.setScore(score); playEffect(api, "score", 0.5); placeFood(); } else { snake.pop(); }
    draw();
  }

  function onKeyDown(event) {
    const nextByKey = { ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down", ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right" };
    if (event.code === "Space" && gameOver) { reset(); return; }
    const nextDirection = nextByKey[event.key];
    if (!nextDirection) { return; }
    const opposites = { up: "down", down: "up", left: "right", right: "left" };
    if (opposites[direction] !== nextDirection) { pendingDirection = nextDirection; }
  }

  window.addEventListener("keydown", onKeyDown);
  reset();
  timerId = window.setInterval(nextTick, config.interval || 110);
  return { cleanup() { window.clearInterval(timerId); window.removeEventListener("keydown", onKeyDown); } };
}

function mountMemory(api) {
  const shell = createGameShell(api.root, { label: "puzzle deck", title: api.game.title, hint: api.game.summary, status: "Lật hai thẻ mỗi lượt và ghi nhớ vị trí." });
  const baseSymbols = (api.game.settings && api.game.settings.symbolSet) || ["JS", "AI", "GO", "XP", "BOT", "LAB", "PVP", "RUN"];
  const symbols = shuffle([...baseSymbols, ...baseSymbols]);
  let opened = [];
  let locked = false;
  let matched = 0;

  const board = document.createElement("div");
  board.className = "memory-board";
  board.innerHTML = symbols.map((symbol, index) => `
    <button type="button" class="memory-card" data-index="${index}" data-symbol="${symbol}">
      <span>${symbol}</span>
    </button>
  `).join("");
  shell.body.appendChild(board);
  api.setScore(0);

  function closeOpened() { opened.forEach((button) => button.classList.remove("is-open")); opened = []; }
  function onCardClick(event) {
    const button = event.target.closest("[data-index]");
    if (!button || locked || opened.includes(button) || button.classList.contains("is-match")) { return; }
    button.classList.add("is-open");
    playEffect(api, "flip", 0.42);
    opened.push(button);
    if (opened.length < 2) { return; }
    locked = true;
    const [first, second] = opened;
    const isMatch = first.dataset.symbol === second.dataset.symbol;
    if (isMatch) {
      first.classList.add("is-match");
      second.classList.add("is-match");
      matched += 1;
      api.setScore(matched * 100);
      playEffect(api, matched === baseSymbols.length ? "hype" : "success", matched === baseSymbols.length ? 0.82 : 0.55);
      opened = [];
      locked = false;
      if (matched === baseSymbols.length) {
        shell.status.textContent = "Clear bản đồ trí nhớ. Bấm khởi động lại để chơi tiếp.";
        shell.status.className = "game-shell__status status-positive";
      }
      return;
    }
    playEffect(api, "error", 0.56);
    shell.status.textContent = "Sai cặp rồi. Thử nhớ lại vị trí và tiếp tục.";
    shell.status.className = "game-shell__status status-negative";
    window.setTimeout(() => {
      closeOpened();
      locked = false;
      shell.status.textContent = "Lật hai thẻ mỗi lượt và ghi nhớ vị trí.";
      shell.status.className = "game-shell__status status-neutral";
    }, 700);
  }

  board.addEventListener("click", onCardClick);
  return { cleanup() { board.removeEventListener("click", onCardClick); } };
}
function mountMerge(api) {
  const shell = createGameShell(api.root, { label: "puzzle merge", title: api.game.title, hint: api.game.summary, status: "Kết hợp các ô cùng giá trị để tạo số lớn hơn." });
  let score = 0;
  let board = createEmptyBoard();

  const wrapper = document.createElement("div");
  wrapper.className = "merge-shell";
  wrapper.innerHTML = `
    <div class="merge-header">
      <div class="merge-scorecard"><span>Current merge score</span><strong data-merge-score>0</strong></div>
      <div class="merge-scorecard"><span>Mục tiêu</span><strong>${(api.game.settings && api.game.settings.target) || 2048}</strong></div>
    </div>
    <div class="merge-grid" data-merge-grid></div>
    <div class="merge-controls">
      <button type="button" class="control-button" data-move="up">Up</button>
      <button type="button" class="control-button" data-move="left">Left</button>
      <button type="button" class="control-button" data-move="right">Right</button>
      <button type="button" class="control-button control-button--wide" data-move="down">Down</button>
    </div>
  `;

  shell.body.appendChild(wrapper);
  const scoreLabel = wrapper.querySelector("[data-merge-score]");
  const grid = wrapper.querySelector("[data-merge-grid]");

  function createEmptyBoard() { return Array.from({ length: 4 }, () => Array(4).fill(0)); }
  function spawnTile() {
    const empty = [];
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        if (board[row][col] === 0) { empty.push({ row, col }); }
      }
    }
    if (empty.length === 0) { return; }
    const target = empty[Math.floor(Math.random() * empty.length)];
    board[target.row][target.col] = Math.random() > 0.85 ? 4 : 2;
  }
  function getTileColor(value) {
    const palette = { 0: "rgba(255,255,255,0.05)", 2: "#d7f8ef", 4: "#c3efff", 8: "#ffd6a0", 16: "#ffbe85", 32: "#ffa889", 64: "#ff8e78", 128: "#bfeaff", 256: "#8fdcff", 512: "#5ed0ff", 1024: "#7cf2d8", 2048: "#4ef2c2", 4096: "#ff7a66" };
    return palette[value] || "#f2f5fb";
  }
  function renderBoard() {
    grid.innerHTML = board.flat().map((value) => `<div class="merge-cell ${value === 0 ? "is-empty" : ""}" style="background:${getTileColor(value)}">${value === 0 ? "" : value}</div>`).join("");
    scoreLabel.textContent = String(score);
    api.setScore(score);
  }
  function compress(line) { const filtered = line.filter((value) => value !== 0); while (filtered.length < 4) { filtered.push(0); } return filtered; }
  function merge(line) {
    const compressed = compress(line);
    for (let index = 0; index < 3; index += 1) {
      if (compressed[index] !== 0 && compressed[index] === compressed[index + 1]) {
        compressed[index] *= 2;
        score += compressed[index];
        compressed[index + 1] = 0;
      }
    }
    return compress(compressed);
  }
  function rotateRight(source) { return source[0].map((_, columnIndex) => source.map((row) => row[columnIndex]).reverse()); }
  function boardsEqual(first, second) { return JSON.stringify(first) === JSON.stringify(second); }
  function canMove() {
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const value = board[row][col];
        if (value === 0) { return true; }
        if (row < 3 && board[row + 1][col] === value) { return true; }
        if (col < 3 && board[row][col + 1] === value) { return true; }
      }
    }
    return false;
  }
  function move(direction) {
    const previous = board.map((row) => [...row]);
    const previousScore = score;
    if (direction === "left") { board = board.map((row) => merge(row)); }
    else if (direction === "right") { board = board.map((row) => merge([...row].reverse()).reverse()); }
    else if (direction === "up") { board = rotateRight(board); board = board.map((row) => merge(row)); board = rotateRight(rotateRight(rotateRight(board))); }
    else if (direction === "down") { board = rotateRight(board); board = board.map((row) => merge([...row].reverse()).reverse()); board = rotateRight(rotateRight(rotateRight(board))); }
    if (!boardsEqual(previous, board)) {
      spawnTile();
      renderBoard();
      playEffect(api, score > previousScore ? "score" : "tap", score > previousScore ? 0.55 : 0.28);
    }
    if (!canMove()) { shell.status.textContent = "Bạn đã hết nước đi. Hãy chơi lại để thử chiến thuật mới."; shell.status.className = "game-shell__status status-negative"; playEffect(api, "error", 0.72); }
  }
  function onKeyDown(event) {
    const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    const direction = map[event.key];
    if (direction) { event.preventDefault(); move(direction); }
  }
  function onButtonClick(event) { const button = event.target.closest("[data-move]"); if (button) { move(button.dataset.move); } }

  spawnTile(); spawnTile(); renderBoard();
  wrapper.addEventListener("click", onButtonClick);
  window.addEventListener("keydown", onKeyDown);
  return { cleanup() { wrapper.removeEventListener("click", onButtonClick); window.removeEventListener("keydown", onKeyDown); } };
}

function mountTic(api) {
  const shell = createGameShell(api.root, { label: "strategy board", title: api.game.title, hint: api.game.summary, status: "Bạn đánh trước. Chọn ô trống để đi nước." });
  let board = Array(9).fill("");
  let score = 0;
  let locked = false;
  let aiTimer = 0;
  const wrapper = document.createElement("div");
  wrapper.className = "tic-panel";
  wrapper.innerHTML = `
    <div class="tic-toolbar">
      <span class="tic-status" data-tic-status>Bạn đánh trước. Chọn ô trống để đi nước.</span>
      <button type="button" class="inline-button" data-reset-round>Round mới</button>
    </div>
    <div class="tic-grid" data-tic-grid></div>
  `;
  shell.body.appendChild(wrapper);
  const statusLabel = wrapper.querySelector("[data-tic-status]");
  const grid = wrapper.querySelector("[data-tic-grid]");
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function winningLine(mark) { return lines.find((line) => line.every((index) => board[index] === mark)); }
  function emptyCells() { return board.map((value, index) => ({ value, index })).filter((item) => item.value === ""); }
  function chooseAiMove() {
    const empties = emptyCells().map((item) => item.index);
    for (const index of empties) { board[index] = "O"; if (winningLine("O")) { board[index] = ""; return index; } board[index] = ""; }
    for (const index of empties) { board[index] = "X"; if (winningLine("X")) { board[index] = ""; return index; } board[index] = ""; }
    if (board[4] === "") { return 4; }
    return empties[Math.floor(Math.random() * empties.length)];
  }
  function render() { grid.innerHTML = board.map((mark, index) => `<button type="button" class="tic-cell" data-cell="${index}">${mark}</button>`).join(""); }
  function finishRound(message, tone) { locked = true; statusLabel.textContent = message; shell.status.textContent = message; shell.status.className = `game-shell__status status-${tone}`; }
  function resetRound() { window.clearTimeout(aiTimer); board = Array(9).fill(""); locked = false; statusLabel.textContent = "Bạn đánh trước. Chọn ô trống để đi nước."; shell.status.textContent = "Bạn đánh trước. Chọn ô trống để đi nước."; shell.status.className = "game-shell__status status-neutral"; render(); }
  function aiTurn() {
    const move = chooseAiMove();
    if (typeof move !== "number") { finishRound("Hòa rồi. Thử round mới.", "neutral"); return; }
    board[move] = "O"; render();
    if (winningLine("O")) { playEffect(api, "error", 0.7); finishRound("Máy đã thắng vòng này.", "negative"); return; }
    if (emptyCells().length === 0) { playEffect(api, "flip", 0.4); finishRound("Hòa rồi. Thử round mới.", "neutral"); return; }
    locked = false; statusLabel.textContent = "Lượt của bạn."; shell.status.textContent = "Lượt của bạn."; shell.status.className = "game-shell__status status-neutral";
  }
  function onClick(event) {
    const resetButton = event.target.closest("[data-reset-round]"); if (resetButton) { resetRound(); return; }
    const cell = event.target.closest("[data-cell]"); if (!cell || locked) { return; }
    const index = Number(cell.dataset.cell); if (board[index] !== "") { return; }
    board[index] = "X"; render();
    playEffect(api, "tap", 0.34);
    if (winningLine("X")) { score += 100; api.setScore(score); playEffect(api, "success", 0.78); finishRound("Bạn đã thắng vòng này.", "positive"); return; }
    if (emptyCells().length === 0) { playEffect(api, "flip", 0.4); finishRound("Hòa rồi. Thử round mới.", "neutral"); return; }
    locked = true; statusLabel.textContent = "Máy đang nghĩ nước..."; aiTimer = window.setTimeout(aiTurn, 320);
  }
  api.setScore(0); render(); wrapper.addEventListener("click", onClick);
  return { cleanup() { window.clearTimeout(aiTimer); wrapper.removeEventListener("click", onClick); } };
}

function mountReflex(api) {
  const shell = createGameShell(api.root, { label: "reflex test", title: api.game.title, hint: api.game.summary, status: "Click vào mục tiêu ngay khi nó xuất hiện." });
  const config = api.game.settings || {};
  let score = 0;
  let timeLeft = config.time || 25;
  let countdownId = 0;
  let gameEnded = false;
  const targetSize = config.targetSize || 72;

  const wrapper = document.createElement("div");
  wrapper.className = "reflex-panel";
  wrapper.innerHTML = `
    <div class="reflex-toolbar">
      <span class="tic-status" data-reflex-time>Time: ${timeLeft}s</span>
      <button type="button" class="inline-button" data-reflex-reset>Bắt đầu lại</button>
    </div>
    <div class="reflex-arena" data-reflex-arena>
      <button type="button" class="reflex-target" data-target>+1</button>
    </div>
  `;
  shell.body.appendChild(wrapper);
  const arena = wrapper.querySelector("[data-reflex-arena]");
  const target = wrapper.querySelector("[data-target]");
  const timeLabel = wrapper.querySelector("[data-reflex-time]");
  target.style.width = `${targetSize}px`;
  target.style.height = `${targetSize}px`;

  function positionTarget() {
    const maxX = Math.max(0, arena.clientWidth - targetSize);
    const maxY = Math.max(0, arena.clientHeight - targetSize);
    target.style.left = `${Math.floor(Math.random() * (maxX + 1))}px`;
    target.style.top = `${Math.floor(Math.random() * (maxY + 1))}px`;
  }
  function reset() { score = 0; timeLeft = config.time || 25; gameEnded = false; api.setScore(0); timeLabel.textContent = `Time: ${timeLeft}s`; shell.status.textContent = "Click vào mục tiêu ngay khi nó xuất hiện."; shell.status.className = "game-shell__status status-neutral"; target.disabled = false; playEffect(api, "launch", 0.55); positionTarget(); }
  function finish() { gameEnded = true; target.disabled = true; playEffect(api, "success", 0.68); shell.status.textContent = "Hết giờ. Bấm Bắt đầu lại để thử thêm một lần."; shell.status.className = "game-shell__status status-positive"; }
  function onClick(event) {
    const resetButton = event.target.closest("[data-reflex-reset]"); if (resetButton) { reset(); return; }
    if (!event.target.closest("[data-target]") || gameEnded) { return; }
    score += 1; api.setScore(score); playEffect(api, "score", 0.5); positionTarget();
  }
  reset();
  countdownId = window.setInterval(() => { if (gameEnded) { return; } timeLeft -= 1; timeLabel.textContent = `Time: ${timeLeft}s`; if (timeLeft <= 0) { finish(); } }, 1000);
  wrapper.addEventListener("click", onClick);
  window.setTimeout(positionTarget, 0);
  return { cleanup() { window.clearInterval(countdownId); wrapper.removeEventListener("click", onClick); } };
}

function mountWord(api) {
  const shell = createGameShell(api.root, { label: "word rush", title: api.game.title, hint: api.game.summary, status: "Sắp xếp lại chữ cái và nhập đáp án." });
  const bankMap = {
    default: [
      { word: "rocket", hint: "Được dùng để bay vào không gian." },
      { word: "puzzle", hint: "Thể loại game cần suy nghĩ." },
      { word: "arcade", hint: "Phong cách game nhanh, gọn, vui." },
      { word: "canvas", hint: "Thẻ HTML hay dùng để vẽ game." },
      { word: "winner", hint: "Người chiến thắng." },
      { word: "combo", hint: "Chuỗi điểm liên tiếp." }
    ],
    hard: [
      { word: "tactic", hint: "Kế hoạch để đánh bại đối thủ." },
      { word: "portal", hint: "Kiểu website gom nhiều game." },
      { word: "memory", hint: "Khả năng ghi nhớ." },
      { word: "cipher", hint: "Mã hóa hoặc mật mã." },
      { word: "target", hint: "Mục tiêu trong challenge." },
      { word: "victory", hint: "Kết quả khi thắng." }
    ],
    mixed: [
      { word: "reflex", hint: "Tốc độ phản xạ." },
      { word: "typing", hint: "Kỹ năng gõ phím." },
      { word: "engine", hint: "Bộ khung vận hành game." },
      { word: "detail", hint: "Trang mô tả riêng từng game." },
      { word: "leader", hint: "Người đứng đầu bảng." },
      { word: "launch", hint: "Bắt đầu hoặc phóng lên." }
    ]
  };
  const rounds = shuffle(bankMap[(api.game.settings && api.game.settings.wordBank) || "default"]).slice(0, 6);
  let index = 0; let score = 0; let timeLeft = 45; let timerId = 0;
  const wrapper = document.createElement("div");
  wrapper.className = "word-panel";
  wrapper.innerHTML = `
    <div class="word-toolbar"><span class="tic-status" data-word-time>Time: 45s</span><span class="tic-status" data-word-round>Round 1/6</span></div>
    <div class="word-display"><span class="word-hint" data-word-hint></span><strong data-word-scramble></strong></div>
    <form class="word-form" data-word-form><input type="text" autocomplete="off" placeholder="Nhập từ đúng..." data-word-input><button type="submit" class="primary-button">Xác nhận</button><button type="button" class="secondary-button" data-skip-word>Bỏ qua</button></form>
    <div class="word-pills" data-word-history></div>
  `;
  shell.body.appendChild(wrapper);
  const timeLabel = wrapper.querySelector("[data-word-time]");
  const roundLabel = wrapper.querySelector("[data-word-round]");
  const hintLabel = wrapper.querySelector("[data-word-hint]");
  const scrambleLabel = wrapper.querySelector("[data-word-scramble]");
  const form = wrapper.querySelector("[data-word-form]");
  const input = wrapper.querySelector("[data-word-input]");
  const history = wrapper.querySelector("[data-word-history]");
  const submitButton = form.querySelector('[type="submit"]');
  const skipButton = wrapper.querySelector("[data-skip-word]");

  function scrambleWord(word) {
    const letters = word.toUpperCase().split("");
    let shuffled = letters.sort(() => Math.random() - 0.5).join("");
    if (shuffled === word.toUpperCase()) { shuffled = letters.sort(() => Math.random() - 0.5).join(""); }
    return shuffled;
  }
  function renderRound() {
    if (index >= rounds.length) { window.clearInterval(timerId); playEffect(api, "hype", 0.82); shell.status.textContent = "Bạn đã hoàn thành hết các từ. Hãy chơi lại để cải thiện điểm."; shell.status.className = "game-shell__status status-positive"; input.disabled = true; submitButton.disabled = true; skipButton.disabled = true; return; }
    const round = rounds[index]; roundLabel.textContent = `Round ${index + 1}/${rounds.length}`; hintLabel.textContent = `Gợi ý: ${round.hint}`; scrambleLabel.textContent = scrambleWord(round.word); input.value = ""; input.focus();
  }
  function markHistory(text, good) { const pill = document.createElement("span"); pill.className = `word-pill ${good ? "word-pill--good" : ""}`; pill.textContent = text; history.appendChild(pill); }
  function finish() { input.disabled = true; submitButton.disabled = true; skipButton.disabled = true; shell.status.textContent = "Hết giờ. Chơi lại để thử thêm một vòng khác."; shell.status.className = "game-shell__status status-negative"; }
  function advance(correct) {
    const round = rounds[index];
    if (correct) { score += 150; api.setScore(score); markHistory(`+150 ${round.word.toUpperCase()}`, true); } else { markHistory(`Skip ${round.word.toUpperCase()}`, false); }
    index += 1; renderRound();
  }
  function onSubmit(event) {
    event.preventDefault(); if (index >= rounds.length) { return; }
    const round = rounds[index]; const guess = input.value.trim().toLowerCase(); if (!guess) { return; }
    if (guess === round.word) { playEffect(api, "success", 0.62); shell.status.textContent = "Chính xác. Sang từ tiếp theo."; shell.status.className = "game-shell__status status-positive"; advance(true); }
    else { playEffect(api, "error", 0.56); shell.status.textContent = "Chưa đúng. Thử lại hoặc bỏ qua."; shell.status.className = "game-shell__status status-negative"; input.select(); }
  }
  function onClick(event) { const skip = event.target.closest("[data-skip-word]"); if (skip && index < rounds.length) { playEffect(api, "flip", 0.38); shell.status.textContent = "Đã bỏ qua. Chuyển sang từ tiếp theo."; shell.status.className = "game-shell__status status-neutral"; advance(false); } }
  api.setScore(0); renderRound(); form.addEventListener("submit", onSubmit); wrapper.addEventListener("click", onClick);
  timerId = window.setInterval(() => { timeLeft -= 1; timeLabel.textContent = `Time: ${timeLeft}s`; if (timeLeft <= 0) { window.clearInterval(timerId); finish(); } }, 1000);
  return { cleanup() { window.clearInterval(timerId); form.removeEventListener("submit", onSubmit); wrapper.removeEventListener("click", onClick); } };
}
function mountSimon(api) {
  const shell = createGameShell(api.root, { label: "sequence memory", title: api.game.title, hint: api.game.summary, status: "Bấm Bắt đầu để xem chuỗi đầu tiên." });
  let sequence = []; let playerStep = 0; let locked = true; let score = 0; let timeouts = [];
  const wrapper = document.createElement("div");
  wrapper.className = "simon-panel";
  wrapper.innerHTML = `
    <div class="typing-toolbar"><span class="tic-status" data-simon-level>Level 0</span><button type="button" class="inline-button" data-simon-start>Bắt đầu</button></div>
    <div class="simon-board"><div class="simon-grid"><button type="button" class="simon-pad" data-pad="0"></button><button type="button" class="simon-pad" data-pad="1"></button><button type="button" class="simon-pad" data-pad="2"></button><button type="button" class="simon-pad" data-pad="3"></button></div></div>
  `;
  shell.body.appendChild(wrapper);
  const levelLabel = wrapper.querySelector("[data-simon-level]");
  const pads = [...wrapper.querySelectorAll("[data-pad]")];
  function clearTimers() { timeouts.forEach((timeout) => window.clearTimeout(timeout)); timeouts = []; }
  function lightPad(index) { const pad = pads[index]; pad.classList.add("is-lit"); playEffect(api, "tap", 0.22); const timeout = window.setTimeout(() => pad.classList.remove("is-lit"), 280); timeouts.push(timeout); }
  function playSequence() {
    locked = true; shell.status.textContent = "Nhìn kỹ chuỗi màu đang chạy."; shell.status.className = "game-shell__status status-neutral";
    sequence.forEach((item, index) => { const timeout = window.setTimeout(() => lightPad(item), 520 * index + 250); timeouts.push(timeout); });
    const unlockTimer = window.setTimeout(() => { locked = false; shell.status.textContent = "Đến lượt bạn lặp lại chuỗi."; shell.status.className = "game-shell__status status-positive"; }, sequence.length * 520 + 320);
    timeouts.push(unlockTimer);
  }
  function nextRound() { playerStep = 0; sequence.push(Math.floor(Math.random() * 4)); levelLabel.textContent = `Level ${sequence.length - 1}`; score = Math.max(0, (sequence.length - 1) * 100); api.setScore(score); playSequence(); }
  function startNewGame() { clearTimers(); sequence = []; playerStep = 0; score = 0; api.setScore(0); playEffect(api, "launch", 0.55); nextRound(); }
  function onClick(event) {
    const start = event.target.closest("[data-simon-start]"); if (start) { startNewGame(); return; }
    const pad = event.target.closest("[data-pad]"); if (!pad || locked || sequence.length === 0) { return; }
    const value = Number(pad.dataset.pad); lightPad(value);
    if (value !== sequence[playerStep]) { locked = true; playEffect(api, "error", 0.72); shell.status.textContent = "Sai nhịp rồi. Bấm Bắt đầu để chơi lại."; shell.status.className = "game-shell__status status-negative"; return; }
    playerStep += 1;
    if (playerStep === sequence.length) { playEffect(api, "success", 0.62); shell.status.textContent = "Chuỗi chính xác. Chuẩn bị vòng tiếp theo."; shell.status.className = "game-shell__status status-positive"; const timeout = window.setTimeout(nextRound, 700); timeouts.push(timeout); }
  }
  wrapper.addEventListener("click", onClick);
  return { cleanup() { clearTimers(); wrapper.removeEventListener("click", onClick); } };
}

function mountCode(api) {
  const shell = createGameShell(api.root, { label: "logic cipher", title: api.game.title, hint: api.game.summary, status: "Nhập 4 chữ số khác nhau rồi bấm đoán." });
  const config = api.game.settings || {};
  let attempts = config.attempts || 8;
  let finished = false;
  const answer = ["0","1","2","3","4","5","6","7","8","9"].sort(() => Math.random() - 0.5).slice(0, 4).join("");
  const wrapper = document.createElement("div");
  wrapper.className = "code-panel";
  wrapper.innerHTML = `
    <div class="code-toolbar"><span class="tic-status" data-code-attempts>Attempts: ${attempts}</span><button type="button" class="inline-button" data-code-reset>Chơi lại</button></div>
    <form class="code-form" data-code-form><input type="text" maxlength="4" placeholder="Ví dụ 1234" data-code-input><button type="submit" class="code-submit">Đoán mã</button></form>
    <div class="code-history"><div class="code-log" data-code-log></div></div>
  `;
  shell.body.appendChild(wrapper);
  const attemptsLabel = wrapper.querySelector("[data-code-attempts]");
  const form = wrapper.querySelector("[data-code-form]");
  const input = wrapper.querySelector("[data-code-input]");
  const log = wrapper.querySelector("[data-code-log]");
  function appendLog(guess, exact, partial) {
    const row = document.createElement("div");
    row.className = "code-row";
    row.innerHTML = `<strong>${guess}</strong><span>Đúng vị trí: ${exact} • Đúng số sai vị trí: ${partial}</span><span>${attempts} lượt</span>`;
    log.prepend(row);
  }
  function finish(message, tone, score) { finished = true; api.setScore(score); input.disabled = true; form.querySelector('[type="submit"]').disabled = true; shell.status.textContent = message; shell.status.className = `game-shell__status status-${tone}`; }
  function onSubmit(event) {
    event.preventDefault(); if (finished) { return; }
    const guess = input.value.trim(); const uniqueDigits = new Set(guess.split(""));
    if (!/^\d{4}$/.test(guess) || uniqueDigits.size !== 4) { playEffect(api, "error", 0.58); shell.status.textContent = "Mã hợp lệ phải có đúng 4 chữ số và không trùng nhau."; shell.status.className = "game-shell__status status-negative"; input.select(); return; }
    playEffect(api, "tap", 0.34);
    let exact = 0; let partial = 0;
    for (let index = 0; index < guess.length; index += 1) {
      if (guess[index] === answer[index]) { exact += 1; }
      else if (answer.includes(guess[index])) { partial += 1; }
    }
    attempts -= 1; attemptsLabel.textContent = `Attempts: ${attempts}`; appendLog(guess, exact, partial);
    if (exact === 4) { playEffect(api, "hype", 0.82); finish(`Giải mã thành công. Mã đúng là ${answer}.`, "positive", (attempts + 1) * 120); return; }
    if (attempts <= 0) { playEffect(api, "error", 0.72); finish(`Hết lượt rồi. Mã đúng là ${answer}.`, "negative", 0); return; }
    shell.status.textContent = "Tiếp tục suy luận từ gợi ý vừa nhận."; shell.status.className = "game-shell__status status-neutral"; input.value = ""; input.focus();
  }
  wrapper.querySelector("[data-code-reset]").addEventListener("click", () => api.remount());
  form.addEventListener("submit", onSubmit); api.setScore(0); input.focus();
  return { cleanup() { form.removeEventListener("submit", onSubmit); } };
}

function mountMine(api) {
  const shell = createGameShell(api.root, { label: "grid risk", title: api.game.title, hint: api.game.summary, status: "Chạm vào ô bất kỳ để bắt đầu lần mở đầu tiên." });
  const size = (api.game.settings && api.game.settings.size) || 5;
  const bombCount = (api.game.settings && api.game.settings.bombs) || 5;
  const bombs = new Set();
  const revealed = new Set();
  let finished = false;
  let seeded = false;

  const wrapper = document.createElement("div");
  wrapper.className = "typing-panel";
  wrapper.innerHTML = `
    <div class="typing-toolbar"><span class="tic-status">Safe cells: <strong data-mine-safe>0</strong>/${size * size - bombCount}</span><button type="button" class="inline-button" data-mine-reset>Chơi lại</button></div>
    <div class="mine-board" data-mine-board></div>
  `;
  shell.body.appendChild(wrapper);
  const safeLabel = wrapper.querySelector("[data-mine-safe]");
  const board = wrapper.querySelector("[data-mine-board]");
  board.style.gridTemplateColumns = `repeat(${size}, minmax(0, 1fr))`;

  function adjacentIndexes(index) {
    const row = Math.floor(index / size); const col = index % size; const neighbors = [];
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
        if (rowOffset === 0 && colOffset === 0) { continue; }
        const nextRow = row + rowOffset; const nextCol = col + colOffset;
        if (nextRow >= 0 && nextRow < size && nextCol >= 0 && nextCol < size) { neighbors.push(nextRow * size + nextCol); }
      }
    }
    return neighbors;
  }
  function countBombs(index) { return adjacentIndexes(index).filter((neighbor) => bombs.has(neighbor)).length; }
  function seedBombs(excludedIndex) {
    const protectedIndexes = new Set([excludedIndex, ...adjacentIndexes(excludedIndex)]);
    while (bombs.size < bombCount) {
      const candidate = Math.floor(Math.random() * size * size);
      if (protectedIndexes.has(candidate)) { continue; }
      bombs.add(candidate);
    }
    seeded = true;
  }
  function floodReveal(index) {
    const queue = [index];
    while (queue.length > 0) {
      const current = queue.shift();
      if (revealed.has(current) || bombs.has(current)) { continue; }
      revealed.add(current);
      if (countBombs(current) === 0) {
        adjacentIndexes(current).forEach((neighbor) => { if (!revealed.has(neighbor) && !bombs.has(neighbor)) { queue.push(neighbor); } });
      }
    }
  }
  function render() {
    safeLabel.textContent = String(revealed.size);
    board.innerHTML = Array.from({ length: size * size }, (_, index) => {
      const open = revealed.has(index);
      const bomb = bombs.has(index) && finished;
      const count = countBombs(index);
      const classNames = ["mine-cell"]; if (open) { classNames.push("is-open"); } if (bomb) { classNames.push("is-bomb"); }
      const label = bomb ? "X" : open ? (count === 0 ? "" : count) : "";
      return `<button type="button" class="${classNames.join(" ")}" data-cell="${index}">${label}</button>`;
    }).join("");
    api.setScore(revealed.size * 20);
  }
  function finish(message, tone) { finished = true; shell.status.textContent = message; shell.status.className = `game-shell__status status-${tone}`; render(); }
  function onClick(event) {
    const reset = event.target.closest("[data-mine-reset]"); if (reset) { api.remount(); return; }
    const cell = event.target.closest("[data-cell]"); if (!cell || finished) { return; }
    const index = Number(cell.dataset.cell); if (revealed.has(index)) { return; }
    if (!seeded) { seedBombs(index); }
    if (bombs.has(index)) { playEffect(api, "error", 0.8); finish("Bạn chạm phải mìn. Bấm Chơi lại để thử bản mới.", "negative"); return; }
    floodReveal(index); render();
    playEffect(api, countBombs(index) === 0 ? "tap" : "score", countBombs(index) === 0 ? 0.28 : 0.42);
    if (revealed.size === size * size - bombCount) { playEffect(api, "success", 0.82); finish("Bạn đã dọn sạch toàn bộ ô an toàn.", "positive"); }
  }
  api.setScore(0); render(); wrapper.addEventListener("click", onClick);
  return { cleanup() { wrapper.removeEventListener("click", onClick); } };
}

function mountTyping(api) {
  const shell = createGameShell(api.root, { label: "typing lane", title: api.game.title, hint: api.game.summary, status: "Nhập từ đang hiển thị rồi nhấn Enter." });
  const packMap = {
    tech: ["arcade", "neon", "matrix", "combo", "portal", "engine", "canvas", "score", "rocket", "victory"],
    short: ["tap", "run", "win", "grid", "aim", "zone", "lane", "play", "rush", "dash"],
    long: ["challenge", "favorite", "reaction", "strategy", "lighting", "headline", "throttle", "position"]
  };
  const words = packMap[(api.game.settings && api.game.settings.pack) || "tech"].sort(() => Math.random() - 0.5);
  let index = 0; let score = 0; let timeLeft = (api.game.settings && api.game.settings.time) || 30; let timerId = 0;
  const wrapper = document.createElement("div");
  wrapper.className = "typing-panel";
  wrapper.innerHTML = `
    <div class="typing-toolbar"><span class="tic-status" data-typing-time>Time: ${timeLeft}s</span><button type="button" class="inline-button" data-typing-reset>Chơi lại</button></div>
    <div class="typing-panel__card"><span class="word-hint">Từ hiện tại</span><strong class="typing-panel__word" data-typing-word></strong></div>
    <form class="typing-form" data-typing-form><input type="text" autocomplete="off" placeholder="Gõ lại chính xác từ trên..." data-typing-input><button type="submit" class="primary-button">Gửi</button></form>
  `;
  shell.body.appendChild(wrapper);
  const timeLabel = wrapper.querySelector("[data-typing-time]");
  const wordLabel = wrapper.querySelector("[data-typing-word]");
  const form = wrapper.querySelector("[data-typing-form]");
  const input = wrapper.querySelector("[data-typing-input]");
  function currentWord() { return words[index % words.length]; }
  function renderWord() { wordLabel.textContent = currentWord().toUpperCase(); input.value = ""; input.focus(); }
  function finish() { input.disabled = true; form.querySelector('[type="submit"]').disabled = true; playEffect(api, "error", 0.52); shell.status.textContent = "Hết giờ. Chơi lại để reset thử thách typing."; shell.status.className = "game-shell__status status-negative"; }
  function onSubmit(event) {
    event.preventDefault(); const guess = input.value.trim().toLowerCase(); if (!guess) { return; }
    if (guess === currentWord()) { score += 80; index += 1; api.setScore(score); playEffect(api, "score", 0.54); shell.status.textContent = "Đúng rồi. Từ tiếp theo đã sẵn sàng."; shell.status.className = "game-shell__status status-positive"; renderWord(); }
    else { playEffect(api, "error", 0.58); shell.status.textContent = "Sai rồi. Gõ lại thật chuẩn nhé."; shell.status.className = "game-shell__status status-negative"; input.select(); }
  }
  wrapper.querySelector("[data-typing-reset]").addEventListener("click", () => api.remount());
  form.addEventListener("submit", onSubmit); api.setScore(0); renderWord();
  timerId = window.setInterval(() => { timeLeft -= 1; timeLabel.textContent = `Time: ${timeLeft}s`; if (timeLeft <= 0) { window.clearInterval(timerId); finish(); } }, 1000);
  return { cleanup() { window.clearInterval(timerId); form.removeEventListener("submit", onSubmit); } };
}


