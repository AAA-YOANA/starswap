/* web3-index.js - Web3 StarSwap homepage animations */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize particles.js
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-bg', {
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: {
          value: ["#4f46e5", "#7c3aed", "#38bdf8", "#53f9bf"]
        },
        shape: {
          type: "circle",
          stroke: {
            width: 0,
            color: "#000000"
          }
        },
        opacity: {
          value: 0.3,
          random: true,
          anim: {
            enable: true,
            speed: 1,
            opacity_min: 0.1,
            sync: false
          }
        },
        size: {
          value: 2,
          random: true,
          anim: {
            enable: true,
            speed: 2,
            size_min: 0.1,
            sync: false
          }
        },
        line_linked: {
          enable: true,
          distance: 120,
          color: "#38bdf8",
          opacity: 0.15,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.5,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab"
          },
          onclick: {
            enable: true,
            mode: "push"
          }
        }
      },
      retina_detect: true
    });
  }

  // Animate stats counters
  function animateStats() {
    const statValues = document.querySelectorAll('.hero-stats dd');
    
    statValues.forEach(stat => {
      let text = stat.textContent;
      
      // Check if it's a dollar value
      if (text.includes('$')) {
        const value = parseFloat(text.replace(/[$,]/g, ''));
        const unit = text.includes('B') ? 'B' : '';
        animateCounter(stat, value, unit);
      }
      // Check if it's a number with K suffix
      else if (text.includes('K')) {
        const value = parseFloat(text.replace('K', '')) * 1000;
        animateCounter(stat, value, 'K');
      }
      // Check if it's a regular number
      else if (!isNaN(parseInt(text.replace(/[<,]/g, '')))) {
        const value = parseInt(text.replace(/[<,]/g, ''));
        animateCounter(stat, value);
      }
    });
  }

  function animateCounter(element, finalValue, suffix = '') {
    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      let currentValue = Math.floor(easeOutQuart * finalValue);
      
      // Format the number
      let displayValue;
      if (suffix === 'B') {
        displayValue = `$${(currentValue / 1e9).toFixed(1)}B`;
      } else if (suffix === 'K') {
        displayValue = `${(currentValue / 1000).toLocaleString()}K`;
      } else if (finalValue < 1000) {
        displayValue = `&lt;${currentValue}s`;
      } else {
        displayValue = currentValue.toLocaleString();
      }
      
      element.innerHTML = displayValue;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    // Start animation when element is in viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate();
          observer.unobserve(element);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(element);
  }

  // Animate crypto chips on hover
  const cryptoChips = document.querySelectorAll('.crypto-chip');
  
  cryptoChips.forEach(chip => {
    // Random glow color based on chain
    const chain = chip.dataset.chain;
    let glowColor;
    
    switch(chain) {
      case 'Ethereum': glowColor = '#4f46e5'; break;
      case 'Solana': glowColor = '#00ffa3'; break;
      case 'Cosmos': glowColor = '#2e3148'; break;
      case 'Polkadot': glowColor = '#e6007a'; break;
      case 'Avalanche': glowColor = '#e84142'; break;
      case 'Arbitrum': glowColor = '#28a0f0'; break;
      default: glowColor = '#53f9bf';
    }
    
    chip.addEventListener('mouseenter', function() {
      this.style.boxShadow = 
        `0 20px 40px ${glowColor}40,
         0 0 0 1px ${glowColor}80,
         0 0 60px ${glowColor}30`;
    });
    
    chip.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
    });
  });

  // Add random price updates to crypto chips
  function updateCryptoPrices() {
    const cryptoChips = document.querySelectorAll('.crypto-chip-price');
    
    cryptoChips.forEach(chip => {
      const change = (Math.random() - 0.5) * 3; // -1.5% to +1.5%
      const currentValue = parseFloat(chip.textContent.replace(/[+%]/g, ''));
      const newValue = currentValue + change;
      
      chip.textContent = `${newValue >= 0 ? '+' : ''}${newValue.toFixed(1)}%`;
      chip.style.color = newValue >= 0 ? '#53f9bf' : '#fb7185';
      
      // Add pulsing animation
      chip.style.animation = 'price-pulse 0.5s ease-out';
      setTimeout(() => {
        chip.style.animation = '';
      }, 500);
    });
  }

  // Update prices every 10 seconds
  setInterval(updateCryptoPrices, 10000);

  // Add CSS for price pulse animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes price-pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });

  // Initialize animations
  animateStats();
  
  // Add floating animation to crypto chips
  cryptoChips.forEach((chip, index) => {
    chip.style.animationDelay = `${index * 0.2}s`;
    chip.style.animation = `float-soft 4s ease-in-out infinite`;
  });

  // Add CSS for floating animation
  const floatStyle = document.createElement('style');
  floatStyle.textContent = `
    @keyframes float-soft {
      0%, 100% { transform: translateY(0) rotate(var(--rotation, 0deg)); }
      50% { transform: translateY(-8px) rotate(var(--rotation, 0deg)); }
    }
  `;
  document.head.appendChild(floatStyle);
});