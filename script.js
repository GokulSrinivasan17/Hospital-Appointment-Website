/* ==================== API Configuration ==================== */
const API_URL = 'http://localhost:3000/api';

/* ==================== Dummy Data (for static pages) ==================== */
const doctors = [
    {
        id: 1,
        name: 'Dr. Rajesh Kumar',
        specialty: 'Cardiology',
        experience: '12 years',
        availability: 'Mon-Fri, 9AM-5PM',
        category: 'cardiology'
    },
    {
        id: 2,
        name: 'Dr. Priya Sharma',
        specialty: 'Neurology',
        experience: '10 years',
        availability: 'Tue-Sat, 10AM-6PM',
        category: 'neurology'
    },
    {
        id: 3,
        name: 'Dr. Arjun Patel',
        specialty: 'Orthopedics',
        experience: '15 years',
        availability: 'Mon-Thu, 8AM-4PM',
        category: 'orthopedics'
    },
    {
        id: 4,
        name: 'Dr. Neha Singh',
        specialty: 'Pediatrics',
        experience: '8 years',
        availability: 'Mon-Fri, 9AM-5PM',
        category: 'pediatrics'
    },
    {
        id: 5,
        name: 'Dr. Vikram Desai',
        specialty: 'Cardiology',
        experience: '18 years',
        availability: 'Wed-Sun, 11AM-7PM',
        category: 'cardiology'
    },
    {
        id: 6,
        name: 'Dr. Anjali Gupta',
        specialty: 'Dermatology',
        experience: '9 years',
        availability: 'Mon-Sat, 10AM-6PM',
        category: 'dermatology'
    }
];

/* ==================== Navigation (Mobile Menu) ==================== */
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializePage();
    updateNavBar();
});

function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

function updateNavBar() {
    const token = localStorage.getItem('authToken');
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Add user info/logout button to navbar if logged in
    const navMenu = document.querySelector('.nav-menu');
    if (token && navMenu) {
        const existingUserItem = navMenu.querySelector('.user-menu-item');
        if (!existingUserItem) {
            const userItem = document.createElement('li');
            userItem.className = 'nav-item user-menu-item';
            userItem.innerHTML = `
                <div class="user-menu">
                    <span>${user.name || 'User'}</span>
                    <button class="btn-logout" onclick="handleLogout()">Logout</button>
                </div>
            `;
            navMenu.appendChild(userItem);
        }
    }
}

function handleLogout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    alert('Logged out successfully');
    window.location.href = 'index.html';
}

function getAuthToken() {
    return localStorage.getItem('authToken');
}

function initializePage() {
    // Determine which page we're on and initialize accordingly
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (currentPage === 'doctors.html' || currentPage.includes('doctors')) {
        initializeDoctorsPage();
    } else if (currentPage === 'appointments.html' || currentPage.includes('appointments')) {
        initializeAppointmentsPage();
    } else if (currentPage === 'login.html' || currentPage.includes('login')) {
        initializeAuthPage();
    } else if (currentPage === 'dashboard.html' || currentPage.includes('dashboard')) {
        initializeDashboardPage();
    }
}

/* ==================== Doctors Page ==================== */
function initializeDoctorsPage() {
    const doctorsGrid = document.getElementById('doctorsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (doctorsGrid) {
        renderDoctors('all');
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter and render
            const category = this.getAttribute('data-filter');
            renderDoctors(category);
        });
    });
}

function renderDoctors(category) {
    const doctorsGrid = document.getElementById('doctorsGrid');
    if (!doctorsGrid) return;

    const filteredDoctors = category === 'all'
        ? doctors
        : doctors.filter(doc => doc.category === category);

    doctorsGrid.innerHTML = filteredDoctors.map(doctor => `
        <div class="doctor-card">
            <div class="doctor-image">
                <i class="fas fa-user-md"></i>
            </div>
            <div class="doctor-info">
                <h3 class="doctor-name">${doctor.name}</h3>
                <p class="doctor-specialty">${doctor.specialty}</p>
                <div class="doctor-details">
                    <p><i class="fas fa-star"></i> ${doctor.experience}</p>
                    <p><i class="fas fa-clock"></i> ${doctor.availability}</p>
                </div>
                <button class="btn btn-primary" onclick="bookDoctor('${doctor.name}', '${doctor.specialty}')">
                    Book Appointment
                </button>
            </div>
        </div>
    `).join('');
}

function bookDoctor(doctorName, specialty) {
    // Check if user is logged in
    const token = getAuthToken();
    if (!token) {
        alert('Please login first to book an appointment.');
        window.location.href = 'login.html';
        return;
    }
    
    // Store doctor info and redirect
    localStorage.setItem('selectedDoctor', JSON.stringify({ name: doctorName, specialty: specialty }));
    window.location.href = 'appointments.html';
}

