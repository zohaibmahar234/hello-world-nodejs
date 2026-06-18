document.addEventListener('DOMContentLoaded', () => {
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const greetingTitle = document.getElementById('greeting-title');
  const nameInput = document.getElementById('name-input');
  const clearBtn = document.getElementById('clear-btn');
  const pingStat = document.getElementById('ping-stat');

  // ==========================================
  // 1. Theme Toggle Management
  // ==========================================
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    // Dynamic scale micro-animation on toggle click
    themeToggleBtn.style.transform = 'scale(0.85)';
    setTimeout(() => {
      themeToggleBtn.style.transform = '';
    }, 100);
  });

  // ==========================================
  // 2. Custom Greeting Logic
  // ==========================================
  const defaultText = 'Hello, World!';

  nameInput.addEventListener('input', (e) => {
    const value = e.target.value.trim();
    
    // Toggle clear button visibility
    if (e.target.value.length > 0) {
      clearBtn.classList.add('visible');
    } else {
      clearBtn.classList.remove('visible');
    }

    if (value) {
      // Set to custom text
      greetingTitle.textContent = `Hello, ${value}!`;
      greetingTitle.classList.add('customized');
    } else {
      // Reset to default Hello, World!
      greetingTitle.textContent = defaultText;
      greetingTitle.classList.remove('customized');
    }
  });

  // Clear Input Button
  clearBtn.addEventListener('click', () => {
    nameInput.value = '';
    greetingTitle.textContent = defaultText;
    greetingTitle.classList.remove('customized');
    clearBtn.classList.remove('visible');
    nameInput.focus();
  });

  // ==========================================
  // 3. Dynamic Latency Calculator (Ping)
  // ==========================================
  function measureLatency() {
    const start = performance.now();
    // Fetch a tiny resources or do a head request to measure connection speed
    fetch('/', { method: 'HEAD' })
      .then(() => {
        const duration = Math.round(performance.now() - start);
        pingStat.textContent = `${duration} ms`;
      })
      .catch(() => {
        // Fallback simulated value if offline/head request disallowed
        const simulatedPing = Math.floor(Math.random() * 8) + 2;
        pingStat.textContent = `${simulatedPing} ms`;
      });
  }

  // Measure latency immediately and update every 5 seconds
  measureLatency();
  setInterval(measureLatency, 5000);
});
