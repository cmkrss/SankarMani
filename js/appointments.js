// Appointment Booking Functionality

// Storage key for appointments
const APPOINTMENTS_STORAGE_KEY = 'advocate_appointments';

// Working hours: 9 AM to 6 PM (30-minute slots)
const WORKING_HOURS = {
    start: 9,
    end: 18,
    slotDuration: 30
};

// Get all appointments from localStorage
function getAllAppointments() {
    const appointments = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    return appointments ? JSON.parse(appointments) : [];
}

// Save appointments to localStorage
function saveAppointments(appointments) {
    localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
}

// Get booked slots for a specific date
function getBookedSlots(date) {
    const appointments = getAllAppointments();
    return appointments
        .filter(apt => apt.date === date)
        .map(apt => apt.time);
}

// Check if a time slot is available
function checkAvailability(date, time) {
    const bookedSlots = getBookedSlots(date);
    return !bookedSlots.includes(time);
}

// Generate available time slots for a date
function generateTimeSlots(date) {
    const slots = [];
    const bookedSlots = getBookedSlots(date);
    const isSaturday = new Date(date + 'T00:00:00').getDay() === 6;
    
    // Regular working hours: 9 AM to 6 PM (30-minute slots)
    for (let hour = WORKING_HOURS.start; hour < WORKING_HOURS.end; hour++) {
        for (let minute = 0; minute < 60; minute += WORKING_HOURS.slotDuration) {
            const timeString = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
            
            // For Saturday, only show 5 PM slot for free consultation
            if (isSaturday) {
                if (timeString === '17:00') {
                    slots.push({
                        time: timeString,
                        available: checkAvailability(date, timeString),
                        isFreeConsultation: true
                    });
                }
            } else {
                slots.push({
                    time: timeString,
                    available: checkAvailability(date, timeString),
                    isFreeConsultation: false
                });
            }
        }
    }
    
    return slots;
}

// Load time slots for selected date
function loadTimeSlots(selectedDate) {
    if (!selectedDate) return;
    
    const timeSlotsContainer = document.getElementById('timeSlots');
    if (!timeSlotsContainer) return;
    
    // Clear existing slots
    timeSlotsContainer.innerHTML = '';
    
    const selectedDateObj = new Date(selectedDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check if date is valid (not past, not Sunday)
    if (selectedDateObj < today) {
        timeSlotsContainer.innerHTML = '<p style="color: var(--error-red);">Please select a future date.</p>';
        return;
    }
    
    if (selectedDateObj.getDay() === 0) {
        timeSlotsContainer.innerHTML = '<p style="color: var(--error-red);">Appointments are not available on Sundays.</p>';
        return;
    }
    
    const slots = generateTimeSlots(selectedDate);
    
    if (slots.length === 0) {
        timeSlotsContainer.innerHTML = '<p style="color: var(--text-light);">No time slots available for this date.</p>';
        return;
    }
    
    slots.forEach(slot => {
        const slotButton = document.createElement('button');
        slotButton.type = 'button';
        slotButton.className = `time-slot ${!slot.available ? 'disabled' : ''}`;
        slotButton.textContent = formatTimeDisplay(slot.time);
        
        if (slot.isFreeConsultation) {
            slotButton.textContent += ' (Free)';
            slotButton.classList.add('free-consultation');
        }
        
        if (slot.available) {
            slotButton.addEventListener('click', function() {
                // Remove previous selection
                document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                // Select this slot
                this.classList.add('selected');
                // Set hidden input value
                const timeInput = document.getElementById('appointmentTime');
                if (timeInput) {
                    timeInput.value = slot.time;
                }
            });
        }
        
        timeSlotsContainer.appendChild(slotButton);
    });
}

// Format time for display (12-hour format)
function formatTimeDisplay(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Book appointment
function bookAppointment(appointmentData) {
    const appointments = getAllAppointments();
    
    // Check if slot is already booked
    if (!checkAvailability(appointmentData.date, appointmentData.time)) {
        return { success: false, message: 'This time slot is already booked. Please select another time.' };
    }
    
    // Create appointment object
    const appointment = {
        id: Date.now(),
        visitorName: appointmentData.visitorName,
        contactNumber: appointmentData.contactNumber,
        reason: appointmentData.reason,
        date: appointmentData.date,
        time: appointmentData.time,
        createdAt: new Date().toISOString()
    };
    
    appointments.push(appointment);
    saveAppointments(appointments);
    
    return { success: true, message: 'Appointment booked successfully!', appointment: appointment };
}

// Initialize appointment form
function initAppointmentForm() {
    const appointmentForm = document.getElementById('appointmentForm');
    const dateInput = document.getElementById('appointmentDate');
    
    if (!appointmentForm || !dateInput) return;
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Load time slots when date is selected
    dateInput.addEventListener('change', function() {
        loadTimeSlots(this.value);
        // Clear time selection
        const timeInput = document.getElementById('appointmentTime');
        if (timeInput) {
            timeInput.value = '';
        }
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    });
    
    // Handle form submission
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (typeof validateForm === 'function' && !validateForm('appointmentForm')) {
            if (typeof showNotification === 'function') {
                showNotification('Please fill in all required fields correctly.', 'error');
            } else {
                alert('Please fill in all required fields correctly.');
            }
            return;
        }
        
        const timeInput = document.getElementById('appointmentTime');
        if (!timeInput || !timeInput.value) {
            if (typeof showNotification === 'function') {
                showNotification('Please select a time slot.', 'error');
            } else {
                alert('Please select a time slot.');
            }
            return;
        }
        
        const formData = {
            visitorName: document.getElementById('visitorName').value.trim(),
            contactNumber: document.getElementById('contactNumber').value.trim(),
            reason: document.getElementById('reason').value.trim(),
            date: dateInput.value,
            time: timeInput.value
        };
        
        const result = bookAppointment(formData);
        
        if (result.success) {
            if (typeof showNotification === 'function') {
                showNotification(result.message, 'success');
            } else {
                alert(result.message);
            }
            // Reset form
            appointmentForm.reset();
            const timeSlotsContainer = document.getElementById('timeSlots');
            if (timeSlotsContainer) {
                timeSlotsContainer.innerHTML = '';
            }
            // Redirect to home or show confirmation
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 2000);
        } else {
            if (typeof showNotification === 'function') {
                showNotification(result.message, 'error');
            } else {
                alert(result.message);
            }
        }
    });
}

// Initialize appointment form on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initAppointmentForm();
    });
} else {
    initAppointmentForm();
}
