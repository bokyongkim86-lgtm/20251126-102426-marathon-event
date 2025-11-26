document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const messageDiv = document.getElementById('message');
    const countDiv = document.getElementById('registrationCount');

    // Load registration count
    loadRegistrationCount();

    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            category: document.getElementById('category').value
        };

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                showMessage('Registration successful! Thank you for joining Seoul Marathon 2025.', 'success');
                form.reset();
                loadRegistrationCount();
            } else {
                showMessage(data.error || 'Registration failed. Please try again.', 'error');
            }
        } catch (error) {
            showMessage('Network error. Please try again later.', 'error');
        }
    });

    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = `message ${type}`;

        setTimeout(() => {
            messageDiv.style.display = 'none';
            messageDiv.className = 'message';
        }, 5000);
    }

    async function loadRegistrationCount() {
        try {
            const response = await fetch('/api/registrations');
            const data = await response.json();
            countDiv.textContent = `${data.count} Runners Registered`;
        } catch (error) {
            countDiv.textContent = 'Loading...';
        }
    }

    // Refresh count every 30 seconds
    setInterval(loadRegistrationCount, 30000);
});
