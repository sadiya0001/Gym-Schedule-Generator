// Generator page functionality

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    // Pre-fill form with user data if available
    if (user.age) document.getElementById('age').value = user.age;
    if (user.gender) document.getElementById('gender').value = user.gender;
    if (user.experienceLevel) document.getElementById('experienceLevel').value = user.experienceLevel;

    // Handle logout
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('user');
        window.location.href = '/index.html';
    });

    // Handle form submission
    document.getElementById('generatorForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const errorDiv = document.getElementById('errorMessage');
        const successDiv = document.getElementById('successMessage');
        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';

        // Collect form data
        const formData = {
            userId: user.userId,
            age: parseInt(document.getElementById('age').value),
            gender: document.getElementById('gender').value,
            goal: document.getElementById('goal').value,
            availableDays: parseInt(document.getElementById('availableDays').value),
            availableTime: parseInt(document.getElementById('availableTime').value),
            experienceLevel: document.getElementById('experienceLevel').value
        };

        // Validation
        if (!formData.goal) {
            errorDiv.textContent = 'Please select a fitness goal';
            errorDiv.style.display = 'block';
            return;
        }

        if (!formData.availableDays) {
            errorDiv.textContent = 'Please select available days per week';
            errorDiv.style.display = 'block';
            return;
        }

        if (!formData.availableTime) {
            errorDiv.textContent = 'Please select time per session';
            errorDiv.style.display = 'block';
            return;
        }

        if (!formData.experienceLevel) {
            errorDiv.textContent = 'Please select your experience level';
            errorDiv.style.display = 'block';
            return;
        }

        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Generating...';
        submitBtn.disabled = true;

        try {
            const response = await fetch('/schedules/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                successDiv.textContent = 'Workout plan generated successfully! Redirecting...';
                successDiv.style.display = 'block';
                
                // Redirect to plan page after 2 seconds
                setTimeout(() => {
                    window.location.href = '/plan.html';
                }, 2000);
            } else {
                errorDiv.textContent = data.error || 'Failed to generate workout plan';
                errorDiv.style.display = 'block';
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        } catch (error) {
            console.error('Error:', error);
            errorDiv.textContent = 'An error occurred. Please try again.';
            errorDiv.style.display = 'block';
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

    // Add goal description helper
    const goalSelect = document.getElementById('goal');
    goalSelect.addEventListener('change', (e) => {
        const goal = e.target.value;
        let description = '';

        switch(goal) {
            case 'Muscle Gain':
                description = 'Focus on hypertrophy with Push/Pull/Legs split and progressive overload';
                break;
            case 'Fat Loss':
                description = 'High-intensity circuit training and metabolic conditioning';
                break;
            case 'Strength':
                description = 'Heavy compound lifts with low reps for maximum strength gains';
                break;
            case 'Endurance':
                description = 'High repetition training with cardiovascular conditioning';
                break;
        }

        // Add or update description
        let descElement = document.querySelector('.goal-description');
        if (!descElement && description) {
            descElement = document.createElement('small');
            descElement.className = 'goal-description';
            descElement.style.display = 'block';
            descElement.style.marginTop = '0.5rem';
            descElement.style.color = 'var(--primary)';
            descElement.style.fontWeight = '600';
            goalSelect.parentElement.appendChild(descElement);
        }
        if (descElement) {
            descElement.textContent = description;
        }
    });
});