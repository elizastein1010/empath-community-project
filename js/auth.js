// Auth state
var currentUser = null;
var currentProfile = null;
var selectedTier = null;

// Gated pages require active subscription
var GATED_PAGES = ['community.html', 'dashboard.html'];

document.addEventListener('DOMContentLoaded', function () {
  initAuth();
});

async function initAuth() {
  var { data: { session } } = await supabase.auth.getSession();

  if (session) {
    currentUser = session.user;
    await loadProfile();
    updateNavForUser();
    checkPageAccess();
  } else {
    checkPageAccess();
  }

  supabase.auth.onAuthStateChange(function (event, session) {
    if (event === 'SIGNED_IN' && session) {
      currentUser = session.user;
      loadProfile().then(function () {
        updateNavForUser();
        checkPageAccess();
      });
    } else if (event === 'SIGNED_OUT') {
      currentUser = null;
      currentProfile = null;
      updateNavForGuest();
    }
  });
}

async function loadProfile() {
  if (!currentUser) return;
  var { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', currentUser.id)
    .single();
  currentProfile = data;
}

function updateNavForUser() {
  var navCta = document.querySelector('.nav-cta');
  if (!navCta || !currentProfile) return;
  var displayName = currentProfile.full_name || currentUser.email;
  navCta.innerHTML =
    '<span style="font-size:0.85rem;font-weight:600;color:var(--color-text);padding:8px 12px;">' +
    displayName +
    '</span>' +
    '<a href="#" class="btn btn-outline btn-sm" onclick="handleLogout(); return false;">Sign Out</a>';
}

function updateNavForGuest() {
  var navCta = document.querySelector('.nav-cta');
  if (!navCta) return;
  var page = window.location.pathname;
  var pricingHref = page.includes('index.html') || page.endsWith('/') ? '#pricing' : 'index.html#pricing';
  navCta.innerHTML = '<a href="' + pricingHref + '" class="btn btn-accent btn-sm">Join Now</a>';
}

function checkPageAccess() {
  var page = window.location.pathname.split('/').pop() || 'index.html';
  var isGated = GATED_PAGES.some(function (p) { return page === p; });
  if (!isGated) return;

  var gate = document.getElementById('authGate');
  if (!gate) return;

  if (!currentUser) {
    gate.style.display = 'flex';
    return;
  }

  if (!currentProfile || currentProfile.subscription_status !== 'active') {
    gate.querySelector('.gate-title').textContent = 'Activate Your Membership';
    gate.querySelector('.gate-message').textContent =
      'Your account is set up, but your membership is not yet active. Complete payment to access this content.';
    gate.querySelector('.gate-cta').textContent = 'Complete Payment';
    gate.querySelector('.gate-cta').onclick = function () {
      redirectToCheckout(currentProfile ? currentProfile.membership_tier || 'individual' : 'individual');
    };
    gate.style.display = 'flex';
    return;
  }

  gate.style.display = 'none';
}

function startSignup(tier) {
  selectedTier = tier;
  openModal('signup');
}

async function handleSignup(e) {
  e.preventDefault();
  var btn = e.target.querySelector('button[type="submit"]');
  var originalText = btn.textContent;
  btn.textContent = 'Creating account...';
  btn.disabled = true;

  var fullName = document.getElementById('fullName').value;
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;
  var organization = document.getElementById('organization').value;
  var role = document.getElementById('role').value;

  var { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        full_name: fullName,
        organization: organization,
        role: role
      }
    }
  });

  if (error) {
    alert('Signup error: ' + error.message);
    btn.textContent = originalText;
    btn.disabled = false;
    return;
  }

  closeModal('signup');
  await redirectToCheckout(selectedTier || 'individual');
}

async function handleLogin(e) {
  e.preventDefault();
  var btn = e.target.querySelector('button[type="submit"]');
  var originalText = btn.textContent;
  btn.textContent = 'Signing in...';
  btn.disabled = true;

  var email = document.getElementById('loginEmail').value;
  var password = document.getElementById('loginPassword').value;

  var { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    alert('Login error: ' + error.message);
    btn.textContent = originalText;
    btn.disabled = false;
    return;
  }

  closeModal('login');
  btn.textContent = originalText;
  btn.disabled = false;

  var page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html' || page === '') {
    window.location.href = 'dashboard.html';
  }
}

async function handleLogout() {
  await supabase.auth.signOut();
  window.location.href = 'index.html';
}

async function redirectToCheckout(tier) {
  try {
    var session = await supabase.auth.getSession();
    if (!session.data.session) {
      openModal('signup');
      return;
    }

    var response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tier: tier,
        email: session.data.session.user.email,
        userId: session.data.session.user.id
      })
    });

    var result = await response.json();
    if (result.url) {
      window.location.href = result.url;
    } else {
      alert('Unable to start checkout. Please try again.');
    }
  } catch (err) {
    alert('Checkout error: ' + err.message);
  }
}
