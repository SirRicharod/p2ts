/**
 * 🎄 Santa's Workshop - User Management System (C) 2025 De Nittis Massimo i.o. SyntraPXL
 * 
 * This is a simple CRUD application for managing users at Santa's Workshop.
 * It uses bcryptjs for password hashing and connects to a JSON Server REST API.
 * 
 * For educational purposes - demonstrates:
 * - Password hashing with bcrypt
 * - REST API calls (fetch)
 * - TypeScript type checking
 * - Basic CRUD operations
 */

import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import bcrypt from 'bcryptjs';

// ============================================
// TYPE DEFINITIONS
// ============================================

/**
 * User type - represents a user in our system
 */
type User = {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
};

// ============================================
// CONFIGURATION
// ============================================

/** The base URL for our JSON Server API */
const API_URL = 'http://localhost:3000';

/** Variable to store the currently logged in user */
let currentUser: User | null = null;

// ============================================
// DOM ELEMENT REFERENCES
// ============================================

// Get references to our HTML elements
const loginSection = document.getElementById('loginSection') as HTMLElement;
const dashboardSection = document.getElementById('dashboardSection') as HTMLElement;
const loginForm = document.getElementById('loginForm') as HTMLFormElement;
const loginError = document.getElementById('loginError') as HTMLElement;
const logoutBtn = document.getElementById('logoutBtn') as HTMLButtonElement;
const currentUserName = document.getElementById('currentUserName') as HTMLElement;
const currentUserRole = document.getElementById('currentUserRole') as HTMLElement;
const usersTableBody = document.getElementById('usersTableBody') as HTMLTableSectionElement;
const userFormContainer = document.getElementById('userFormContainer') as HTMLElement;
const userForm = document.getElementById('userForm') as HTMLFormElement;
const showAddUserBtn = document.getElementById('showAddUserBtn') as HTMLButtonElement;
const cancelFormBtn = document.getElementById('cancelFormBtn') as HTMLButtonElement;
const formTitle = document.getElementById('formTitle') as HTMLElement;

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetches all users from the REST API
 * @returns Promise containing an array of User objects
 */
const getAllUsers = async (): Promise<User[]> => {
    const response = await fetch(`${API_URL}/users`);
    const users: User[] = await response.json();
    return users;
};

/**
 * Fetches a single user by email
 * @param email - The email address to search for
 * @returns Promise containing an array of matching users
 */
const getUserByEmail = async (email: string): Promise<User[]> => {
    const response = await fetch(`${API_URL}/users?email=${email}`);
    const users: User[] = await response.json();
    return users;
};

/**
 * Creates a new user in the database
 * @param name - The user's name
 * @param email - The user's email
 * @param password - The plain text password (will be hashed)
 * @param role - The user's role
 * @returns Promise containing the created user
 */
const createUser = async (name: string, email: string, password: string, role: string): Promise<User> => {
    // Hash the password before storing it
    // The number 10 is the "salt rounds" - higher = more secure but slower
    const hashedPassword = await bcrypt.hash(password, 10);

    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: hashedPassword,
            role: role
        })
    });

    const newUser: User = await response.json();
    return newUser;
    // Why we return newUser
    // When you create a user via POST request, the JSON Server automatically returns the created object including the auto-generated id.

    // This is useful because:

    // You get the ID - JSON Server assigns a unique ID that you didn't know beforehand
    // Confirmation - You can verify the data was saved correctly
    // Immediate use - You can use the returned user object right away (e.g., display it, add to a list)

};

/**
 * Updates an existing user in the database
 * @param id - The user's ID
 * @param name - The user's name
 * @param email - The user's email
 * @param password - The plain text password (optional - empty string means keep current)
 * @param role - The user's role
 * @param currentPassword - The current hashed password (used if no new password provided)
 * @returns Promise containing the updated user
 */
const updateUser = async (id: string, name: string, email: string, password: string, role: string, currentPassword: string): Promise<User> => {
    // If a new password was provided, hash it. Otherwise, keep the current one.
    let finalPassword = currentPassword;

    if (password !== '') {
        finalPassword = await bcrypt.hash(password, 10);
    }

    const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            name: name,
            email: email,
            password: finalPassword,
            role: role
        })
    });

    const updatedUser: User = await response.json();
    return updatedUser;
};

/**
 * Deletes a user from the database
 * @param id - The ID of the user to delete
 * @returns Promise that resolves when deletion is complete
 */
const deleteUser = async (id: string): Promise<void> => {
    await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE'
    });
};

// ============================================
// PASSWORD FUNCTIONS
// ============================================

