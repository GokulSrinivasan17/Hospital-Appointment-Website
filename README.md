# HealthHub - Online Doctor Appointment System

A modern, responsive website for booking doctor appointments online. Built with HTML, CSS, and JavaScript.

## 📁 Project Files

- **index.html** - Home page with hero section, services, benefits, and testimonials
- **doctors.html** - Browse all doctors with filtering by specialty
- **appointments.html** - Book an appointment with form validation
- **login.html** - Login and registration page
- **dashboard.html** - View and manage appointments (optional)
- **styles.css** - Complete styling for all pages
- **script.js** - JavaScript functionality and form validation

## 🚀 How to Use

### Option 1: Open in Browser (Recommended)
1. Navigate to the folder: `c:\Users\darsh\OneDrive\OfficeMobile\Desktop\Hospital DBMS`
2. Right-click on `index.html` and select **"Open with" → Your Browser**
3. Or simply double-click `index.html`

### Option 2: Using VS Code Live Server
1. Install VS Code Live Server extension
2. Right-click on `index.html` and select **"Open with Live Server"**
3. The website will open at `http://localhost:5500`

## 📋 Page Features

### 1. **Home Page (index.html)**
- Sticky navigation bar with smooth animations
- Hero section with call-to-action button
- Services section with 4 service cards
- Benefits section with checkmark icons
- Testimonials section with 5-star ratings
- Professional footer with contact information

### 2. **Doctors Page (doctors.html)**
- Display all 6 doctors in card format
- Filter doctors by specialty (All, Cardiology, Neurology, Orthopedics, Pediatrics)
- Each card shows:
  - Doctor's name
  - Specialization
  - Years of experience
  - Availability
  - "Book Appointment" button
- Smooth hover animations

### 3. **Appointments Page (appointments.html)**
- Comprehensive booking form with fields:
  - Patient Name (validated)
  - Email Address (email validation)
  - Phone Number (phone validation)
  - Doctor Selection (dropdown)
  - Preferred Date (date picker)
  - Preferred Time (dropdown)
  - Additional Notes (optional)
  - Terms & Conditions checkbox
- Form validation with error messages
- Success confirmation screen with appointment details
- Auto-fills doctor if selected from doctors page

### 4. **Login/Register Page (login.html)**
- Toggle between Login and Signup forms
- Login form with:
  - Email validation
  - Password field with show/hide toggle
  - "Remember me" checkbox
  - Google login button
- Signup form with:
  - Name validation
  - Email validation
  - Password with confirmation
  - Terms & conditions agreement
- Security info boxes
- Form validation with error messages

### 5. **Dashboard Page (dashboard.html)**
- Personalized user greeting
- Sidebar navigation with 4 sections:
  - **Upcoming Appointments** - Shows scheduled appointments with cancel option
  - **Past Appointments** - Shows completed appointments
  - **My Profile** - View user information
  - **Medical Records** - Download medical documents
- Tab-based interface
- View appointment details

## 🎨 Design Features

### Color Scheme
- **Primary Color**: Blue (#007BFF)
- **Secondary Color**: Green (#28A745)
- **Background**: White & Light Gray (#F8F9FA)
- **Text**: Dark Gray (#333333)

### Responsive Design
- **Desktop**: Full layout with all features
- **Tablet**: Adjusted grid layouts, touch-friendly buttons
- **Mobile**: Single-column layout, hamburger menu, optimized typography

### UI Components
- Smooth animations (fade-in, slide, bounce effects)
- Hover effects on cards and buttons
- Form validation with inline error messages
- Success/error message displays
- Loading states
- Gradient backgrounds
- Box shadows for depth
- Smooth transitions (0.3s ease)

### Interactive Features
- Mobile hamburger menu with smooth toggle
- Tab switching with smooth transitions
- Password visibility toggle
- Doctor filtering with active states
- Form validation with real-time feedback
- Responsive navigation bar
- Click-to-book appointments
- Local storage for user data

## 📱 Mobile Features

- **Hamburger Menu**: Collapsible navigation for mobile
- **Touch-Friendly**: Large buttons and form fields
- **Optimized Layout**: Single-column on phones, two-column on tablets
- **Responsive Typography**: Font sizes adjust based on screen size
- **Mobile-First Design**: Optimized for all devices

## 🔧 JavaScript Features

### Form Validation
- Name validation (minimum 3 characters)
- Email validation (RFC email format)
- Phone validation (10+ digits)
- Password confirmation
- Required field validation
- Terms & conditions agreement

### Data Management
- Local storage for user appointments
- Pre-fill doctor selection
- Persist user information
- Session management

### Page Functionality

#### Doctors Page
- Filter doctors by specialty
- Dynamic rendering of doctor cards
- Click to book with pre-filled doctor selection

#### Appointments Page
- Calendar date picker
- Time slot dropdown
- Auto-validation on form submission
- Success animation and confirmation
- Save appointment to local storage

#### Login/Register Page
- Toggle between login and signup
- Password strength validation
- Confirm password matching
- Redirect to dashboard after login

#### Dashboard Page
- Display upcoming and past appointments
- Cancel appointment functionality
- View medical records
- Sidebar tab navigation
- Dynamic content loading

## 🎯 Test Scenarios

### 1. Book an Appointment
1. Click "Book Now" on home page OR go to Doctors page
2. Click "Book Appointment" on any doctor card
3. Fill in the appointment form
4. Click "Book Appointment"
5. See success confirmation

### 2. Test Responsive Design
1. Open website on desktop, tablet, and mobile
2. Test hamburger menu on mobile
3. Verify all elements are properly aligned

### 3. Test Forms
1. Leave fields blank and click submit (should show errors)
2. Enter invalid email and click submit (should show error)
3. Enter short name (less than 3 chars) and click submit (should show error)

### 4. Test Filtering
1. Go to Doctors page
2. Click different specialty filters
3. Verify doctors list updates

### 5. Test Login/Register
1. Click on Login/Register page
2. Switch between Login and Signup forms
3. Try submitting empty forms (should show errors)
4. Fill form correctly and submit (should redirect to dashboard)

### 6. Test Dashboard
1. After login, visit dashboard.html
2. Click on sidebar items to switch tabs
3. View upcoming appointments
4. Try canceling an appointment

## 💾 Data Storage

The website uses **Local Storage** to persist:
- User login information
- Booked appointments
- Selected doctor preferences

No backend server is required - all data is stored in browser's local storage.

## 🖥️ Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ✨ Features Summary

✅ Fully responsive design
✅ Modern UI with smooth animations
✅ Complete form validation
✅ Mobile hamburger menu
✅ Doctor filtering system
✅ Appointment booking with confirmation
✅ User authentication (frontend)
✅ Dashboard with multiple tabs
✅ Medical records section
✅ Appointment management
✅ Professional healthcare color scheme
✅ Icon integration (Font Awesome)
✅ Smooth transitions and hover effects
✅ Local storage for data persistence
✅ No backend required

## 🚀 Next Steps (Optional Enhancements)

1. Add backend API integration for real database
2. Implement email notifications
3. Add payment gateway integration
4. Implement video consultation feature
5. Add prescription management
6. Implement appointment reminders
7. Add review and rating system
8. Implement appointment rescheduling
9. Add SMS notifications
10. Implement doctor availability calendar

---

**Note**: This is a frontend-only application with no database. All data is stored locally in the browser using Local Storage. For production, integrate with a backend database and API.

**Enjoy using HealthHub!** 🏥
