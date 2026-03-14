const OrganizerDashboardPage = () => {
    // For mock purposes, just take the first ride in AppState as the "Dashboard" ride
    const ride = AppState.rides[0];
    
    // Mock Riders Data
    const mockRiders = [
        { name: AppState.profile?.fullName || 'You (Organizer)', bike: AppState.profile?.bikeModel || 'Unknown', blood: AppState.profile?.bloodGroup || '-', emergency: AppState.profile?.emergencyContact || '-', status: 'Approved' },
        { name: 'Rahul Sharma', bike: 'Interceptor 650', blood: 'O+', emergency: '9876543210', status: 'Approved' },
        { name: 'Aditi V', bike: 'Duke 390', blood: 'B+', emergency: '9988776655', status: 'Pending' }
    ];

    return `
        ${Header('Organizer <span>Dash</span>', true)}
        <div class="page">
            <div class="card mb-md slide-in-up">
                <h3>${ride.title}</h3>
                <div class="text-sm text-secondary mt-sm">Manager View - ${ride.currentRiders}/${ride.maxRiders} Joined</div>
            </div>
            
            <div class="flex-row gap-sm mb-lg slide-in-up" style="animation-delay: 0.1s">
                <button class="btn btn-primary" style="padding: 10px; font-size: 14px;" onclick="router.navigate('/emergency', { id: '${ride.id}' })">🚨 Safety Screen</button>
                <button class="btn btn-secondary" style="padding: 10px; font-size: 14px;" onclick="alert('Exporting riders to CSV/PDF...')">📥 Export List</button>
            </div>

            <div class="mb-md slide-in-up" style="animation-delay: 0.2s">
                <div class="flex-row justify-between align-center mb-sm">
                    <h3>Rider List</h3>
                    <button class="badge" style="border:none; cursor:pointer;" onclick="alert('Broadcast message sent to all riders.')">Broadcast MSG</button>
                </div>
                
                ${mockRiders.map((r, i) => `
                    <div class="card" style="padding: 12px; margin-bottom: 8px; border-left: 4px solid ${r.status === 'Approved' ? 'var(--success-green)' : 'var(--accent-orange)'}">
                        <div class="flex-row justify-between">
                            <strong>${r.name}</strong>
                            <span class="text-xs badge" style="${r.status === 'Approved' ? 'background: rgba(3,218,198,0.2); color: var(--success-green);' : ''}">${r.status}</span>
                        </div>
                        <div class="text-sm text-secondary mt-xs">${r.bike}</div>
                        
                        ${r.status === 'Pending' ? `
                            <div class="flex-row gap-sm mt-sm">
                                <button class="btn btn-primary" style="padding: 6px; font-size: 12px; height: auto;" onclick="alert('Rider Approved')">Approve</button>
                                <button class="btn btn-secondary" style="padding: 6px; font-size: 12px; height: auto;" onclick="alert('Rider Removed')">Reject</button>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
};

const EmergencyScreenPage = () => {
     // Mock emergency data based on the dashboard mock
    const mockRiders = [
        { name: AppState.profile?.fullName || 'You (Organizer)', bikeNum: AppState.profile?.bikeNumber || 'KA01AB1234', blood: AppState.profile?.bloodGroup || '-', emergency: AppState.profile?.emergencyContact || '-' },
        { name: 'Rahul Sharma', bikeNum: 'KA03XY9876', blood: 'O+', emergency: '9876543210' },
        { name: 'Aditi V', bikeNum: 'MH12PQ4567', blood: 'B+', emergency: '9988776655' }
    ];

    return `
        <header class="app-header" style="background: var(--error-red);">
            <div style="cursor:pointer; color: white;" onclick="window.history.back()">← Back</div>
            <h1 class="header-title" style="color: white;">Emergency Mode</h1>
            <div style="width:24px"></div>
        </header>
        <div class="page" style="padding-top: 24px;">
            <p class="text-center text-sm mb-lg" style="color: var(--error-red); font-weight:bold;">
                QUICK ACCESS EMERGENCY CONTACTS
            </p>
            
            ${mockRiders.map((r, i) => `
                <div class="card mb-sm" style="border: 1px solid var(--error-red);">
                    <div class="flex-row justify-between mb-sm">
                        <h3 style="margin:0">${r.name}</h3>
                        <div class="badge" style="background: var(--error-red); color: white;">${r.blood}</div>
                    </div>
                    <div class="text-sm text-secondary mb-xs">Bike: ${r.bikeNum}</div>
                    <div class="flex-row justify-between mt-sm" style="background: rgba(255,255,255,0.05); padding: 8px; border-radius: 4px;">
                        <span>📞 ${r.emergency}</span>
                        <a href="tel:${r.emergency}" style="color: var(--accent-orange); text-decoration:none; font-weight:bold;">CALL</a>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Register route
if (window.router) {
    window.router.addRoute('/dashboard', OrganizerDashboardPage);
    window.router.addRoute('/emergency', EmergencyScreenPage);
}
