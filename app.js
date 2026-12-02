// Mending Our Mistakes, Inc. - Interactive Components
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  // Generic Tab Switcher
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const groupName = group.getAttribute('data-tab-group');
    const buttons = group.querySelectorAll('[data-tab-target]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll(`[data-tab-panel="${groupName}"]`).forEach(panel => {
          panel.classList.toggle('active', panel.id === target);
        });
      });
    });
  });

  // Accordion Toggles
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      item.classList.toggle('open');
    });
  });

  // Filterable Cards (Research & Case Files / Resources)
  document.querySelectorAll('[data-filter-group]').forEach(bar => {
    const targetSelector = bar.getAttribute('data-filter-group');
    const buttons = bar.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll(targetSelector);
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        items.forEach(item => {
          const cats = (item.getAttribute('data-category') || '').split(' ');
          item.style.display = (filter === 'all' || cats.includes(filter)) ? '' : 'none';
        });
      });
    });
  });

  // Interactive Parental Restoration Continuum Explorer (Home)
  const continuumData = {
    housing: {
      badge: 'Node 1 • Stable Foundation',
      title: 'Safe Housing & Restorative Ecosystem',
      body: 'Parents cannot sustain visitation or employment without a safe place to sleep. Through circular-economy architectural salvage and SABS/Xtrata composite construction, we convert blighted structures and salvaged materials into workforce housing.',
      ctaText: 'Explore Housing & Stability',
      ctaHref: 'get-help.html#stability'
    },
    workforce: {
      badge: 'Node 2 • Living-Wage Trades',
      title: 'Arkansas Heritage Trade Academy (AHTA)',
      body: 'We train court-involved and noncustodial parents in scarce historic preservation trades—historic masonry, timber framing, window restoration, and disaster-resilient building—creating pathways to $26–$35+/hr family-sustaining wages.',
      ctaText: 'View Workforce Pathways',
      ctaHref: 'get-help.html#workforce'
    },
    community: {
      badge: 'Node 3 • Supervised Visitation & Support',
      title: 'Family Connection & Peer Community',
      body: 'Neutral, dignified visitation environments and peer-led support circles eliminate isolation so children stay safely connected with both parents during family transition.',
      ctaText: 'See Visitation & Family Services',
      ctaHref: 'get-help.html#visitation'
    },
    heart: {
      badge: 'Node 4 • National Pioneer',
      title: 'Trauma-Informed Spiritual Direction (TISD)',
      body: 'Family court litigation inflicts profound grief and nervous-system trauma. TISD offers a non-judgmental space to process separation trauma, rebuild self-worth, and restore inner steadiness.',
      ctaText: 'Learn About TISD',
      ctaHref: 'noncustodial-parents.html#tisd'
    },
    mindset: {
      badge: 'Node 5 • Financial & Digital Literacy',
      title: 'Financial Literacy & Digital Readiness',
      body: 'Hands-on budgeting, arrears resolution planning, and Grow with Google / IBM digital skill tracks equip parents to manage household stability and modern careers.',
      ctaText: 'Explore Literacy Programs',
      ctaHref: 'get-help.html#literacy'
    },
    justice: {
      badge: 'Node 6 • Court Compliance & Legal Literacy',
      title: 'Civil Court Navigation & Compliance Packets',
      body: 'Our Court Navigators help unrepresented parents organize records, track court deadlines, and assemble verified Compliance Packets—replacing courtroom hearsay with documented facts.',
      ctaText: 'Open Court Navigation Guide',
      ctaHref: 'noncustodial-parents.html'
    }
  };

  const nodeButtons = document.querySelectorAll('.node-btn[data-node]');
  const detailBox = document.getElementById('continuum-detail-box');
  if (nodeButtons.length && detailBox) {
    nodeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        nodeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const info = continuumData[btn.getAttribute('data-node')];
        if (info) {
          detailBox.innerHTML = `
            <span class="card-badge magenta">${info.badge}</span>
            <h3 style="font-size:1.45rem; color:var(--indigo); margin-bottom:0.75rem;">${info.title}</h3>
            <p style="color:var(--text-muted); margin-bottom:1.5rem;">${info.body}</p>
            <a href="${info.ctaHref}" class="btn btn-indigo">${info.ctaText} &rarr;</a>
          `;
        }
      });
    });
  }

  // Interactive Donation Impact Calculator
  const amountBtns = document.querySelectorAll('[data-donate-amt]');
  const customInput = document.getElementById('custom-donate-amount');
  const impactText = document.getElementById('donate-impact-output');
  function updateImpact(val) {
    const amt = parseFloat(val) || 0;
    if (!impactText) return;
    if (amt <= 0) {
      impactText.textContent = 'Enter or select a contribution amount to see how your investment supports parental stability.';
    } else if (amt < 50) {
      impactText.textContent = `$${amt.toFixed(0)} supplies court-binder organization kits and certified document tabs for an unrepresented parent building a Compliance Packet.`;
    } else if (amt < 150) {
      impactText.textContent = `$${amt.toFixed(0)} funds round-trip rural transit vouchers in Hot Spring, Garland, or Saline County so a parent never misses a court date, visitation, or job shift.`;
    } else if (amt < 500) {
      impactText.textContent = `$${amt.toFixed(0)} sponsors hands-on safety gear and preservation hand tools for an Arkansas Heritage Trade Academy (AHTA) trainee.`;
    } else {
      impactText.textContent = `$${amt.toFixed(0)} underwrites a full multi-week Parental Restoration Continuum stability sprint—combining Court Navigation, TISD mentoring, and trade lab hours.`;
    }
  }
  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const amt = btn.getAttribute('data-donate-amt');
      if (customInput) customInput.value = amt;
      updateImpact(amt);
    });
  });
  if (customInput) {
    customInput.addEventListener('input', () => {
      amountBtns.forEach(b => b.classList.remove('active'));
      updateImpact(customInput.value);
    });
  }
});
