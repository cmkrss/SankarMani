// Admin Schedule View Functionality

// Admin password (can be changed)
const ADMIN_PASSWORD = 'admin123';

// Check if user is authenticated
function isAuthenticated() {
    return sessionStorage.getItem('admin_authenticated') === 'true';
}

// Authenticate admin
function authenticate(password) {
    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem('admin_authenticated', 'true');
        return true;
    }
    return false;
}

// Logout admin
function logoutAdmin() {
    sessionStorage.removeItem('admin_authenticated');
    window.location.href = 'admin.html';
}

// Get all appointments from localStorage
function loadAllAppointments() {
    const appointments = localStorage.getItem('advocate_appointments');
    return appointments ? JSON.parse(appointments) : [];
}

// Sort appointments by date and time
function sortAppointments(appointments) {
    return appointments.sort((a, b) => {
        const dateA = new Date(a.date + 'T' + a.time);
        const dateB = new Date(b.date + 'T' + b.time);
        return dateA - dateB;
    });
}

// Filter appointments by date range
function filterAppointments(appointments, dateFrom, dateTo) {
    if (!dateFrom && !dateTo) return appointments;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return appointments.filter(apt => {
        const aptDate = new Date(apt.date + 'T00:00:00');
        
        // Only show future appointments by default
        if (!dateFrom && !dateTo) {
            return aptDate >= today;
        }
        
        if (dateFrom) {
            const fromDate = new Date(dateFrom + 'T00:00:00');
            if (aptDate < fromDate) return false;
        }
        
        if (dateTo) {
            const toDate = new Date(dateTo + 'T00:00:00');
            if (aptDate > toDate) return false;
        }
        
        return true;
    });
}

// Format date for display
function formatDateDisplay(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    return date.toLocaleDateString('en-US', options);
}

// Format time for display
function formatTimeDisplay(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Display appointments
function displayAppointments(appointments) {
    const container = document.getElementById('appointmentsContainer');
    if (!container) return;
    
    if (appointments.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">No appointments found.</p>';
        return;
    }
    
    const sortedAppointments = sortAppointments([...appointments]);
    
    container.innerHTML = '';
    
    sortedAppointments.forEach(appointment => {
        const appointmentItem = document.createElement('div');
        appointmentItem.className = 'appointment-item';
        
        const isPast = new Date(appointment.date + 'T' + appointment.time) < new Date();
        const pastClass = isPast ? 'past-appointment' : '';
        
        appointmentItem.innerHTML = `
            <div class="appointment-header ${pastClass}">
                <div>
                    <div class="appointment-date">${formatDateDisplay(appointment.date)}</div>
                    <div class="appointment-time">${formatTimeDisplay(appointment.time)}</div>
                </div>
                <div>
                    <strong>${appointment.visitorName}</strong>
                </div>
            </div>
            <div class="appointment-details">
                <p><strong>Contact Number:</strong> <a href="tel:${appointment.contactNumber}" class="contact-link">${appointment.contactNumber}</a></p>
                <p><strong>Reason:</strong> ${appointment.reason}</p>
                <p><strong>Booking ID:</strong> ${appointment.id}</p>
            </div>
        `;
        
        // Toggle details on click
        appointmentItem.addEventListener('click', function(e) {
            const details = this.querySelector('.appointment-details');
            if (details) {
                details.classList.toggle('show');
            }
        });
        
        container.appendChild(appointmentItem);
    });
}

// Initialize admin page
function initAdminPage() {
    // Check authentication
    if (!isAuthenticated()) {
        const loginSection = document.getElementById('loginSection');
        const scheduleSection = document.getElementById('scheduleSection');
        
        if (loginSection) loginSection.style.display = 'block';
        if (scheduleSection) scheduleSection.style.display = 'none';
        
        // Handle login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const password = document.getElementById('adminPassword').value;
                
                if (authenticate(password)) {
                    if (loginSection) loginSection.style.display = 'none';
                    if (scheduleSection) scheduleSection.style.display = 'block';
                    loadAppointments();
                } else {
                    if (typeof showNotification === 'function') {
                        showNotification('Incorrect password. Please try again.', 'error');
                    } else {
                        alert('Incorrect password. Please try again.');
                    }
                }
            });
        }
    } else {
        // Show schedule section
        const loginSection = document.getElementById('loginSection');
        const scheduleSection = document.getElementById('scheduleSection');
        
        if (loginSection) loginSection.style.display = 'none';
        if (scheduleSection) scheduleSection.style.display = 'block';
        
        loadAppointments();
    }
}

// Load and display appointments
function loadAppointments() {
    const dateFrom = document.getElementById('filterDateFrom') ? document.getElementById('filterDateFrom').value : '';
    const dateTo = document.getElementById('filterDateTo') ? document.getElementById('filterDateTo').value : '';
    
    const allAppointments = loadAllAppointments();
    const filteredAppointments = filterAppointments(allAppointments, dateFrom, dateTo);
    
    displayAppointments(filteredAppointments);
    
    // Update appointment count
    const countElement = document.getElementById('appointmentCount');
    if (countElement) {
        countElement.textContent = filteredAppointments.length;
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initAdminPage();
    
    // Handle filter form
    const filterForm = document.getElementById('filterForm');
    if (filterForm) {
        filterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            loadAppointments();
        });
        
        // Reset filter button
        const resetFilter = document.getElementById('resetFilter');
        if (resetFilter) {
            resetFilter.addEventListener('click', function() {
                const dateFrom = document.getElementById('filterDateFrom');
                const dateTo = document.getElementById('filterDateTo');
                if (dateFrom) dateFrom.value = '';
                if (dateTo) dateTo.value = '';
                loadAppointments();
            });
        }
    }
    
    // Handle logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                logoutAdmin();
            }
        });
    }
    
    // Refresh appointments every 30 seconds
    setInterval(function() {
        if (isAuthenticated()) {
            loadAppointments();
        }
    }, 30000);
});
