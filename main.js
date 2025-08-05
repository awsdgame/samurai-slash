 const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const statusBox = document.getElementById('status');

    let game = {
      started: false,
      enemyReady: false,
      playerReacted: false,
      message: '',
      enemyState: 'idle', // idle, draw, attack, defeated
    };

    let player = {
      x: 100,
      y: 250,
      width: 30,
      height: 80,
      color: '#4fc3f7',
    };

    let enemy = {
      x: 650,
      y: 250,
      width: 30,
      height: 80,
      color: '#ef5350',
    };

    function drawCharacter(char) {
      ctx.fillStyle = char.color;
      ctx.fillRect(char.x, char.y - char.height, char.width, char.height);
    }

    function drawScene() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawCharacter(player);
      if (game.enemyState !== 'defeated') drawCharacter(enemy);
    }

    function resetGame() {
      game = {
        started: true,
        enemyReady: false,
        playerReacted: false,
        message: '',
        enemyState: 'idle',
      };

      statusBox.textContent = '🈚 Wait for the enemy to draw...';

      const delay = Math.random() * 3000 + 2000;
      setTimeout(() => {
        game.enemyReady = true;
        game.enemyState = 'draw';
        statusBox.textContent = '⚠️ Enemy draws! SLASH NOW!';

        setTimeout(() => {
          if (!game.playerReacted) {
            game.message = 'You hesitated. Defeat.';
            statusBox.textContent = '☠️ Too slow! You lose.';
            game.enemyState = 'attack';
          }
        }, 800);
      }, delay);
    }

    function slash() {
      if (!game.started || game.playerReacted) return;
      game.playerReacted = true;

      if (!game.enemyReady) {
        game.message = 'You slashed too early!';
        statusBox.textContent = '❌ Premature slash! You lose.';
        return;
      }

      if (game.enemyReady && game.enemyState === 'draw') {
        game.enemyState = 'defeated';
        statusBox.textContent = '✅ Perfect! Enemy defeated.';
        game.message = 'Victory!';
      }
    }

    function gameLoop() {
      drawScene();
      requestAnimationFrame(gameLoop);
    }

    window.addEventListener('click', slash);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'r') resetGame();
    });

    resetGame();
    gameLoop();