const RegisterPage = () => {
    return `
        ${Header('Create <span>Profile</span>')}
        <div class="page">
            <div class="mb-lg">
                <p>Welcome to RideTribe. Please create your rider profile to join and post rides.</p>
            </div>
            
            <form id="registerForm" onsubmit="handleRegistration(event)">
                <div class="card slide-in-up" style="animation-delay: 0.1s">
                    <h3 class="mb-md">Personal Details</h3>
                    ${window.Components.Input({ label: 'Full Name', id: 'fullName', required: true })}
                    ${window.Components.Input({ label: 'Email', id: 'email', type: 'email', required: true })}
                    ${window.Components.Input({ label: 'Phone Number', id: 'phone', type: 'tel', required: true })}
                    ${window.Components.Select({ 
                        label: 'Blood Group', 
                        id: 'bloodGroup', 
                        options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
                        required: true 
                    })}
                    ${window.Components.Input({ label: 'Emergency Contact Number', id: 'emergencyContact', type: 'tel', required: true })}
                    ${window.Components.Input({ label: 'Home Address', id: 'address', required: true })}
                </div>

                <div class="card slide-in-up mt-md" style="animation-delay: 0.2s">
                    <h3 class="mb-md">Motorcycle Details</h3>
                    ${window.Components.BrandSelect({ id: 'bikeBrand', label: 'Bike Brand' })}
                    ${window.Components.Input({ label: 'Bike Model', id: 'bikeModel', required: true })}
                    ${window.Components.Input({ label: 'Bike Number Plate', id: 'bikeNumber', required: true })}
                </div>

                <div class="card slide-in-up mt-md" style="animation-delay: 0.3s">
                    <h3 class="mb-md">Riding Profile (Optional)</h3>
                    ${window.Components.Input({ label: 'Riding Group', id: 'ridingGroup' })}
                    ${window.Components.Input({ label: 'Years of Experience', id: 'experience', type: 'number' })}
                    ${window.Components.Select({
                        label: 'Riding Style',
                        id: 'ridingStyle',
                        options: ['Touring', 'Casual', 'Track', 'Off-Road']
                    })}
                    ${window.Components.Input({ label: 'Instagram Profile URL', id: 'instagram' })}
                </div>

                <div class="mt-lg slide-in-up" style="animation-delay: 0.4s">
                    <button type="submit" class="btn btn-primary">Create Profile</button>
                </div>
            </form>
        </div>
    `;
};

window.handleRegistration = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const profile = Object.fromEntries(formData.entries());
    
    // Save to global state (mock DB)
    AppState.profile = profile;
    
    // In a real app we'd save this to localStorage or a backend:
    // localStorage.setItem('ridetribe_profile', JSON.stringify(profile));
    
    // Redirect to home
    router.navigate('/', {}, 'replace');
};

// Register the route (Assuming router is globally accessible)
if (window.router) {
    window.router.addRoute('/register', RegisterPage);
}
