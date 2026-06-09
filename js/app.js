/* ============================================
   AdCraft Studio - SPA Router & Interactions
   ============================================ */

// ============ SPA Router ============
class Router {
  constructor() {
    this.routes = {};
    this.currentPage = null;
    window.addEventListener('hashchange', () => this.navigate());
  }

  register(hash, callback) {
    this.routes[hash] = callback;
  }

  navigate(hash) {
    if (hash) window.location.hash = hash;
    const current = window.location.hash || '#home';
    
    // Hide all page views
    document.querySelectorAll('.page-view').forEach(p => {
      p.classList.remove('active');
    });

    // Show target page
    const targetId = 'page-' + current.replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      target.classList.add('active');
      this.currentPage = current;
      
      // Update navbar
      this.updateNavbar(current);
      
      // Scroll to top
      window.scrollTo(0, 0);
      
      // Trigger animations
      this.triggerAnimations(target);
    }

    // Execute registered callback
    if (this.routes[current]) {
      this.routes[current]();
    }

    // Update navbar visibility
    this.updateLayout(current);
  }

  updateNavbar(hash) {
    document.querySelectorAll('.navbar-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === hash) {
        link.classList.add('active');
      }
    });
  }

  updateLayout(hash) {
    const dashboardPages = ['#dashboard-client', '#dashboard-creative', '#dashboard-admin', '#project-detail', '#profile'];
    const sidebar = document.getElementById('sidebar');
    const isDashboard = dashboardPages.includes(hash);
    
    if (sidebar) {
      sidebar.style.display = isDashboard ? 'block' : 'none';
    }

    // Update sidebar active link
    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === hash) {
        link.classList.add('active');
      }
    });
  }

  triggerAnimations(container) {
    const elements = container.querySelectorAll('[data-animate]');
    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.animation = 'none';
      setTimeout(() => {
        el.style.animation = '';
        el.style.animationDelay = (i * 0.1) + 's';
      }, 50);
    });
  }
}

// ============ App State ============
const AppState = {
  currentUser: null,
  isLoggedIn: false,
  currentRole: 'client', // 'client', 'creative', 'admin'
  notifications: [
    { id: 1, icon: '📋', text: 'Proyek baru "Iklan Produk X" telah dibuat', time: '5 menit lalu' },
    { id: 2, icon: '💬', text: 'Tim kreatif mengirim pesan baru', time: '15 menit lalu' },
    { id: 3, icon: '✅', text: 'Pembayaran berhasil dikonfirmasi', time: '1 jam lalu' },
    { id: 4, icon: '🔔', text: 'Revisi desain telah diupload', time: '2 jam lalu' },
  ],
  projects: [
    { id: 1, name: 'Iklan Produk Skincare', client: 'PT Beauty Corp', status: 'active', progress: 65, price: 'Rp 5.500.000', date: '2026-06-01' },
    { id: 2, name: 'Company Profile Tech', client: 'Startup XYZ', status: 'review', progress: 90, price: 'Rp 12.000.000', date: '2026-05-28' },
    { id: 3, name: 'Kampanye Ramadhan', client: 'Toko Berkah', status: 'completed', progress: 100, price: 'Rp 3.200.000', date: '2026-05-15' },
    { id: 4, name: 'Iklan Media Sosial', client: 'Cafe Latte', status: 'pending', progress: 20, price: 'Rp 2.800.000', date: '2026-06-05' },
    { id: 5, name: 'Video Promosi UMKM', client: 'Batik Nusantara', status: 'active', progress: 45, price: 'Rp 7.500.000', date: '2026-06-03' },
  ]
};

// ============ Initialize App ============
const router = new Router();

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initNotifications();
  initLoginForm();
  initRegisterForm();
  initOrderWizard();
  initPaymentMethods();
  initTabs();
  initCharts();
  initReviewStars();
  initChatDemo();
  initScrollAnimations();
  initSidebar();
  initCountUp();
  
  // Navigate to current hash or home
  router.navigate();
});

// ============ Navbar ============
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============ Mobile Menu ============
function initMobileMenu() {
  const hamburger = document.querySelector('.navbar-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}

// ============ Notifications ============
function initNotifications() {
  const bell = document.querySelector('.notification-bell');
  const dropdown = document.querySelector('.notification-dropdown');
  
  if (bell) {
    bell.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
    });
    
    document.addEventListener('click', () => {
      dropdown.classList.remove('show');
    });
  }
}

// ============ Login Form ============
function initLoginForm() {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      
      if (email && password) {
        AppState.isLoggedIn = true;
        AppState.currentUser = { name: 'User', email };
        showToast('success', 'Login berhasil! Selamat datang kembali.');
        
        setTimeout(() => {
          router.navigate('#dashboard-client');
          updateAuthUI();
        }, 1000);
      }
    });
  }
}

