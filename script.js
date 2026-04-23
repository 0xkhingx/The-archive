/* ============================================================
   THE ARCHIVE — script.js
============================================================ */

// ============================================================
// PAGE ROUTING - With Smooth Transitions
// ============================================================
function navigateTo(pageId) {
  const pages = document.querySelectorAll('.page');
  const target = document.getElementById('page-' + pageId);

  if (!target) return;

  // If there's an active page, fade it out first
  const currentActive = document.querySelector('.page.active');

  if (currentActive && currentActive !== target) {
    // Add exit animation
    currentActive.style.opacity = '0';
    currentActive.style.transform = 'translateY(-10px) scale(0.98)';

    // Wait for exit animation, then switch pages
    setTimeout(() => {
      currentActive.classList.remove('active');
      currentActive.style.opacity = '';
      currentActive.style.transform = '';

      // Show new page
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Trigger enter animations
      triggerPageAnimations(target);
    }, 200);
  } else {
    // No current page, just show the new one
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerPageAnimations(target);
  }

  // Update nav link active states
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageId) link.classList.add('active');
  });

  // Close mobile menu
  closeMobileMenu();
}

function triggerPageAnimations(page) {
  // Reset animations by removing and re-adding classes
  const animatedElements = page.querySelectorAll('.drop-card, .product-card, .curated-card, .saved-card, .order-card, .address-card, .payment-card');
  animatedElements.forEach(el => {
    el.style.animation = 'none';
    el.offsetHeight; // Trigger reflow
    el.style.animation = '';
  });
}

// Attach navigation to all data-page elements
document.addEventListener("click", function (e) {
  const trigger = e.target.closest("[data-page]");
  if (trigger) {
    e.preventDefault();
    navigateTo(trigger.dataset.page);
  }
});

// ============================================================
// MOBILE MENU
// ============================================================
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

function closeMobileMenu() {
  mobileMenu && mobileMenu.classList.remove("open");
}

mobileMenuBtn &&
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

// ============================================================
// FILTER TABS
// ============================================================
document.querySelectorAll(".filter-tabs").forEach((group) => {
  group.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      group
        .querySelectorAll(".filter-tab")
        .forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
});

// ============================================================
// SIZE BUTTONS
// ============================================================
document.querySelectorAll(".size-buttons").forEach((group) => {
  group.querySelectorAll(".size-btn:not(.disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      group
        .querySelectorAll(".size-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});

// ============================================================
// COLOR SWATCHES
// ============================================================
document
  .querySelectorAll(
    ".product-option .color-swatches, .filter-group .color-swatches",
  )
  .forEach((group) => {
    group.querySelectorAll(".color-swatch").forEach((swatch) => {
      swatch.addEventListener("click", () => {
        group
          .querySelectorAll(".color-swatch")
          .forEach((s) => s.classList.remove("active"));
        swatch.classList.add("active");
      });
    });
  });

// ============================================================
// ACCORDION (Product Detail)
// ============================================================
document.querySelectorAll(".accordion-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector(".accordion-icon");
    if (content && content.classList.contains("accordion-content")) {
      const isOpen = content.classList.contains("open");
      content.classList.toggle("open", !isOpen);
      if (icon) icon.textContent = isOpen ? "+" : "−";
    }
  });
});

// ============================================================
// PAYMENT TABS
// ============================================================
document.querySelectorAll(".payment-method-tabs").forEach((tabGroup) => {
  tabGroup.querySelectorAll(".payment-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      tabGroup
        .querySelectorAll(".payment-tab")
        .forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
});

// ============================================================
// DELIVERY OPTIONS
// ============================================================
document.querySelectorAll(".delivery-options").forEach((group) => {
  group.querySelectorAll(".delivery-option").forEach((option) => {
    option.addEventListener("click", () => {
      group
        .querySelectorAll(".delivery-option")
        .forEach((o) => o.classList.remove("active"));
      option.classList.add("active");
      const radio = option.querySelector("input[type=radio]");
      if (radio) radio.checked = true;
    });
  });
});

// ============================================================
// BILLING OPTIONS
// ============================================================
document.querySelectorAll(".billing-options").forEach((group) => {
  group.querySelectorAll(".billing-option").forEach((option) => {
    option.addEventListener("click", () => {
      group.querySelectorAll(".billing-option").forEach((o) => {
        o.classList.remove("active");
        const dot = o.querySelector(".radio-dot");
        if (dot) dot.classList.remove("active");
      });
      option.classList.add("active");
      const dot = option.querySelector(".radio-dot");
      if (dot) dot.classList.add("active");
    });
  });
});

// ============================================================
// QTY BUTTONS (Shopping Bag)
// ============================================================
document.querySelectorAll(".bag-item").forEach((item) => {
  const minus = item.querySelector(".qty-btn:first-child");
  const plus = item.querySelector(".qty-btn:last-child");
  const val = item.querySelector(".qty-val");

  if (!val) return;

  minus &&
    minus.addEventListener("click", () => {
      let n = parseInt(val.textContent);
      if (n > 1) val.textContent = n - 1;
    });

  plus &&
    plus.addEventListener("click", () => {
      let n = parseInt(val.textContent);
      val.textContent = n + 1;
    });
});

// ============================================================
// REMOVE ITEM (Shopping Bag)
// ============================================================
document.querySelectorAll(".remove-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".bag-item");
    if (item) {
      item.style.opacity = "0";
      item.style.transition = "opacity 0.3s";
      setTimeout(() => item.remove(), 300);
    }
  });
});

