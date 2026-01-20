// Service Request Functionality

// Storage key for service requests
const SERVICES_STORAGE_KEY = 'advocate_services';

// Get all service requests from localStorage
function getAllServiceRequests() {
    const services = localStorage.getItem(SERVICES_STORAGE_KEY);
    return services ? JSON.parse(services) : [];
}

// Save service requests to localStorage
function saveServiceRequests(services) {
    localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(services));
}

// Submit service request
function submitServiceRequest(serviceData) {
    const services = getAllServiceRequests();
    
    const serviceRequest = {
        id: Date.now(),
        serviceType: serviceData.serviceType,
        clientName: serviceData.clientName,
        contactNumber: serviceData.contactNumber,
        description: serviceData.description,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    services.push(serviceRequest);
    saveServiceRequests(services);
    
    return { success: true, message: 'Service request submitted successfully!', request: serviceRequest };
}

// Validate service form
function validateServiceForm() {
    const form = document.getElementById('serviceForm');
    if (!form) return false;
    
    // Check if at least one service type is selected
    const serviceTypes = form.querySelectorAll('input[name="serviceType"]:checked');
    if (serviceTypes.length === 0) {
        if (typeof showNotification === 'function') {
            showNotification('Please select at least one service type.', 'error');
        } else {
            alert('Please select at least one service type.');
        }
        return false;
    }
    
    // Validate required fields
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    });
    
    // Validate phone number
    const phoneField = form.querySelector('input[type="tel"]');
    if (phoneField && phoneField.value) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phoneField.value.replace(/\D/g, ''))) {
            isValid = false;
            phoneField.classList.add('error');
            if (typeof showNotification === 'function') {
                showNotification('Please enter a valid 10-digit phone number.', 'error');
            } else {
                alert('Please enter a valid 10-digit phone number.');
            }
        }
    }
    
    return isValid;
}

// Initialize service form
function initServiceForm() {
    const serviceForm = document.getElementById('serviceForm');
    
    if (!serviceForm) return;
    
    serviceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateServiceForm()) {
            return;
        }
        
        // Get selected service types
        const selectedServices = Array.from(
            document.querySelectorAll('input[name="serviceType"]:checked')
        ).map(checkbox => checkbox.value);
        
        const formData = {
            serviceType: selectedServices,
            clientName: document.getElementById('clientName').value.trim(),
            contactNumber: document.getElementById('clientPhone').value.trim(),
            description: document.getElementById('serviceDescription').value.trim()
        };
        
        const result = submitServiceRequest(formData);
        
        if (result.success) {
            if (typeof showNotification === 'function') {
                showNotification(result.message, 'success');
            } else {
                alert(result.message);
            }
            // Reset form
            serviceForm.reset();
            // Redirect to home or show confirmation
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 2000);
        } else {
            if (typeof showNotification === 'function') {
                showNotification('Failed to submit service request. Please try again.', 'error');
            } else {
                alert('Failed to submit service request. Please try again.');
            }
        }
    });
}

// Initialize service form on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initServiceForm();
    });
} else {
    initServiceForm();
}
