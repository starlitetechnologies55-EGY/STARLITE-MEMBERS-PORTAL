
// =====================================
// STARLITE TECHNOLOGIES
// MEMBERS PORTAL - AUTHENTICATION
// =====================================

const SUPABASE_URL = "https://ephthfolnhwkqikghshr.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_MalD3pdj_yJnz-LX7yveKA_oowPSpGP";

let supabaseClient = null;

const loginForm = document.getElementById("loginForm");
const messageBox = document.getElementById("message");
const loginButton = document.getElementById("loginButton");

function showMessage(message, type = "info") {
  messageBox.textContent = message;
  messageBox.className = "message show";
  messageBox.style.background =
    type === "error" ? "#52252b" : "#123e48";
  messageBox.style.color = "#ffffff";
}

function setLoading(loading) {
  loginButton.disabled = loading;
  loginButton.textContent = loading ? "Please wait..." : "Sign In →";
}

async function initializeSTARLITE() {
  try {
    if (
      SUPABASE_URL.includes("YOUR_SUPABASE") ||
      SUPABASE_ANON_KEY.includes("YOUR_SUPABASE")
    ) {
      showMessage("Authentication setup is not complete yet.");
      return;
    }

    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );

    supabaseClient = createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );

    const { data: { session } } =
      await supabaseClient.auth.getSession();

    if (session) {
      showMessage("You are already signed in. Welcome back!");
    }

    supabaseClient.auth.onAuthStateChange(
      (event, session) => {
        if (event === "SIGNED_IN" && session) {
          showMessage("Login successful! Welcome to STARLITE.");
        }
      }
    );

  } catch (error) {
    showMessage("Could not initialize authentication: " + error.message, "error");
  }
}

// LOGIN
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!supabaseClient) {
    showMessage("Authentication is not configured yet.", "error");
    return;
  }

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  setLoading(true);

  try {
    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

    if (error) throw error;

    showMessage("Welcome to STARLITE! Login successful.");

    // Dashboard will be added in our next development stage.

  } catch (error) {
    showMessage(error.message, "error");
  } finally {
    setLoading(false);
  }
});

// REGISTRATION
document.getElementById("signupLink").addEventListener("click", async (event) => {
  event.preventDefault();

  if (!supabaseClient) {
    showMessage("Authentication is not configured yet.", "error");
    return;
  }

  const email = prompt("Enter your email address:");
  if (!email) return;

  const password = prompt("Create a password (at least 8 characters):");
  if (!password) return;

  if (password.length < 8) {
    showMessage("Your password must contain at least 8 characters.", "error");
    return;
  }

  try {
    const { error } = await supabaseClient.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo:
          window.location.origin + window.location.pathname
      }
    });

    if (error) throw error;

    showMessage("Registration received! Check your email for verification.");

  } catch (error) {
    showMessage(error.message, "error");
  }
});

// PASSWORD RECOVERY
document.getElementById("forgotLink").addEventListener("click", async (event) => {
  event.preventDefault();

  if (!supabaseClient) {
    showMessage("Authentication is not configured yet.", "error");
    return;
  }

  const email = prompt("Enter your registered email address:");
  if (!email) return;

  try {
    const { error } =
      await supabaseClient.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo:
            window.location.origin + window.location.pathname
        }
      );

    if (error) throw error;

    showMessage("Password recovery email sent. Check your inbox.");

  } catch (error) {
    showMessage(error.message, "error");
  }
});

initializeSTARLITE();