// ============================================================
// HEART / SAVE BUTTONS
// ============================================================
document.querySelectorAll(".heart-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    btn.classList.toggle("active");
  });
});

// ============================================================
// PROFILE NAV LINKS
// ============================================================
document.querySelectorAll(".profile-nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelectorAll(".profile-nav-link")
      .forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// ============================================================
// FILTER TAGS — Remove
// ============================================================
document.querySelectorAll(".filter-remove").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tag = btn.closest(".filter-tag");
    if (tag) tag.remove();
  });
});

document.querySelectorAll(".clear-filters").forEach((btn) => {
  btn.addEventListener("click", () => {
    const container = btn.closest(".active-filters");
    if (container) {
      container.querySelectorAll(".filter-tag").forEach((t) => t.remove());
    }
  });
});

// ============================================================
// STICKY HEADER SHADOW
// ============================================================
const header = document.getElementById("site-header");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 10) {
      header && header.classList.add("scrolled");
    } else {
      header && header.classList.remove("scrolled");
    }
  },
  { passive: true },
);

// ============================================================
// CARD HOVER EFFECTS
// ============================================================
document
  .querySelectorAll(
    ".product-card, .curated-card, .footwear-card, .saved-card, .fragment-card",
  )
  .forEach((card) => {
    card.style.cursor = "pointer";
  });

// ============================================================
// AUTHENTICATION
// ============================================================

