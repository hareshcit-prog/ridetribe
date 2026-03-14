const JoinRidePage = (params) => {
    const ride = AppState.rides.find(r => r.id === params?.id);
    
    if (!ride) {
        return `<div class="page text-center mt-lg">Ride not found! <button class="btn btn-secondary mt-md" onclick="router.navigate('/')">Go Back</button></div>`;
    }

    const { profile } = AppState;

    return `
        ${Header('Join <span>Ride</span>', true)}
        <div class="page">
            <div class="card slide-in-up" style="background: var(--accent-orange); color: white; margin-bottom: 24px;">
                <h3>${ride.title}</h3>
                <div class="text-sm mt-sm" style="color: rgba(255,255,255,0.8)">
                    📍 ${ride.startLocation} ➔ ${ride.destination}<br>
                    🗓 ${ride.date} at ${ride.startTime}
                </div>
            </div>

            <form id="joinRideForm" onsubmit="handleJoinRide(event, '${ride.id}')">
                <div class="card slide-in-up" style="animation-delay: 0.1s">
                    <h3 class="mb-md">Confirm Rider Details</h3>
                    <p class="text-sm text-secondary mb-md">These details will be shared with the ride organizer for safety reasons.</p>
                    
                    ${window.Components.Input({ label: 'Full Name', id: 'joinName', value: profile?.fullName || '', required: true })}
                    ${window.Components.Input({ label: 'Emergency Contact', id: 'joinEmergency', type: 'tel', value: profile?.emergencyContact || '', required: true })}
                    
                    <div class="flex-row gap-sm">
                        <div style="flex:1">
                            ${window.Components.Select({ 
                                label: 'Blood Group', 
                                id: 'joinBlood', 
                                options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
                                required: true 
                            })}
                        </div>
                        <div style="flex:2">
                            ${window.Components.Input({ label: 'Bike Number Plate', id: 'joinBikeNumber', value: profile?.bikeNumber || '', required: true })}
                        </div>
                    </div>
                    
                    <div style="display:none;" id="selectBloodGroupScript">
                        ${profile?.bloodGroup ? `<script>setTimeout(() => { document.getElementById('joinBlood').value = '${profile.bloodGroup}'; }, 0);</script>` : ''}
                    </div>
                </div>

                <div class="mt-lg slide-in-up" style="animation-delay: 0.2s">
                    <button type="submit" class="btn btn-primary">Confirm Participation</button>
                </div>
            </form>
        </div>
    `;
};

window.handleJoinRide = (e, rideId) => {
    e.preventDefault();
    
    // Find the ride and increment rider count to simulate joining
    const rideIndex = AppState.rides.findIndex(r => r.id === rideId);
    if (rideIndex !== -1) {
        AppState.rides[rideIndex].currentRiders++;
        // If the brand isn't already there, we can push it
        if(AppState.profile?.bikeBrand && !AppState.rides[rideIndex].brandIcons.includes(AppState.profile.bikeBrand)){
            AppState.rides[rideIndex].brandIcons.push(AppState.profile.bikeBrand);
        }
    }
    
    // Redirect to home or dashboard
    alert("Successfully joined the ride!");
    router.navigate('/', {}, 'replace');
};

// Register route
if (window.router) {
    window.router.addRoute('/join-ride', JoinRidePage);
}
