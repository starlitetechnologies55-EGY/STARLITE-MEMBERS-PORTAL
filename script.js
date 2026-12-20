
// ======================================
// STARLITE TECHNOLOGIES
// MEMBERS PORTAL - AUTHENTICATION
// ======================================

const SUPABASE_URL =
  "https://ephthfolnhwkqikghshr.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_MalD3pdj_yJnz-LX7yveKA_oowPSpGP";

let supabaseClient = null;

// ======================================
// MESSAGE DISPLAY
// ======================================

function showMessage(message, type = "success") {
  const messageBox = document.getElementById("message");

  if (!messageBox) return;

  messageBox.textContent = message;
  messageBox.style.color =
    type === "error" ? "#ff6b6b" : "#00d9ff";
}

// ======================================
// INITIALIZE SUPABASE
// ======================================

async function initializeSTARLITE() {
  try {
    const { createClient } =
      await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");

    supabaseClient = createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );

    console.log("STARLITE Supabase connected.");

    setupLogin();
    setupSignupRedirect();
    setupPasswordRecovery();

    const { data } =
      await supabaseClient.auth.getSession();

    if (data.session) {
      showMessage("You are already signed in.");
    }

    supabaseClient.auth.onAuthStateChange(
      (event, session) => {
        if (event === "SIGNED_IN" && session) {
          showMessage("Login successful!");
        }
      }
    );

  } catch (error) {
    console.error("STARLITE initialization error:", error);
    showMessage(
      "Unable to connect. Please check your internet connection.",
      "error"
    );
  }
}

// ======================================
// MEMBER LOGIN
// ======================================

function setupLogin() {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return;

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

    const loginButton =
      document.getElementById("loginButton");

    if (!email || !password) {
      showMessage("Please enter your email and password.", "error");
      return;
    }

    loginButton.disabled = true;
    showMessage("Signing you in...");

    try {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      showMessage("Welcome to STARLITE! Login successful.");

      console.log("Signed in:", data.user.email);

    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      loginButton.disabled = false;
    }
  });
}

// ======================================
// REGISTRATION PAGE REDIRECT
// ======================================

function setupSignupRedirect() {
  const signupLink =
    document.getElementById("signupLink");

  if (!signupLink) return;

  signupLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = "signup.html";
  });
}

// ======================================
// PASSWORD RECOVERY
// ======================================

function setupPasswordRecovery() {
  const forgotLink =
    document.getElementById("forgotLink");

  if (!forgotLink) return;

  forgotLink.addEventListener("click", async (event) => {
    event.preventDefault();

    const email = prompt(
      "Enter your registered email address:"
    );

    if (!email) return;

    try {
      showMessage("Sending recovery email...");

      const { error } =
        await supabaseClient.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo:
              window.location.origin +
              window.location.pathname
          }
        );

      if (error) throw error;

      showMessage(
        "Password recovery email sent. Check your inbox."
      );

    } catch (error) {
      showMessage(error.message, "error");
    }
  });
}

// ======================================
// START STARLITE
// ======================================

initializeSTARLITE();


