// Reservation Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const reservationForm = document.getElementById('reservationForm');
    
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateReservationForm()) {
                // Simulate form submission
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    date: document.getElementById('date').value,
                    time: document.getElementById('time').value,
                    guests: document.getElementById('guests').value,
                    message: document.getElementById('message').value
                };
                
                // Show success message
                showMessage('Reservation submitted successfully! We will contact you shortly to confirm.', 'success');
                
                // Reset form
                reservationForm.reset();
                
                // In real application, send data to server here
                console.log('Reservation Data:', formData);
            }
        });
        
        // Date validation - prevent past dates
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
        
        // Time validation - restaurant hours
        const timeInput = document.getElementById('time');
        if (timeInput) {
            timeInput.addEventListener('change', validateTime);
        }
    }
});

function validateReservationForm() {
    let isValid = true;
    
    // Reset all error messages
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.form-group').forEach(el => el.classList.remove('error'));
    
    // Required fields
    const requiredFields = ['name', 'email', 'phone', 'date', 'time', 'guests'];
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Email validation
    const emailField = document.getElementById('email');
    if (emailField.value && !isValidEmail(emailField.value)) {
        showFieldError(emailField, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation
    const phoneField = document.getElementById('phone');
    if (phoneField.value && !isValidPhone(phoneField.value)) {
        showFieldError(phoneField, 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Guests validation
    const guestsField = document.getElementById('guests');
    if (guestsField.value) {
        const guests = parseInt(guestsField.value);
        if (guests < 1 || guests > 20) {
            showFieldError(guestsField, 'Please enter number of guests between 1 and 20');
            isValid = false;
        }
    }
    
    return isValid;
}

function validateTime() {
    const timeField = document.getElementById('time');
    const selectedTime = timeField.value;
    const restaurantOpen = '11:00';
    const restaurantClose = '23:00';
    
    if (selectedTime < restaurantOpen || selectedTime > restaurantClose) {
        showFieldError(timeField, 'We are open from 11:00 AM to 11:00 PM');
        return false;
    }
    
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = '#c0392b';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '5px';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) existingMessage.remove();
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    messageElement.style.padding = '15px';
    messageElement.style.borderRadius = '5px';
    messageElement.style.marginTop = '20px';
    messageElement.style.textAlign = 'center';
    messageElement.style.fontWeight = '500';
    
    if (type === 'success') {
        messageElement.style.backgroundColor = '#d4edda';
        messageElement.style.color = '#155724';
        messageElement.style.border = '1px solid #c3e6cb';
    } else {
        messageElement.style.backgroundColor = '#f8d7da';
        messageElement.style.color = '#721c24';
        messageElement.style.border = '1px solid #f5c6cb';
    }
    
    // Insert message after form
    const form = document.getElementById('reservationForm');
    form.parentNode.insertBefore(messageElement, form.nextSibling);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[-\s()]/g, ''));
}

// Add CSS for error states
const style = document.createElement('style');
style.textContent = `
    .form-group.error input,
    .form-group.error select,
    .form-group.error textarea {
        border-color: #c0392b !important;
    }
`;
document.head.appendChild(style);