/**
 * Validates a plain text password against a hashed password
 * This is how we check if a login password is correct!
 * 
 * @param plainPassword - The password the user typed in
 * @param hashedPassword - The hashed password stored in the database
 * @returns Promise<boolean> - true if passwords match, false otherwise
 */
const validatePassword = async (plainPassword: string, hashedPassword: string): Promise<boolean> => {
    // bcrypt.compare takes the plain password and compares it to the hash
    // It extracts the salt from the hash and uses it to hash the plain password
    // Then it compares the two hashes
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    return isMatch;
};

// ============================================
// UI FUNCTIONS
// ============================================

/**
 * Shows the dashboard and hides the login form
 */
const showDashboard = (): void => {
    loginSection.classList.add('d-none');
    dashboardSection.classList.remove('d-none');
    currentUserName.textContent = currentUser?.name || '';
    currentUserRole.textContent = currentUser?.role || '';
};

/**
 * Shows the login form and hides the dashboard
 */
const showLogin = (): void => {
    loginSection.classList.remove('d-none');
    dashboardSection.classList.add('d-none');
    loginError.classList.add('d-none');
};

/**
 * Displays an error message on the login form
 * @param message - The error message to display
 */
const showLoginError = (message: string): void => {
    loginError.textContent = message;
    loginError.classList.remove('d-none');
};

/**
 * Renders the users table on the dashboard
 * @param users - Array of users to display
 */
const renderUsersTable = (users: User[]): void => {
    let html = '';

    users.forEach((user) => {
        // Get a nice emoji for the role
        let roleEmoji = '🧝';
        if (user.role === 'admin') {
            roleEmoji = '👑';
        } else if (user.role === 'logistics_manager') {
            roleEmoji = '📦';
        }

        html += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${roleEmoji} ${user.role}</td>
                <td>
                    <button class="btn btn-sm btn-warning me-1" onclick="window.editUser('${user.id}', '${user.name}', '${user.email}', '${user.role}', '${user.password}')">✏️ Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="window.confirmDeleteUser('${user.id}', '${user.name}')">🗑️ Delete</button>
                </td>
            </tr>
        `;
    });

    usersTableBody.innerHTML = html;
};

/**
 * Shows the add/edit user form
 * @param isEdit - Whether we're editing (true) or adding (false)
 */
const showUserForm = (isEdit: boolean): void => {
    userFormContainer.classList.remove('d-none');
    formTitle.textContent = isEdit ? '✏️ Edit User' : '➕ Add New User';
};

/**
 * Hides the add/edit user form and clears it
 */
const hideUserForm = (): void => {
    userFormContainer.classList.add('d-none');
    userForm.reset();
    (document.getElementById('userId') as HTMLInputElement).value = '';
};

/**
 * Loads and displays the dashboard data (users)
 */
const loadDashboard = async (): Promise<void> => {
    const users = await getAllUsers();
    renderUsersTable(users);
};

// ============================================
// GLOBAL FUNCTIONS (for onclick handlers)
// ============================================

/**
 * Prepares the form to edit an existing user
 * This function is called from onclick in the HTML
 */
const editUser = (id: string, name: string, email: string, role: string, password: string): void => {
    (document.getElementById('userId') as HTMLInputElement).value = id;
    (document.getElementById('userName') as HTMLInputElement).value = name;
    (document.getElementById('userEmail') as HTMLInputElement).value = email;
    (document.getElementById('userRole') as HTMLSelectElement).value = role;
    (document.getElementById('userPassword') as HTMLInputElement).value = '';

    // Store the current password in a data attribute so we can use it later
    (document.getElementById('userPassword') as HTMLInputElement).dataset.currentPassword = password;

    showUserForm(true);
};

/**
 * Shows a confirmation dialog before deleting a user
 * This function is called from onclick in the HTML
 */
const confirmDeleteUser = async (id: string, name: string): Promise<void> => {
    const confirmed = confirm(`Are you sure you want to remove ${name} from Santa's Workshop?`);

    if (confirmed) {
        await deleteUser(id);
        await loadDashboard();
    }
};

// Attach functions to window so they can be called from onclick in HTML (typescript/vite scoping stuff)
// Why // @ts-ignore?
// The Problem
// TypeScript doesn't know that window has editUser or confirmDeleteUser properties. When you write:

// What // @ts-ignore Does
// It tells TypeScript: "Ignore the error on the next line, I know what I'm doing!"

// @ts-ignore
window.editUser = editUser;
// @ts-ignore
window.confirmDeleteUser = confirmDeleteUser;

// 🎄 In this case, we know attaching to window works, so @ts-ignore is fine!

// The Problem: Module Scope
// When you use Vite with TypeScript, your code runs as a module. This means all your functions are private to that file:

// But your HTML onclick runs in the global scope:
// <button onclick="editUser('1')">Edit</button>
// <!--              ↑ 
//      Browser looks for editUser on the window object
//      But it doesn't exist there! ❌ 
// -->
// so We manually attach the functions to window 😙

// The Alternative: No window Needed
// If you use addEventListener instead of onclick, you don't need window:
// But this requires data-id attributes, which is more complex for beginners.

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Handle login form submission
 */
loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = (document.getElementById('loginEmail') as HTMLInputElement).value;
    const password = (document.getElementById('loginPassword') as HTMLInputElement).value;

    // Find user by email
    const users = await getUserByEmail(email);

    if (users.length === 0) {
        showLoginError('❌ User not found! Check your email address.');
        return;
    }

    const user = users[0];

    // Validate the password using bcrypt
    const isPasswordValid = await validatePassword(password, user.password);

    if (!isPasswordValid) {
        showLoginError('❌ Wrong password! Try again.');
        return;
    }

    // Login successful!
    currentUser = user;

    // Persist login state for index.html to read
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUserName', currentUser.name);
    localStorage.setItem('currentUserRole', currentUser.role);

    // Redirect to the store (index.html) so the user sees authenticated state there
    // Using a redirect keeps the module contexts separate and relies on localStorage
    // so index.html's `main.ts` can read the stored state on load.
    window.location.href = 'index.html';
    return;

    // loadDashboard() is an async function that fetches data from the API. We use await to make sure the data is loaded before continuing.

    // With await vs Without await
    // deleteUser(id);            // Step 1: Start deleting (don't wait)
    // loadDashboard();           // Step 2: Immediately refresh table
    // Result: Table might refresh BEFORE the delete finishes → Deleted user still shows! ❌


    // When to Use await
    // Situation: Use await?
    // Need the result before next step	✅ Yes
    // Order matters	✅ Yes
    // Fire and forget (don't care when it finishes)	❌ No
    // In the code, the order matters - you want to delete first, then show the updated list! 🎄
});