/* ==================== Appointments Page ==================== */
function initializeAppointmentsPage() {
    // Check if user is logged in
    const token = getAuthToken();
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const loginRequiredMessage = document.getElementById('loginRequiredMessage');
    const appointmentFormContainer = document.getElementById('appointmentFormContainer');
    const form = document.getElementById('appointmentForm');

    if (!token || !currentUser.id) {
        // User is not logged in - show login message, hide form
        if (loginRequiredMessage) {
            loginRequiredMessage.style.display = 'block';
        }
        if (appointmentFormContainer) {
            appointmentFormContainer.style.display = 'none';
        }
        return;
    }

    // User is logged in - show form, hide login message
    if (loginRequiredMessage) {
        loginRequiredMessage.style.display = 'none';
    }
    if (appointmentFormContainer) {
        appointmentFormContainer.style.display = 'block';
    }

    if (form) {
        // Pre-fill doctor if coming from doctors page
        const selectedDoctor = localStorage.getItem('selectedDoctor');
        if (selectedDoctor) {
            const doctor = JSON.parse(selectedDoctor);
            document.getElementById('doctor').value = `${doctor.name} - ${doctor.specialty}`;
            localStorage.removeItem('selectedDoctor');
        }

        form.addEventListener('submit', handleAppointmentSubmit);

        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('appointmentDate').setAttribute('min', today);
    }
}