// ============ Register Form ============
function initRegisterForm() {
  const registerForm = document.getElementById('registerForm');
  
  // Role selector
  document.querySelectorAll('.role-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
      option.classList.add('active');
      AppState.currentRole = option.dataset.role;
    });
  });

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const password = document.getElementById('regPassword').value;
      
      if (name && email && password) {
        AppState.isLoggedIn = true;
        AppState.currentUser = { name, email };
        showToast('success', 'Registrasi berhasil! Akun Anda telah dibuat.');
        
        setTimeout(() => {
          if (AppState.currentRole === 'creative') {
            router.navigate('#dashboard-creative');
          } else {
            router.navigate('#dashboard-client');
          }
          updateAuthUI();
        }, 1000);
      }
    });
  }
}

function updateAuthUI() {
  const authButtons = document.querySelector('.navbar-actions');
  if (authButtons && AppState.isLoggedIn) {
    authButtons.innerHTML = `
      <div class="notification-bell" onclick="toggleNotifications(event)">
        🔔
        <span class="bell-badge">4</span>
        <div class="notification-dropdown" id="notifDropdown">
          ${AppState.notifications.map(n => `
            <div class="notification-item">
              <div class="notif-icon">${n.icon}</div>
              <div>
                <div class="notif-text">${n.text}</div>
                <div class="notif-time">${n.time}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <a href="#profile" class="btn btn-ghost" style="display:flex;align-items:center;gap:8px;">
        <span style="width:28px;height:28px;border-radius:50%;background:var(--gradient-primary);display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:700;">${AppState.currentUser.name[0]}</span>
        ${AppState.currentUser.name}
      </a>
    `;
  }
}

function toggleNotifications(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('notifDropdown');
  dropdown.classList.toggle('show');
}

// ============ Order Wizard ============
let currentWizardStep = 1;
const totalWizardSteps = 4;

function initOrderWizard() {
  updateWizardUI();
}

function nextStep() {
  if (currentWizardStep < totalWizardSteps) {
    currentWizardStep++;
    updateWizardUI();
  }
}

function prevStep() {
  if (currentWizardStep > 1) {
    currentWizardStep--;
    updateWizardUI();
  }
}

function updateWizardUI() {
  // Update step indicators
  document.querySelectorAll('.wizard-step').forEach((step, i) => {
    step.classList.remove('active', 'completed');
    if (i + 1 === currentWizardStep) {
      step.classList.add('active');
    } else if (i + 1 < currentWizardStep) {
      step.classList.add('completed');
    }
  });

  // Update step content
  document.querySelectorAll('.wizard-panel').forEach((panel, i) => {
    panel.style.display = (i + 1 === currentWizardStep) ? 'block' : 'none';
    if (i + 1 === currentWizardStep) {
      panel.style.animation = 'fadeInUp 0.4s ease forwards';
    }
  });

  // Update buttons
  const prevBtn = document.getElementById('wizardPrev');
  const nextBtn = document.getElementById('wizardNext');
  
  if (prevBtn) prevBtn.style.visibility = currentWizardStep > 1 ? 'visible' : 'hidden';
  if (nextBtn) {
    if (currentWizardStep === totalWizardSteps) {
      nextBtn.textContent = '✨ Kirim Pesanan';
      nextBtn.onclick = submitOrder;
    } else {
      nextBtn.textContent = 'Selanjutnya →';
      nextBtn.onclick = nextStep;
    }
  }
}

function submitOrder() {
  showToast('success', 'Pesanan berhasil dikirim! Tim kreatif akan segera menghubungi Anda.');
  setTimeout(() => {
    router.navigate('#payment');
  }, 1500);
}

// ============ Payment Methods ============
function initPaymentMethods() {
  document.querySelectorAll('.payment-method').forEach(method => {
    method.addEventListener('click', () => {
      document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
      method.classList.add('selected');
    });
  });
}

function processPayment() {
  const selected = document.querySelector('.payment-method.selected');
  if (!selected) {
    showToast('error', 'Silakan pilih metode pembayaran terlebih dahulu.');
    return;
  }
  
  // Show processing
  const btn = document.getElementById('payBtn');
  btn.innerHTML = '<span style="animation: spin 1s linear infinite; display:inline-block;">⏳</span> Memproses...';
  btn.disabled = true;
  
  setTimeout(() => {
    showToast('success', 'Pembayaran berhasil! Proyek Anda akan segera dimulai.');
    btn.innerHTML = '✅ Pembayaran Berhasil';
    
    setTimeout(() => {
      router.navigate('#dashboard-client');
    }, 2000);
  }, 2000);
}

// ============ Tabs ============
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabContainer => {
    const buttons = tabContainer.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabGroup = tabContainer.dataset.tabGroup;
        const targetTab = btn.dataset.tab;
        
        // Update active button
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update content
        document.querySelectorAll(`[data-tab-group="${tabGroup}"] .tab-content`).forEach(c => {
          c.classList.remove('active');
        });
        
        const targetContent = document.getElementById(targetTab);
        if (targetContent) targetContent.classList.add('active');
      });
    });
  });
}

// ============ Charts ============
function initCharts() {
  // Animate bars on page load
  setTimeout(() => {
    document.querySelectorAll('.bar').forEach(bar => {
      const height = bar.dataset.height;
      if (height) {
        bar.style.height = height + '%';
      }
    });
  }, 500);
}

// ============ Review Stars ============
function initReviewStars() {
  document.querySelectorAll('.stars-input').forEach(container => {
    const stars = container.querySelectorAll('.star');
    stars.forEach((star, index) => {
      star.addEventListener('click', () => {
        stars.forEach((s, i) => {
          s.classList.toggle('active', i <= index);
        });
      });
      
      star.addEventListener('mouseenter', () => {
        stars.forEach((s, i) => {
          s.style.color = i <= index ? 'var(--warning)' : '';
        });
      });
    });
    
    container.addEventListener('mouseleave', () => {
      stars.forEach(s => {
        s.style.color = '';
      });
    });
  });
}

// ============ Chat Demo ============
function initChatDemo() {
  // Handle chat send
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatMessages = document.getElementById('chatMessages');
  
  if (chatSend && chatInput) {
    const sendMessage = () => {
      const text = chatInput.value.trim();
      if (!text) return;
      
      const msgHTML = `
        <div class="chat-message sent" style="animation: fadeInUp 0.3s ease">
          <div class="chat-avatar">U</div>
          <div class="chat-bubble">${text}</div>
        </div>
      `;
      chatMessages.insertAdjacentHTML('beforeend', msgHTML);
      chatInput.value = '';
      chatMessages.scrollTop = chatMessages.scrollHeight;
      
      // Auto reply after delay
      setTimeout(() => {
        const replies = [
          'Terima kasih, kami akan segera memprosesnya!',
          'Baik, revisi akan kami kerjakan segera.',
          'File sudah kami terima, mohon tunggu update selanjutnya.',
          'Kami sedang mengerjakan desain sesuai brief Anda.',
        ];
        const reply = replies[Math.floor(Math.random() * replies.length)];
        
        const replyHTML = `
          <div class="chat-message" style="animation: fadeInUp 0.3s ease">
            <div class="chat-avatar">TK</div>
            <div class="chat-bubble">${reply}</div>
          </div>
        `;
        chatMessages.insertAdjacentHTML('beforeend', replyHTML);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1500);
    };
    
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }
}

// ============ Scroll Animations ============
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });
}

// ============ Sidebar ============
function initSidebar() {
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Sidebar link clicks
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', () => {
      const page = link.dataset.page;
      if (page) router.navigate(page);
      
      // Close sidebar on mobile
      if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
      }
    });
  });
}

// ============ Count Up Animation ============
function initCountUp() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(start + (target - start) * eased);
          el.textContent = prefix + current.toLocaleString('id-ID') + suffix;
          
          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }
        
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => {
    observer.observe(el);
  });
}

// ============ Toast Notification ============
function showToast(type, message) {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-message">${message}</span>
  `;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============ Service Selection ============
function selectService(serviceName) {
  showToast('info', `Layanan "${serviceName}" dipilih! Silakan isi form pemesanan.`);
  setTimeout(() => {
    router.navigate('#order');
  }, 1000);
}

// ============ Quick Actions ============
function quickLogin(role) {
  AppState.isLoggedIn = true;
  AppState.currentRole = role;
  AppState.currentUser = {
    name: role === 'admin' ? 'Admin' : role === 'creative' ? 'Tim Kreatif' : 'Klien Demo',
    email: role + '@adcraft.id'
  };
  
  showToast('success', `Login sebagai ${AppState.currentUser.name}`);
  
  setTimeout(() => {
    if (role === 'admin') router.navigate('#dashboard-admin');
    else if (role === 'creative') router.navigate('#dashboard-creative');
    else router.navigate('#dashboard-client');
    updateAuthUI();
  }, 800);
}

// ============ Utility ============
function goTo(hash) {
  router.navigate(hash);
}

// Service card hover effect
document.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.service-card, .pricing-card, .stat-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(108,60,225,0.08) 0%, var(--bg-card) 70%)`;
    }
  });
});
