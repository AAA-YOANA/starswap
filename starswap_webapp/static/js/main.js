/* global fetch */

function handleCardToggleClick(event) {
  const button = event.target;
  if (!button.classList.contains("js-card-toggle")) {
    return;
  }

  const article = button.closest(".pcard");
  if (!article) {
    return;
  }

  const cardId = Number(article.dataset.cardId);
  const action = button.dataset.action;

  if (!cardId || !action) {
    return;
  }

  fetch("/api/usercard/toggle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ card_id: cardId, action }),
  })
    .then((response) => response.json())
    .then((payload) => {
      if (!payload.ok) {
        // In a real site you might show a toast. For this assignment
        // a simple alert is acceptable.
        alert(payload.error || "Something went wrong.");
        return;
      }

      const status = payload.status;
      const forTrade = payload.for_trade;

      const buttons = article.querySelectorAll(".js-card-toggle");
      buttons.forEach((btn) => {
        const btnAction = btn.dataset.action;
        btn.classList.remove("is-on");

        if (btnAction === "have") {
          btn.setAttribute("aria-pressed", String(status === "have"));
          if (status === "have") {
            btn.classList.add("is-on");
          }
        } else if (btnAction === "want") {
          btn.setAttribute("aria-pressed", String(status === "want"));
          if (status === "want") {
            btn.classList.add("is-on");
          }
        } else if (btnAction === "trade") {
          const enabled = status === "have";
          btn.disabled = !enabled;
          btn.setAttribute(
            "aria-pressed",
            String(enabled && forTrade),
          );
          if (enabled && forTrade) {
            btn.classList.add("is-on");
          }
        }
      });
    })
    .catch(() => {
      alert("Network error while updating your collection.");
    });
}

function createStars() {
    const starCount = 1200;
    const starsContainer = document.createElement('div');
    starsContainer.id = 'stars-container';
    starsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(starsContainer);

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 3 + 1; // 减小尺寸范围
        const blue = Math.random() * 50 + 100;
        const purple = Math.random() * 50 + 150;
        const color = `rgb(${blue}, ${purple}, 255)`;
        star.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.7 + 0.3};
            animation: twinkle ${Math.random() * 5 + 2}s infinite alternate;
        `;
        starsContainer.appendChild(star);
    }
}

function createShootingStars() {
    const starsContainer = document.getElementById('stars-container') || document.body;
    const e = document.createElement('div');
    e.className = 'star falling';
    e.style.cssText = `
        position: fixed;
        top: -10px;
        left: ${Math.random() * 100}%;
        background: linear-gradient(90deg, 
            rgba(120, 119, 198, 0) 0%, 
            rgba(120, 119, 198, 0.8) 50%, 
            rgba(120, 119, 198, 0) 100%);
        height: 2px;
        width: 80px;
        border-radius: 999px;
        animation: fall ${Math.random() * 2 + 3}s linear forwards;
        transform: rotate(45deg);
        z-index: -1;
    `;
    
    starsContainer.appendChild(e);
    
    setTimeout(() => {
        if (e.parentNode) {
            e.parentNode.removeChild(e);
        }
    }, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
    createStars();
    setInterval(() => {
        createShootingStars();
    }, 1500); // 减少流星频率，每3秒一次
});