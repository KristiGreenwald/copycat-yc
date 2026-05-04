/* ========================================
   COPY CAT — YC S26 APPLICATION
   Charts, Animations & Interactivity
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Enable reveal animations only when JS is active
  document.documentElement.classList.add('js-active');
  initScrollReveal();
  initCounters();
  initCharts();
  initMobileNav();
});

/* --- Scroll Reveal --- */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children in same section
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    // Add stagger delay within each section
    const section = el.closest('.section, .hero');
    if (section) {
      const siblings = Array.from(section.querySelectorAll('.reveal'));
      const idx = siblings.indexOf(el);
      el.dataset.delay = idx * 80;
    }
    observer.observe(el);
  });
}

/* --- Animated Counters --- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(eased * target);

    if (el.classList.contains('stat-number--fast')) {
      el.textContent = `<${current || 1}`;
    } else {
      el.textContent = current;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/* --- Chart.js Configuration --- */
const chartColors = {
  orange: '#FB651E',
  orangeLight: '#FF8A4C',
  orangeLighter: '#FFB380',
  orangeFaint: 'rgba(251, 101, 30, 0.15)',
  green: '#22C55E',
  surface: '#1E1E1E',
  border: '#2A2A2A',
  text: '#999',
  textLight: '#666',
  white: '#F0F0F0',
};

// Global Chart.js defaults
Chart.defaults.color = chartColors.text;
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.plugins.legend.display = false;

function initCharts() {
  createTAMChart('chart-tam-b2c', [690, 45, 0.45], ['TAM $690B', 'SAM $45B', 'SOM $450M']);
  createTAMChart('chart-tam-b2b', [900, 72, 1.8], ['TAM $900B', 'SAM $72B', 'SOM $1.8B']);
  createMarginsChart();
  createBetaChart();
  createCompetitionChart();
}

/* --- TAM/SAM/SOM Horizontal Bar (better than donut for nested market sizes) --- */
function createTAMChart(id, values, labels) {
  const ctx = document.getElementById(id);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: [chartColors.orange, chartColors.orangeLight, chartColors.orangeLighter],
        borderRadius: 6,
        barThickness: 32,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      scales: {
        x: {
          type: 'logarithmic',
          grid: { color: chartColors.border, drawBorder: false },
          ticks: {
            color: chartColors.text,
            callback: (v) => {
              if (v >= 1) return `$${v}B`;
              return `$${v * 1000}M`;
            },
          }
        },
        y: {
          grid: { display: false },
          ticks: {
            color: chartColors.white,
            font: { weight: '600', size: 12 }
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1E1E1E',
          titleColor: chartColors.white,
          bodyColor: chartColors.text,
          borderColor: chartColors.border,
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
        }
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  });
}

/* --- Margin Advantage Bar Chart --- */
function createMarginsChart() {
  const ctx = document.getElementById('chart-margins');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Copy Cat', 'Cloud AI Competitors'],
      datasets: [
        {
          label: 'Gross Margin',
          data: [92, 77],
          backgroundColor: [chartColors.orange, chartColors.textLight],
          borderRadius: 8,
          barThickness: 48,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          grid: { color: chartColors.border, drawBorder: false },
          ticks: {
            callback: v => v + '%',
            color: chartColors.text,
          }
        },
        y: {
          grid: { display: false },
          ticks: {
            color: chartColors.white,
            font: { weight: '600', size: 14 }
          }
        }
      },
      plugins: {
        tooltip: {
          backgroundColor: '#1E1E1E',
          titleColor: chartColors.white,
          bodyColor: chartColors.text,
          borderColor: chartColors.border,
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          callbacks: {
            label: (ctx) => ` Gross Margin: ${ctx.raw}%`
          }
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      }
    }
  });
}