async function handleAppointmentSubmit(e) {
    e.preventDefault();

    // Clear previous errors
    clearErrorMessages();

    // Get form data
    const doctorFull = document.getElementById('doctor').value;
    const [doctorName, specialty] = doctorFull.split(' - ');

    const formData = {
        doctor_name: doctorName || 'Not specified',
        specialty: specialty || 'Not specified',
        appointment_date: document.getElementById('appointmentDate').value,
        appointment_time: document.getElementById('appointmentTime').value,
        patient_name: document.getElementById('patientName').value,
        patient_email: document.getElementById('email').value,
        patient_phone: document.getElementById('phone').value,
        reason: document.getElementById('message')?.value || ''
    };

    // Validate form
    if (!validateAppointmentForm(formData)) {
        return;
    }

    try {
        const token = getAuthToken();
        const response = await fetch(`${API_URL}/appointments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            showError('appointmentError', data.error || 'Failed to book appointment');
            return;
        }

        showAppointmentSuccess(formData, data.appointment);
    } catch (error) {
        console.error('Appointment booking error:', error);
        showError('appointmentError', 'Network error. Please try again.');
    }
}

function validateAppointmentForm(data) {
    let isValid = true;

    // Name validation
    if (!data.patient_name || data.patient_name.trim().length < 3) {
        showError('nameError', 'Please enter a valid name (at least 3 characters)');
        isValid = false;
    }

    // Email validation
    if (!isValidEmail(data.patient_email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // Phone validation
    if (!isValidPhone(data.patient_phone)) {
        showError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }

    // Doctor validation
    if (!data.doctor_name || data.doctor_name === 'Not specified') {
        showError('doctorError', 'Please select a doctor');
        isValid = false;
    }

    // Date validation
    if (!data.appointment_date) {
        showError('dateError', 'Please select an appointment date');
        isValid = false;
    }

    // Time validation
    if (!data.appointment_time) {
        showError('timeError', 'Please select an appointment time');
        isValid = false;
    }

    return isValid;
}

function showAppointmentSuccess(data, appointment) {
    const form = document.getElementById('appointmentForm');
    const successMessage = document.getElementById('successMessage');
    const appointmentDetails = document.getElementById('appointmentDetails');

    // Hide form, show success message
    form.style.display = 'none';
    successMessage.style.display = 'block';

    // Populate appointment details
    const dateObj = new Date(data.appointment_date);
    const formattedDate = dateObj.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    appointmentDetails.innerHTML = `
        <p><strong>Doctor:</strong> ${data.doctor_name}</p>
        <p><strong>Specialty:</strong> ${data.specialty}</p>
        <p><strong>Date:</strong> ${formattedDate}</p>
        <p><strong>Time:</strong> ${data.appointment_time}</p>
        <p><strong>Confirmation Email:</strong> ${data.patient_email}</p>
    `;

    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
}

/* ==================== Authentication Page ==================== */
function initializeAuthPage() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');

    if (switchToSignup) {
        switchToSignup.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('loginBox').style.display = 'none';
            document.getElementById('signupBox').style.display = 'block';
        });
    }

    if (switchToLogin) {
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('loginBox').style.display = 'block';
            document.getElementById('signupBox').style.display = 'none';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

async function handleLogin(e) {
    e.preventDefault();
    clearErrorMessages();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Validate
    if (!isValidEmail(email)) {
        showError('loginEmailError', 'Please enter a valid email');
        return;
    }

    if (password.length < 6) {
        showError('loginPasswordError', 'Password must be at least 6 characters');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            showError('loginEmailError', data.error || 'Login failed');
            return;
        }

        // Save token and user info
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));

        alert('Login successful! Redirecting to dashboard...');
        window.location.href = 'dashboard.html';
    } catch (error) {
        console.error('Login error:', error);
        showError('loginEmailError', 'Network error. Please try again.');
    }
}

async function handleSignup(e) {
    e.preventDefault();
    clearErrorMessages();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;

    let isValid = true;

    // Name validation
    if (!name || name.trim().length < 3) {
        showError('signupNameError', 'Please enter a valid name');
        isValid = false;
    }

    // Email validation
    if (!isValidEmail(email)) {
        showError('signupEmailError', 'Please enter a valid email');
        isValid = false;
    }

    // Password validation
    if (password.length < 6) {
        showError('signupPasswordError', 'Password must be at least 6 characters');
        isValid = false;
    }

    // Confirm password
    if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }

    // Terms agreement
    if (!agreeTerms) {
        showError('agreeTermsError', 'You must agree to the terms');
        isValid = false;
    }

    if (!isValid) return;

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password, phone: '' })
        });

        const data = await response.json();

        if (!response.ok) {
            showError('signupEmailError', data.error || 'Registration failed');
            return;
        }

        // Save token and user info
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));

        alert('Account created successfully! Redirecting to dashboard...');
        window.location.href = 'dashboard.html';
    } catch (error) {
        console.error('Registration error:', error);
        showError('signupEmailError', 'Network error. Please try again.');
    }
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = event.target;

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        icon.title = 'Hide password';
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        icon.title = 'Show password';
    }
}

/* ==================== Dashboard Page ==================== */
function initializeDashboardPage() {
    // Check if user is logged in
    const token = getAuthToken();
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const tabContents = document.querySelectorAll('.tab-content');

    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{"name": "User"}');
    const userName = document.getElementById('userName');
    if (userName) {
        userName.textContent = currentUser.name;
    }

    // Load appointments
    loadUpcomingAppointments();
    loadPastAppointments();

    // Tab switching
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');

            // Update active sidebar item
            sidebarItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');

            // Update active tab
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tab + 'Tab').classList.add('active');
        });
    });
}

async function loadUpcomingAppointments() {
    const container = document.getElementById('upcomingAppointments');
    if (!container) return;

    try {
        const token = getAuthToken();
        const response = await fetch(`${API_URL}/appointments`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const appointments = await response.json();
        const upcomingApts = appointments.filter(apt => apt.status !== 'completed' && apt.status !== 'cancelled');

        if (upcomingApts.length === 0) {
            container.innerHTML = '<p>No upcoming appointments. <a href="appointments.html">Book now</a></p>';
            return;
        }

        container.innerHTML = upcomingApts.map(apt => `
            <div class="appointment-item">
                <div class="appointment-detail">
                    <h4>${apt.doctor_name}</h4>
                    <p><strong>Specialty:</strong> ${apt.specialty}</p>
                    <p><strong>Date & Time:</strong> ${new Date(apt.appointment_date).toLocaleDateString()} at ${apt.appointment_time}</p>
                </div>
                <div>
                    <span class="appointment-status status-upcoming">${apt.status}</span>
                    <button class="btn btn-sm btn-outline" onclick="cancelAppointment(${apt.id})">Cancel</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading appointments:', error);
        container.innerHTML = '<p>Error loading appointments</p>';
    }
}

async function loadPastAppointments() {
    const container = document.getElementById('pastAppointments');
    if (!container) return;

    try {
        const token = getAuthToken();
        const response = await fetch(`${API_URL}/appointments`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const appointments = await response.json();
        const pastApts = appointments.filter(apt => apt.status === 'completed' || apt.status === 'cancelled');

        if (pastApts.length === 0) {
            container.innerHTML = '<p>No past appointments</p>';
            return;
        }

        container.innerHTML = pastApts.map(apt => `
            <div class="appointment-item">
                <div class="appointment-detail">
                    <h4>${apt.doctor_name}</h4>
                    <p><strong>Specialty:</strong> ${apt.specialty}</p>
                    <p><strong>Date & Time:</strong> ${new Date(apt.appointment_date).toLocaleDateString()} at ${apt.appointment_time}</p>
                </div>
                <div>
                    <span class="appointment-status status-${apt.status}">${apt.status}</span>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading past appointments:', error);
        container.innerHTML = '<p>Error loading appointments</p>';
    }
}

async function cancelAppointment(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        try {
            const token = getAuthToken();
            const response = await fetch(`${API_URL}/appointments/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                alert('Appointment cancelled successfully');
                loadUpcomingAppointments();
                loadPastAppointments();
            } else {
                alert('Failed to cancel appointment');
            }
        } catch (error) {
            console.error('Error cancelling appointment:', error);
            alert('Error cancelling appointment');
        }
    }
}

function viewPrescription(id) {
    alert('Prescription for appointment #' + id + ' is not available yet.');
}

/* ==================== Utility Functions ==================== */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');

        // Add error styling to input if it exists
        const inputId = elementId.replace('Error', '');
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.classList.add('input-error');
        }
    }
}

function clearErrorMessages() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
        el.classList.remove('show');
    });

    document.querySelectorAll('input, select, textarea').forEach(el => {
        el.classList.remove('input-error');
    });
}

/* ==================== Smooth Scrolling for Links ==================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