// Auth State Management
const Auth = {
  currentUser: null,

  init() {
    const stored = localStorage.getItem("archive_user");
    if (stored) {
      this.currentUser = JSON.parse(stored);
      this.updateUI();
    }
    this.setupEventListeners();
  },

  setupEventListeners() {
    // Auth tabs
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetTab = tab.dataset.tab;
        document
          .querySelectorAll(".auth-tab")
          .forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        document
          .querySelectorAll(".auth-form")
          .forEach((f) => f.classList.remove("active"));
        document.getElementById(targetTab + "-form").classList.add("active");
      });
    });

    // Password toggles
    document.querySelectorAll(".password-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        if (input) {
          input.type = input.type === "password" ? "text" : "password";
        }
      });
    });

    // Sign In form
    const signinForm = document.getElementById("signin-form");
    signinForm &&
      signinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSignIn();
      });

    // Sign Up form
    const signupForm = document.getElementById("signup-form");
    signupForm &&
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSignUp();
      });

    // Profile button - redirect to auth if not logged in
    const profileBtn = document.querySelector('[data-page="profile"]');
    if (profileBtn) {
      profileBtn.addEventListener("click", (e) => {
        if (!this.currentUser) {
          e.preventDefault();
          e.stopPropagation();
          navigateTo("auth");
        }
      });
    }

    // Mobile profile link
    const mobileProfileLink = document.querySelector(
      '.mobile-menu-link[data-page="profile"]',
    );
    if (mobileProfileLink) {
      mobileProfileLink.addEventListener("click", (e) => {
        if (!this.currentUser) {
          e.preventDefault();
          e.stopPropagation();
          navigateTo("auth");
        }
      });
    }
  },

  handleSignIn() {
    const email = document.getElementById("signin-email").value;
    const password = document.getElementById("signin-password").value;
    const remember = document.getElementById("remember-me").checked;
    const errorEl = document.getElementById("signin-error");

    // Demo credentials check
    const users = JSON.parse(localStorage.getItem("archive_users") || "[]");
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      errorEl.textContent =
        "Invalid email or password. Try demo@archive.com / demo123";
      errorEl.classList.add("visible");
      return;
    }

    this.currentUser = {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    if (remember) {
      localStorage.setItem("archive_user", JSON.stringify(this.currentUser));
    }

    errorEl.classList.remove("visible");
    this.updateUI();
    navigateTo("profile");
  },

  handleSignUp() {
    const firstName = document.getElementById("signup-firstname").value;
    const lastName = document.getElementById("signup-lastname").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirm = document.getElementById("signup-confirm").value;
    const errorEl = document.getElementById("signup-error");

    // Validation
    if (password !== confirm) {
      errorEl.textContent = "Passwords do not match.";
      errorEl.classList.add("visible");
      return;
    }

    if (password.length < 8) {
      errorEl.textContent = "Password must be at least 8 characters.";
      errorEl.classList.add("visible");
      return;
    }

    // Check if user exists
    const users = JSON.parse(localStorage.getItem("archive_users") || "[]");
    if (users.find((u) => u.email === email)) {
      errorEl.textContent = "An account with this email already exists.";
      errorEl.classList.add("visible");
      return;
    }

    // Create user
    const newUser = { email, password, firstName, lastName };
    users.push(newUser);
    localStorage.setItem("archive_users", JSON.stringify(users));

    this.currentUser = { email, firstName, lastName };
    localStorage.setItem("archive_user", JSON.stringify(this.currentUser));

    errorEl.classList.remove("visible");
    this.updateUI();
    navigateTo("profile");
  },

  logout() {
    this.currentUser = null;
    localStorage.removeItem("archive_user");
    this.updateUI();
    navigateTo("home");
  },

  updateUI() {
    // Update profile page welcome message
    const welcomeEl = document.querySelector(".profile-welcome");
    if (welcomeEl && this.currentUser) {
      welcomeEl.textContent = `Welcome back, ${this.currentUser.firstName}.`;
    }

    // Update default address card name
    const addressNameEl = document.querySelector(
      ".default-address-card strong",
    );
    if (addressNameEl && this.currentUser) {
      addressNameEl.textContent = `${this.currentUser.firstName} ${this.currentUser.lastName}`;
    }
  },
};

// Add logout button to profile page
function addLogoutButton() {
  const profileLayout = document.querySelector(".profile-layout");
  if (profileLayout && !document.getElementById("logout-btn")) {
    const logoutBtn = document.createElement("button");
    logoutBtn.id = "logout-btn";
    logoutBtn.className = "btn btn-ghost";
    logoutBtn.textContent = "LOG OUT";
    logoutBtn.style.marginTop = "24px";
    logoutBtn.addEventListener("click", () => Auth.logout());
    profileLayout.appendChild(logoutBtn);
  }
}

// ============================================================
// INITIAL STATE
// ============================================================
// Set home as active
navigateTo("home");

// Initialize auth system
Auth.init();

// Create demo user if no users exist
const existingUsers = JSON.parse(localStorage.getItem('archive_users') || '[]');
if (existingUsers.length === 0) {
  const demoUser = {
    email: 'demo@archive.com',
    password: 'demo123',
    firstName: 'Elara',
    lastName: 'Vance'
  };
  localStorage.setItem('archive_users', JSON.stringify([demoUser]));
}

// Add logout button when profile loads
const originalNavigateTo = navigateTo;
window.navigateTo = function (pageId) {
  originalNavigateTo(pageId);
  if (pageId === "profile") {
    addLogoutButton();
  }
};