/* --- Beta Users Donut --- */
function createBetaChart() {
  const ctx = document.getElementById('chart-beta');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'Microsoft (SWE)',
        'Microsoft (PM)',
        'Legal',
        'Cybersecurity',
        'Healthcare (Cardinal)',
        'Banking (Huntington)',
        'Finance (Vanguard)',
        'Academic'
      ],
      datasets: [{
        data: [2, 2, 1, 1, 2, 1, 2, 1],
        backgroundColor: [
          '#FB651E',
          '#FF8A4C',
          '#FFB380',
          '#22C55E',
          '#3B82F6',
          '#8B5CF6',
          '#EC4899',
          '#F59E0B',
        ],
        borderColor: chartColors.surface,
        borderWidth: 3,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '50%',
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            color: chartColors.text,
            font: { size: 11 },
            padding: 12,
            usePointStyle: true,
            pointStyleWidth: 8,
          }
        },
        tooltip: {
          backgroundColor: '#1E1E1E',
          titleColor: chartColors.white,
          bodyColor: chartColors.text,
          borderColor: chartColors.border,
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.raw} user${ctx.raw > 1 ? 's' : ''}`
          }
        }
      },
      animation: {
        animateRotate: true,
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  });
}

/* --- Bubble Label Plugin --- */
const bubbleLabelPlugin = {
  id: 'bubbleLabels',
  afterDraw(chart) {
    const ctx = chart.ctx;
    chart.data.datasets.forEach((dataset, i) => {
      const meta = chart.getDatasetMeta(i);
      meta.data.forEach((bubble) => {
        const { x, y } = bubble;
        const r = bubble.options.radius || 12;
        ctx.save();
        ctx.font = "600 12px 'Inter', sans-serif";
        ctx.fillStyle = '#F0F0F0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Draw label below the bubble
        ctx.fillText(dataset.label, x, y + r + 16);
        ctx.restore();
      });
    });
  }
};

/* --- Competition Scatter/Bubble --- */
function createCompetitionChart() {
  const ctx = document.getElementById('chart-competition');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bubble',
    plugins: [bubbleLabelPlugin],
    data: {
      datasets: [
        {
          label: 'Copy Cat',
          data: [{ x: 90, y: 80, r: 20 }],
          backgroundColor: 'rgba(251, 101, 30, 0.6)',
          borderColor: chartColors.orange,
          borderWidth: 2,
        },
        {
          label: 'Raycast / Alfred',
          data: [{ x: 20, y: 55, r: 14 }],
          backgroundColor: 'rgba(102, 102, 102, 0.4)',
          borderColor: '#666',
          borderWidth: 2,
        },
        {
          label: 'ChatGPT / Claude',
          data: [{ x: 8, y: 90, r: 18 }],
          backgroundColor: 'rgba(136, 136, 136, 0.4)',
          borderColor: '#888',
          borderWidth: 2,
        },
        {
          label: 'Clio / Legal Tools',
          data: [{ x: 65, y: 25, r: 12 }],
          backgroundColor: 'rgba(170, 170, 170, 0.4)',
          borderColor: '#aaa',
          borderWidth: 2,
        },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          min: 0,
          max: 100,
          title: {
            display: true,
            text: 'Enterprise Compliance →',
            color: chartColors.text,
            font: { size: 13, weight: '600' }
          },
          grid: { color: chartColors.border, drawBorder: false },
          ticks: { display: false }
        },
        y: {
          min: 0,
          max: 100,
          title: {
            display: true,
            text: 'AI Capability →',
            color: chartColors.text,
            font: { size: 13, weight: '600' }
          },
          grid: { color: chartColors.border, drawBorder: false },
          ticks: { display: false }
        }
      },
      plugins: {
        tooltip: {
          backgroundColor: '#1E1E1E',
          titleColor: chartColors.white,
          bodyColor: chartColors.text,
          borderColor: chartColors.border,
          borderWidth: 1,
          cornerRadius: 8,
          padding: 12,
          callbacks: {
            label: (ctx) => {
              return ` ${ctx.dataset.label} — Compliance: ${ctx.raw.x}, AI: ${ctx.raw.y}`;
            }
          }
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      }
    }
  });
}

/* --- Smooth nav highlight --- */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    const top = s.offsetTop - 100;
    if (window.scrollY >= top) {
      current = s.id;
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#FB651E';
    }
  });
});

/* --- Mobile Nav Toggle --- */
function initMobileNav() {
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinksEl = document.querySelector('.nav-links');
  if (!hamburger || !navLinksEl) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksEl.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksEl.classList.remove('open');
    });
  });
}
