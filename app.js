// Original portfolio arcade, retained behind the five-click logo.
(()=>{
  function initGame() {
    var canvas = document.getElementById("runner-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var overlay = document.getElementById("game-overlay");
    var leftEl = document.getElementById("pong-left");
    var rightEl = document.getElementById("pong-right");
    var startBtn = document.getElementById("game-start");
    var keys = {}, running = true, served = false, runId = 0;
    var left = { x: 34, y: 205, w: 18, h: 130, score: 0 };
    var right = { x: 908, y: 205, w: 18, h: 130, score: 0 };
    var ball = { x: 480, y: 270, r: 13, vx: 0, vy: 0 };
    window.__wlGameStop = function () { running = false; runId++; window.removeEventListener("keydown", input); window.removeEventListener("keyup", input); };
    function center(direction) { ball.x = 480; ball.y = 270; ball.vx = 0; ball.vy = 0; served = false; ball.direction = direction || (Math.random() > .5 ? 1 : -1); overlay.classList.remove("hidden"); }
    function message(zh, en) {
      const label=document.createElement('b');
      label.dataset.en=en;
      label.textContent=zh;
      overlay.replaceChildren(label);
      document.dispatchEvent(new Event('arcade-message'));
    }
    function reset() { message('按空格键发球','Press Space to serve'); left.score = 0; right.score = 0; left.y = right.y = 205; leftEl.textContent = rightEl.textContent = "0"; running = true; center(); var id = ++runId; requestAnimationFrame(function(t){ loop(t,id); }); }
    function serve() { if (!served && running) { served = true; overlay.classList.add("hidden"); ball.vx = 4.8 * ball.direction; ball.vy = (Math.random() * 4) - 2; } }
    function loop(now, id) {
      if (!running || id !== runId) return;
      if (keys.KeyQ) left.y -= 8; if (keys.KeyA) left.y += 8; if (keys.KeyP) right.y -= 8; if (keys.KeyL) right.y += 8;
      left.y = Math.max(18, Math.min(392, left.y)); right.y = Math.max(18, Math.min(392, right.y));
      if (served) { ball.x += ball.vx; ball.y += ball.vy; }
      if (ball.y - ball.r < 14 || ball.y + ball.r > 526) { ball.vy *= -1; ball.y = Math.max(27,Math.min(513,ball.y)); }
      [left,right].forEach(function(p){ if (ball.x + ball.r > p.x && ball.x - ball.r < p.x+p.w && ball.y > p.y && ball.y < p.y+p.h && ((p===left&&ball.vx<0)||(p===right&&ball.vx>0))) { ball.vx *= -1.025; ball.vy += ((ball.y-(p.y+p.h/2))/p.h)*5; ball.x = p===left ? p.x+p.w+ball.r : p.x-ball.r; } });
      if (ball.x < -20) score(right,left); else if (ball.x > 980) score(left,right);
      draw(); requestAnimationFrame(function(t){ loop(t,id); });
    }
    function score(winner, loser) { winner.score++; leftEl.textContent=left.score; rightEl.textContent=right.score; if (winner.score >= 7) { served=false; running=false; message(winner===left?'左侧玩家获胜':'右侧玩家获胜',winner===left?'Left player wins':'Right player wins'); overlay.classList.remove("hidden"); } else center(loser===left?-1:1); }
    function draw() {
      var dark = document.documentElement.dataset.theme === "dark";
      ctx.clearRect(0, 0, 960, 540);
      ctx.fillStyle = dark ? "#101820" : "#f7f9fb"; ctx.fillRect(0, 0, 960, 540);
      ctx.strokeStyle = dark ? "#eef3f8" : "#101820"; ctx.lineWidth=5; ctx.strokeRect(8,8,944,524); ctx.setLineDash([16,16]); ctx.beginPath(); ctx.moveTo(480,12);ctx.lineTo(480,528);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=dark?"#eef3f8":"#101820"; ctx.fillRect(left.x,left.y,left.w,left.h);ctx.fillRect(right.x,right.y,right.w,right.h);ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fill();
    }
    function input(e) {
      if (["KeyQ","KeyA","KeyP","KeyL","Space"].indexOf(e.code)>-1) e.preventDefault(); keys[e.code]=e.type==="keydown"; if(e.code==="Space"&&e.type==="keydown")serve();
    }
    window.addEventListener("keydown", input);
    window.addEventListener("keyup", input);
    startBtn.addEventListener("click", reset);
    reset();
  }


  initGame();
})();