// ============================================================
// PROFILE NAVIGATION
// ============================================================
function initProfileNavigation() {
  // Profile nav links - section switching
  document.querySelectorAll('.profile-nav-link[data-section]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = link.dataset.section;

      // Update nav active states
      document.querySelectorAll('.profile-nav-link[data-section]').forEach(l => {
        l.classList.remove('active');
      });
      link.classList.add('active');

      // Show target section, hide others
      document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
        if (section.dataset.section === sectionId) {
          section.classList.add('active');
        }
      });
    });
  });

  // Sign Out link in profile nav
  const signoutLink = document.getElementById('profile-signout');
  if (signoutLink) {
    signoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      Auth.logout();
    });
  }

  // Section triggers (e.g., Edit Address from dashboard)
  document.querySelectorAll('[data-section-trigger]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = trigger.dataset.sectionTrigger;

      // Update nav
      document.querySelectorAll('.profile-nav-link[data-section]').forEach(l => {
        l.classList.remove('active');
        if (l.dataset.section === sectionId) {
          l.classList.add('active');
        }
      });

      // Show section
      document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
        if (section.dataset.section === sectionId) {
          section.classList.add('active');
        }
      });
    });
  });

  // Add Address form toggle
  const addAddressBtn = document.getElementById('add-address-btn');
  const addressForm = document.getElementById('address-form');
  const cancelAddressBtn = document.getElementById('cancel-address');

  if (addAddressBtn && addressForm) {
    addAddressBtn.addEventListener('click', () => {
      addressForm.style.display = addressForm.style.display === 'none' ? 'block' : 'none';
    });
  }

  if (cancelAddressBtn && addressForm) {
    cancelAddressBtn.addEventListener('click', () => {
      addressForm.style.display = 'none';
    });
  }

  // Address form submission
  if (addressForm) {
    addressForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Address saved successfully!');
      addressForm.style.display = 'none';
      addressForm.reset();
    });
  }

  // Settings forms
  const personalInfoForm = document.getElementById('personal-info-form');
  if (personalInfoForm) {
    personalInfoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstName = document.getElementById('settings-firstname').value;
      const lastName = document.getElementById('settings-lastname').value;
      const email = document.getElementById('settings-email').value;

      // Update Auth user
      if (Auth.currentUser) {
        Auth.currentUser.firstName = firstName;
        Auth.currentUser.lastName = lastName;
        Auth.currentUser.email = email;
        localStorage.setItem('archive_user', JSON.stringify(Auth.currentUser));

        // Update users list
        const users = JSON.parse(localStorage.getItem('archive_users') || '[]');
        const userIndex = users.findIndex(u => u.email === email);
        if (userIndex !== -1) {
          users[userIndex].firstName = firstName;
          users[userIndex].lastName = lastName;
          users[userIndex].email = email;
          localStorage.setItem('archive_users', JSON.stringify(users));
        }

        Auth.updateUI();
      }

      alert('Personal information updated successfully!');
    });
  }

  const passwordForm = document.getElementById('password-form');
  if (passwordForm) {
    passwordForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Password updated successfully!');
      passwordForm.reset();
    });
  }

  // Danger zone buttons
  const logoutAllBtn = document.getElementById('logout-all-devices');
  if (logoutAllBtn) {
    logoutAllBtn.addEventListener('click', () => {
      if (confirm('Log out from all devices?')) {
        Auth.logout();
      }
    });
  }

  const deleteAccountBtn = document.getElementById('delete-account');
  if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        // Remove user from users list
        const users = JSON.parse(localStorage.getItem('archive_users') || '[]');
        const filtered = users.filter(u => u.email !== Auth.currentUser?.email);
        localStorage.setItem('archive_users', JSON.stringify(filtered));
        Auth.logout();
        alert('Account deleted successfully.');
      }
    });
  }
}

// Initialize profile navigation on page load
document.addEventListener('DOMContentLoaded', initProfileNavigation);

