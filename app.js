// Global State for the application
const AppState = {
    user: null, // If null, user needs to register
    rides: [
        {
            id: 'r1',
            title: 'Sunday Breakfast Run to Nandi Hills',
            startLocation: 'Hebbal Flyover',
            destination: 'Nandi Hills',
            distance: '120 km',
            date: '2026-03-22',
            startTime: '05:30 AM',
            type: 'Breakfast Ride',
            currentRiders: 12,
            maxRiders: 20,
            organizer: 'Alex M.',
            brandIcons: ['Royal Enfield', 'KTM', 'Triumph']
        },
        {
            id: 'r2',
            title: 'Midnight Coffee Cruise',
            startLocation: 'MG Road',
            destination: 'KIAL Airport Roastery',
            distance: '70 km',
            date: '2026-03-20',
            startTime: '11:00 PM',
            type: 'Casual Ride',
            currentRiders: 5,
            maxRiders: 15,
            organizer: 'Priya S.',
            brandIcons: ['Yamaha', 'Honda']
        }
    ],
    // Mock user profile to be populated on registration
    profile: null
};

// Simple Router
class Router {
    constructor() {
        this.routes = {};
        this.appContainer = document.getElementById('app');
    }

    addRoute(path, renderFunction) {
        this.routes[path] = renderFunction;
    }

    navigate(path, params = {}, historyMode = 'push') {
        if (this.routes[path]) {
            this.appContainer.style.opacity = '0';
            setTimeout(() => {
                if (historyMode === 'push') {
                    window.history.pushState({ path, params }, '', `#${path}`);
                } else if (historyMode === 'replace') {
                    window.history.replaceState({ path, params }, '', `#${path}`);
                }
                this.appContainer.innerHTML = this.routes[path](params);
                this.appContainer.style.opacity = '1';
                
                const event = new CustomEvent('routeChanged', { detail: { path, params } });
                document.dispatchEvent(event);
            }, 100);
        } else {
            console.error("Unknown route:", path);
        }
    }

    init() {
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.path) {
                this.navigate(e.state.path, e.state.params, 'none');
            } else {
                const hash = window.location.hash.replace('#', '') || '/';
                this.navigate(hash, {}, 'none');
            }
        });

        const hash = window.location.hash.replace('#', '') || '/';
        this.navigate(hash, {}, 'replace'); // initial state
    }
}

const router = new Router();
window.router = router;
window.AppState = AppState;

// Components
const Header = (title, showBack = false) => `
    <header class="app-header">
        ${showBack ? '<div style="cursor:pointer;" onclick="window.history.back()">← Back</div>' : '<div></div>'}
        <h1 class="header-title">${title}</h1>
        <div style="width:24px"></div> <!-- Spacer for centering -->
    </header>
`;

const FAB = () => `
    <div class="fab-container">
        <button class="fab" onclick="router.navigate('/post-ride')" title="Post a new ride">
            +
        </button>
    </div>
`;

const RideCard = (ride, index) => `
    <div class="card slide-in-up" style="animation-delay: ${index * 0.1}s">
        <div class="flex-row justify-between" style="margin-bottom: 12px;">
            <div class="badge">${ride.type}</div>
            <div class="text-sm text-secondary">${ride.date}</div>
        </div>
        <h3>${ride.title}</h3>
        
        <div class="flex-col gap-sm mt-md text-sm">
            <div class="flex-row gap-sm">
                <span>📍</span>
                <span class="text-secondary">From:</span>
                <span>${ride.startLocation}</span>
            </div>
            <div class="flex-row gap-sm">
                <span>🏁</span>
                <span class="text-secondary">To:</span>
                <span>${ride.destination}</span>
            </div>
            <div class="flex-row justify-between mt-sm">
                <div class="flex-row gap-sm">
                    <span>⏱</span>
                    <span>${ride.startTime}</span>
                </div>
                <div class="flex-row gap-sm">
                    <span>🛣</span>
                    <span>${ride.distance}</span>
                </div>
            </div>
        </div>
        
        <div class="flex-row justify-between mt-lg align-center">
            <div class="text-sm">
                <span style="color:var(--accent-orange); font-weight:bold;">${ride.currentRiders}</span>
                <span class="text-secondary"> / ${ride.maxRiders} Riders</span>
            </div>
            <div class="flex-row gap-sm">
                <button class="btn btn-secondary" style="width: auto; padding: 8px 12px; font-size: 14px; border-radius: 8px;" onclick="router.navigate('/chat', { id: '${ride.id}' })">
                    💬 Chat
                </button>
                <button class="btn btn-secondary" style="width: auto; padding: 8px 12px; font-size: 14px; border-radius: 8px;" onclick="router.navigate('/dashboard', { id: '${ride.id}' })">
                    ⚙️ Manage
                </button>
                <button class="btn btn-primary" style="width: auto; padding: 8px 16px; font-size: 14px;" onclick="router.navigate('/join-ride', { id: '${ride.id}' })">
                    Join Ride
                </button>
            </div>
        </div>
    </div>
`;

// Pages
const HomePage = () => {
    return `
        ${Header('Ride<span>Tribe</span>')}
        <div class="page">
            <div class="mb-lg">
                <h2 style="font-size: 24px;">Discover Rides</h2>
                <p>Join fellow riders on the next adventure.</p>
            </div>
            
            <div id="ride-feed">
                ${AppState.rides.map((ride, idx) => RideCard(ride, idx)).join('')}
            </div>
            
            ${FAB()}
        </div>
    `;
};

// Define Routes
router.addRoute('/', HomePage);

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Basic CSS for transitions on app container
    document.getElementById('app').style.transition = 'opacity 0.15s ease';
    
    router.init();
    
    // Check if user is registered
    if (!AppState.profile && window.location.hash !== '#/register') {
        // Redirect to /register initially
        setTimeout(() => router.navigate('/register', {}, 'replace'), 0);
    }
});