/**
 * Handle logout button click
 */
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    // Clear persisted login state so index.html will show logged-out
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUserName');
    localStorage.removeItem('currentUserRole');

    showLogin();
    loginForm.reset();

    // Using reset() - one line, clears everything
    // loginForm.reset();

    // Manual approach - tedious!
    // (document.getElementById('loginEmail') as HTMLInputElement).value = '';
    // (document.getElementById('loginPassword') as HTMLInputElement).value = '';
    // ... and every other field ...

    // Important: Only HTMLFormElement Has reset()
    // That's why you need the type assertion:
    // const loginForm = document.getElementById('loginForm') as HTMLFormElement;
});

/**
 * Handle show add user button click
 */
showAddUserBtn.addEventListener('click', () => {
    hideUserForm();
    showUserForm(false);
});

/**
 * Handle cancel form button click
 */
cancelFormBtn.addEventListener('click', () => {
    hideUserForm();
});

/**
 * Handle user form submission (add or edit)
 */
userForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const id = (document.getElementById('userId') as HTMLInputElement).value;
    const name = (document.getElementById('userName') as HTMLInputElement).value;
    const email = (document.getElementById('userEmail') as HTMLInputElement).value;
    const password = (document.getElementById('userPassword') as HTMLInputElement).value;
    const role = (document.getElementById('userRole') as HTMLSelectElement).value;

    if (id === '') {
        // Creating a new user
        if (password === '') {
            alert('Password is required for new users!');
            return;
        }
        await createUser(name, email, password, role);
    } else {
        // Updating an existing user
        const currentPassword = (document.getElementById('userPassword') as HTMLInputElement).dataset.currentPassword || '';
        await updateUser(id, name, email, password, role, currentPassword);
    }

    hideUserForm();
    await loadDashboard();
});

// ============================================
// INITIALIZATION
// ============================================

// When the page loads, initialize UI from localStorage (so login persists across pages)
{
    const stored = localStorage.getItem('isLoggedIn') === 'true';
    if (stored) {
        const name = localStorage.getItem('currentUserName') || '';
        const role = localStorage.getItem('currentUserRole') || '';
        // populate UI and load dashboard
        currentUser = {
            id: '',
            name: name,
            email: '',
            password: '',
            role: role
        };
        showDashboard();
        loadDashboard();
    } else {
        showLogin();
    }
}