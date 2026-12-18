
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Supabase project details
const SUPABASE_URL = 'https://nvcdxltntltvkzxsbemu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_de-4P-N-A7522syUZbp1ig_5CbyeZUk';

// Connect to Supabase
const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log('Practical Law Lab connected to Supabase!');

// STUDENT SIGNUP
const signupForm = document.getElementById('signup-form');

signupForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const fullName = document.getElementById('full-name').value.trim();
    const university = document.getElementById('university').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: fullName,
                university: university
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

// STUDENT LOGIN
const loginForm = document.getElementById('login-form');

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

    alert('Welcome back to Practical Law Lab! You are logged in.');

    loginForm.reset();

    console.log('Logged-in student:', data.user);
});