// ============================================================
// PAYMENT PAGE FUNCTIONALITY
// ============================================================
function initPaymentPage() {
  // Payment method tabs
  const paymentTabs = document.querySelectorAll('.payment-tab');
  const paymentContents = document.querySelectorAll('.payment-method-content');

  paymentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const method = tab.dataset.method;

      // Update tabs
      paymentTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update content
      paymentContents.forEach(content => {
        content.classList.remove('active');
        if (content.dataset.method === method) {
          content.classList.add('active');
        }
      });
    });
  });

  // Card number formatting (adds spaces every 4 digits)
  const cardNumberInput = document.getElementById('card-number');
  if (cardNumberInput) {
    cardNumberInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      let formattedValue = '';
      for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
          formattedValue += ' ';
        }
        formattedValue += value[i];
      }
      e.target.value = formattedValue;

      // Simple card type detection
      const cardIcon = document.getElementById('card-type-icon');
      if (cardIcon) {
        if (value.startsWith('4')) {
          // Visa
          cardIcon.innerHTML = '<rect width="24" height="16" rx="2" fill="#1a1f71"/><text x="12" y="11" text-anchor="middle" fill="white" font-size="8" font-weight="bold">VISA</text>';
        } else if (value.startsWith('5')) {
          // Mastercard
          cardIcon.innerHTML = '<circle cx="8" cy="8" r="6" fill="#eb001b"/><circle cx="16" cy="8" r="6" fill="#f79e1b"/><path d="M12 3a6 6 0 0 0 0 10 6 6 0 0 0 0-10z" fill="#ff5f00"/>';
        } else if (value.startsWith('3')) {
          // Amex
          cardIcon.innerHTML = '<rect width="24" height="16" rx="2" fill="#016fd0"/><text x="12" y="10" text-anchor="middle" fill="white" font-size="6" font-weight="bold">AMEX</text>';
        } else {
          // Default
          cardIcon.innerHTML = '<rect width="24" height="16" rx="2" fill="#1a1a6b"/><rect y="3" width="24" height="4" fill="#f0b800"/>';
        }
      }
    });
  }

  // Expiry date formatting (MM / YY)
  const expiryInput = document.getElementById('card-expiry');
  if (expiryInput) {
    expiryInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + ' / ' + value.substring(2, 4);
      }
      e.target.value = value;
    });
  }

  // CVV (numbers only)
  const cvvInput = document.getElementById('card-cvv');
  if (cvvInput) {
    cvvInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '');
    });
  }

  // CVV info tooltip
  const cvvInfoBtn = document.getElementById('cvv-info-btn');
  if (cvvInfoBtn) {
    cvvInfoBtn.addEventListener('click', () => {
      alert('The CVV is a 3 or 4 digit security code found on the back of your credit card (or front for American Express).');
    });
  }

  // Billing address options
  const billingOptions = document.querySelectorAll('.billing-option');
  const billingForm = document.getElementById('billing-address-form');

  billingOptions.forEach(option => {
    option.addEventListener('click', () => {
      // Update visual state
      billingOptions.forEach(opt => {
        opt.classList.remove('active');
        const dot = opt.querySelector('.radio-dot');
        if (dot) dot.classList.remove('active');
      });
      option.classList.add('active');
      const dot = option.querySelector('.radio-dot');
      if (dot) dot.classList.add('active');

      // Show/hide billing form
      const billingType = option.dataset.billing;
      if (billingForm) {
        billingForm.style.display = billingType === 'different' ? 'block' : 'none';
      }
    });
  });

  // PayPal button
  const paypalBtn = document.getElementById('paypal-btn');
  if (paypalBtn) {
    paypalBtn.addEventListener('click', () => {
      alert('Redirecting to PayPal...\n(In a real implementation, this would redirect to PayPal)');
      navigateTo('confirmation');
    });
  }

  // Apple Pay button
  const applePayBtn = document.getElementById('applepay-btn');
  if (applePayBtn) {
    applePayBtn.addEventListener('click', () => {
      if (window.ApplePaySession && ApplePaySession.canMakePayments()) {
        alert('Opening Apple Pay...');
        navigateTo('confirmation');
      } else {
        alert('Apple Pay is not available on this device/browser.');
      }
    });
  }

  // Payment form submission
  const paymentForm = document.getElementById('payment-form');
  const errorDiv = document.getElementById('payment-error');

  if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get active payment method
      const activeTab = document.querySelector('.payment-tab.active');
      const paymentMethod = activeTab ? activeTab.dataset.method : 'card';

      if (paymentMethod === 'card') {
        // Validate card fields
        const cardholder = document.getElementById('cardholder-name').value.trim();
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        const expiry = document.getElementById('card-expiry').value.trim();
        const cvv = document.getElementById('card-cvv').value.trim();

        // Check if different billing address is selected and validate
        const differentBilling = document.querySelector('.billing-option[data-billing="different"]').classList.contains('active');
        if (differentBilling) {
          const requiredBillingFields = ['billing-firstname', 'billing-lastname', 'billing-address1', 'billing-city', 'billing-state', 'billing-zip'];
          for (const fieldId of requiredBillingFields) {
            const field = document.getElementById(fieldId);
            if (!field || !field.value.trim()) {
              showPaymentError('Please fill in all required billing address fields.');
              return;
            }
          }
        }

        // Validate card number (basic Luhn check or length)
        if (cardNumber.length < 13 || cardNumber.length > 19) {
          showPaymentError('Please enter a valid card number.');
          return;
        }

        // Validate expiry (MM / YY format and not expired)
        if (!expiry.match(/^\d{2}\s\/\s\d{2}$/)) {
          showPaymentError('Please enter a valid expiration date (MM / YY).');
          return;
        }
        const [month, year] = expiry.split(' / ').map(n => parseInt(n));
        const now = new Date();
        const currentYear = now.getFullYear() % 100;
        const currentMonth = now.getMonth() + 1;
        if (month < 1 || month > 12 || (year < currentYear) || (year === currentYear && month < currentMonth)) {
          showPaymentError('Your card has expired. Please check the expiration date.');
          return;
        }

        // Validate CVV
        if (cvv.length < 3 || cvv.length > 4) {
          showPaymentError('Please enter a valid security code (CVV).');
          return;
        }

        // Success - save order to localStorage
        saveOrder({
          id: 'ORD-' + Date.now().toString(36).toUpperCase(),
          date: new Date().toISOString(),
          items: [
            { name: 'Structured Wool Blazer', color: 'CHARCOAL', size: '4', price: 850.00, image: 'blazer' },
            { name: 'Calfskin Architectural Tote', color: 'OXBLOOD', size: 'OS', price: 1200.00, image: 'tote' }
          ],
          subtotal: 2050.00,
          shipping: 25.00,
          tax: 0,
          total: 2075.00,
          status: 'confirmed',
          paymentMethod: 'Credit Card',
          shippingAddress: '123 Mercer Street, Apt 4B, New York, NY 10012',
          billingAddress: differentBilling ? getBillingAddressString() : 'Same as shipping'
        });

        // Navigate to confirmation
        hidePaymentError();
        navigateTo('confirmation');
      }
    });
  }

  function showPaymentError(message) {
    if (errorDiv) {
      errorDiv.textContent = message;
      errorDiv.style.display = 'block';
    }
  }

  function hidePaymentError() {
    if (errorDiv) {
      errorDiv.style.display = 'none';
    }
  }

  function getBillingAddressString() {
    const firstname = document.getElementById('billing-firstname').value;
    const lastname = document.getElementById('billing-lastname').value;
    const address1 = document.getElementById('billing-address1').value;
    const address2 = document.getElementById('billing-address2').value;
    const city = document.getElementById('billing-city').value;
    const state = document.getElementById('billing-state').value;
    const zip = document.getElementById('billing-zip').value;
    const country = document.getElementById('billing-country').value;

    let address = `${firstname} ${lastname}, ${address1}`;
    if (address2) address += `, ${address2}`;
    address += `, ${city}, ${state} ${zip}, ${country}`;
    return address;
  }

  function saveOrder(order) {
    const orders = JSON.parse(localStorage.getItem('archive_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('archive_orders', JSON.stringify(orders));
  }
}

// Initialize payment page
document.addEventListener('DOMContentLoaded', initPaymentPage);
