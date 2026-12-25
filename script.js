
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Supabase project details
const SUPABASE_URL = 'https://nvcdxltntltvkzxsbemu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_de-4P-N-A7522syUZbp1ig_5CbyeZUk';

// Connect to Supabase
const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// STUDENT SIGNUP
const signupForm = document.getElementById('signup-form');

signupForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const fullName = document.getElementById('full-name').value.trim();
    const accountType = document.querySelector('input[name="account-type"]:checked')?.value;
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!accountType) {
        alert('Please select Student or Legal Professional.');
        return;
    }

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: fullName,
                account_type: accountType
            },
            emailRedirectTo: window.location.href
        }
    });

    if (error) {
        alert('Signup failed: ' + error.message);
        return;
    }

    alert('Registration successful! Please check your email to verify your account.');

    signupForm.reset();
});

let loggedInAccountType = 'student';
// STUDENT LOGIN
const loginForm = document.getElementById('login-form');
const signupSection = document.getElementById('signup');
const loginSection = document.getElementById('login');
const dashboard = document.getElementById('dashboard');
const professionalDashboard = document.getElementById('professional-dashboard');
const mainContent = document.querySelector('main');
const professionalName = document.getElementById('professional-name');
const studentName = document.getElementById('student-name');
const logoutButton = document.getElementById('logout-button');
const welcomeUser = document.getElementById('welcome-user');
const loginLink = document.querySelector('.login-button');
const signupLink = document.querySelector('.signup-button');

loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert('Login failed: ' + error.message);
        return;
    }

    // Get user's profile
const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', data.user.id)
    .single();

const name = profile?.full_name ||
    data.user.user_metadata?.full_name ||
    'User';

const accountType = data.user.user_metadata?.account_type || 'student';
loggedInAccountType = accountType;
const studentProjects = document.getElementById('student-projects');
const professionalProjects = document.getElementById('professional-projects');

welcomeUser.textContent = 'Welcome, ' + name + '!';
welcomeUser.hidden = false;

loginLink.hidden = true;
signupLink.hidden = true;
signupSection.hidden = true;
loginSection.hidden = true;

if (accountType === 'professional') {
     studentProjects.hidden = true;
    professionalProjects.hidden = false;
    professionalName.textContent = 'Welcome, ' + name + '!';
    professionalDashboard.hidden = false;
    dashboard.hidden = true;

    alert('Welcome to your Legal Professional Dashboard!');

} else {
    studentProjects.hidden = false;
    professionalProjects.hidden = true;
    studentName.textContent = 'Welcome, ' + name + '!';
    dashboard.hidden = false;
    professionalDashboard.hidden = true;

    alert('Welcome to your Student Dashboard!');
}
mainContent.hidden = true;
logoutButton.hidden = false;
loginForm.reset();

if (profileError) {
    console.log('Profile information:', profileError.message);
}
});

// STUDENT LOGOUT
logoutButton.addEventListener('click', async function () {
    const { error } = await supabase.auth.signOut();

    if (error) {
        alert('Logout failed: ' + error.message);
        return;
    }

    dashboard.hidden = true;
    professionalDashboard.hidden = true;
    signupSection.hidden = false;
    mainContent.hidden = false;
    loginSection.hidden = false;
    welcomeUser.hidden = true;
    loginLink.hidden = false;
    signupLink.hidden = false;
    logoutButton.hidden = true;

    alert('You have successfully logged out.');
});



// PROJECT LIBRARY NAVIGATION

const exploreProjects = document.getElementById('explore-projects');
const professionalExploreProjects = document.getElementById('professional-explore-projects');
console.log('Explore Projects:', exploreProjects);
const projectLibrary = document.getElementById('project-library');
const backToDashboard = document.getElementById('back-to-dashboard');

exploreProjects.addEventListener('click', function () {
    dashboard.hidden = true;
    projectLibrary.hidden = false;
});
professionalExploreProjects.addEventListener('click', function () {
    professionalDashboard.hidden = true;
    projectLibrary.hidden = false;
});

backToDashboard.addEventListener('click', function () {
    projectLibrary.hidden = true;

    if (loggedInAccountType === 'professional') {
        professionalDashboard.hidden = false;
    } else {
        dashboard.hidden = false;
    }
});