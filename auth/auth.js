const SUPABASE_URL = "YOUR_SUPABASE_URL"; 
const SUPABASE_ANON = "YOUR_SUPABASE_ANON_KEY";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

// ---------------- LOGIN ----------------
async function loginUser(e) {
    e.preventDefault();
    const email = emailInput.value;
    const password = passwordInput.value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) return alert(error.message);

    window.location.href = "dashboard.html";
}

// ---------------- SIGNUP ----------------
async function signupUser(e) {
    e.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;

    const { error } = await supabaseClient.auth.signUp({
        email,
        password
    });

    if (error) return alert(error.message);

    alert("Account created! Check your inbox.");
}

// ---------------- MAGIC LINK ----------------
async function magicLink(e) {
    e.preventDefault();

    const email = emailInput.value;

    const { error } = await supabaseClient.auth.signInWithOtp({ email });

    if (error) return alert(error.message);

    alert("Magic login link sent!");
}

// ---------------- RESET PASSWORD ----------------
async function resetPass(e) {
    e.preventDefault();

    const email = emailInput.value;

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email);

    if (error) return alert(error.message);

    alert("Password reset link sent!");
}

// ---------------- LOGOUT ----------------
async function logout() {
    await supabaseClient.auth.signOut();
    window.location.href = "login.html";
}
