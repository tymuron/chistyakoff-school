import { getOverallProgress, getCompletedCount, getNextIncompleteWeek } from '../utils/progress.js';
import { months } from '../data/curriculum.js';

export function renderLanding() {
    const progress = getOverallProgress();
    const completed = getCompletedCount();
    const nextWeek = getNextIncompleteWeek();

    return `
    <div class="landing-page">
      <section class="hero">
        <div class="hero-bg-grid"></div>
        <div class="hero-glow"></div>
        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            12-Week Startup Mastery Program
          </div>
          <h1 class="hero-title">
            <span class="hero-title-line">CHISTYAKOFF</span>
            <span class="hero-title-line accent">SCHOOL</span>
          </h1>
          <p class="hero-subtitle">
            Learn from Sam Altman, Paul Graham, Peter Thiel, and the world's top entrepreneurs. 
            Master everything a business degree teaches — in 12 weeks, not 4 years.
          </p>
          <div class="hero-actions">
            <a href="#/dashboard" class="btn btn-primary btn-lg">
              ${completed > 0 ? '↗ Continue Learning' : '→ Start Learning'}
            </a>
            ${completed > 0 ? `
              <div class="hero-progress-mini">
                <div class="hero-progress-bar">
                  <div class="hero-progress-fill" style="width: ${progress}%"></div>
                </div>
                <span class="hero-progress-text">${progress}% complete</span>
              </div>
            ` : ''}
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-orbit">
            <div class="orbit-ring ring-1"></div>
            <div class="orbit-ring ring-2"></div>
            <div class="orbit-ring ring-3"></div>
            <div class="orbit-dot dot-1">🧠</div>
            <div class="orbit-dot dot-2">🔨</div>
            <div class="orbit-dot dot-3">🚀</div>
          </div>
        </div>
      </section>

      <section class="stats-section">
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-number">12</span>
            <span class="stat-label">Weeks</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">24+</span>
            <span class="stat-label">Expert Videos</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">12</span>
            <span class="stat-label">Hands-on Projects</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">10</span>
            <span class="stat-label">Books Covered</span>
          </div>
        </div>
      </section>

      <section class="months-section">
        <h2 class="section-title">The Journey</h2>
        <p class="section-subtitle">Three months. Three phases. One complete transformation.</p>
        <div class="months-grid">
          ${months.map((month, i) => `
            <div class="month-card" style="--accent: ${month.color}; --delay: ${i * 0.1}s">
              <div class="month-card-header">
                <span class="month-icon">${month.icon}</span>
                <span class="month-number">Month ${i + 1}</span>
              </div>
              <h3 class="month-title">${month.title}</h3>
              <p class="month-subtitle">${month.subtitle}</p>
              <div class="month-weeks">
                ${month.weeks.map(w => `<span class="month-week-chip">Week ${w}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="experts-section">
        <h2 class="section-title">Learn From The Best</h2>
        <p class="section-subtitle">Your professors built billion-dollar companies — not just studied them.</p>
        <div class="experts-grid">
          ${[
            { name: 'Sam Altman', role: 'OpenAI CEO, Former YC President', emoji: '🤖' },
            { name: 'Paul Graham', role: 'YC Co-founder, Essayist', emoji: '✍️' },
            { name: 'Peter Thiel', role: 'PayPal Co-founder, Investor', emoji: '💎' },
            { name: 'Reid Hoffman', role: 'LinkedIn Co-founder', emoji: '🔗' },
            { name: 'Kevin Hale', role: 'YC Partner, Wufoo Founder', emoji: '📊' },
            { name: 'Michael Seibel', role: 'YC CEO, Twitch Co-founder', emoji: '🎮' },
        ].map(expert => `
            <div class="expert-card">
              <span class="expert-emoji">${expert.emoji}</span>
              <h4 class="expert-name">${expert.name}</h4>
              <p class="expert-role">${expert.role}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="cta-section">
        <div class="cta-card">
          <h2 class="cta-title">Ready to begin?</h2>
          <p class="cta-text">12 weeks stands between you and startup mastery.</p>
          <a href="#/dashboard" class="btn btn-primary btn-lg">
            ${nextWeek ? `Start Week ${nextWeek} →` : 'View Dashboard →'}
          </a>
        </div>
      </section>
    </div>
  `;
}
