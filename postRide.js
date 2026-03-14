const PostRidePage = () => {
    return `
        ${Header('Post a <span>Ride</span>', true)}
        <div class="page">
            <form id="postRideForm" onsubmit="handlePostRide(event)">
                <div class="card slide-in-up">
                    <h3 class="mb-md">Ride Details</h3>
                    ${window.Components.Input({ label: 'Ride Title', id: 'rideTitle', required: true })}
                    <div class="flex-row gap-sm">
                        <div style="flex:1">${window.Components.Input({ label: 'Starting Point', id: 'startLocation', required: true })}</div>
                        <div style="flex:1">${window.Components.Input({ label: 'Destination', id: 'destination', required: true })}</div>
                    </div>
                    ${window.Components.Input({ label: 'Total Distance (Round Trip)', id: 'distance', placeholder: 'e.g., 150 km', required: true })}
                    
                    <div class="flex-row gap-sm">
                        <div style="flex:1">${window.Components.Input({ label: 'Date', id: 'date', type: 'date', required: true })}</div>
                        <div style="flex:1">${window.Components.Input({ label: 'Start Time', id: 'startTime', type: 'time', required: true })}</div>
                    </div>
                    ${window.Components.Input({ label: 'Return Time', id: 'returnTime', type: 'time' })}
                    
                    ${window.Components.Select({
                        label: 'Ride Type',
                        id: 'rideType',
                        options: ['Breakfast Ride', 'Casual Ride', 'Long Ride', 'Stay Ride', 'Sponsored Event', 'Charity Ride', 'Track Day'],
                        required: true
                    })}
                </div>

                <div class="card slide-in-up mt-md" style="animation-delay: 0.1s">
                    <h3 class="mb-md flex-row justify-between">
                        <span>Description</span>
                        <button type="button" class="badge" style="border:none; cursor:pointer;" onclick="enhanceWithGemini()">
                            ✨ Gemini Enhance
                        </button>
                    </h3>
                    <div class="form-group">
                        <textarea id="description" name="description" class="form-input" rows="4" placeholder="Tell riders about the plan, pacing, and stops..." required></textarea>
                    </div>
                    
                    <div id="geminiSuggestions" style="display:none; margin-top: 10px; padding: 12px; border-radius: 8px; border: 1px solid var(--accent-orange); background: rgba(255,107,0,0.05);">
                        <div class="text-sm font-bold mb-sm" style="color: var(--accent-orange)">✨ AI Suggestions</div>
                        <div id="geminiContent" class="text-sm text-secondary">Loading...</div>
                    </div>

                    ${window.Components.Input({ label: 'Max Riders', id: 'maxRiders', type: 'number', value: '15' })}
                    
                    <div class="form-group mt-md">
                        <label class="form-label" style="display:flex; align-items:center; gap:8px;">
                            <input type="checkbox" id="isPaid" name="isPaid" onchange="document.getElementById('priceField').style.display = this.checked ? 'block' : 'none'">
                            Paid Ride / Event?
                        </label>
                    </div>
                    <div id="priceField" style="display:none;">
                        ${window.Components.Input({ label: 'Price per Rider', id: 'price', placeholder: '₹' })}
                    </div>
                </div>

                <div class="mt-lg slide-in-up" style="animation-delay: 0.2s">
                    <button type="submit" class="btn btn-primary">Publish Ride</button>
                </div>
            </form>
        </div>
    `;
};

window.enhanceWithGemini = async () => {
    const title = document.getElementById('rideTitle').value;
    const dest = document.getElementById('destination').value;
    const type = document.getElementById('rideType').value;
    
    if(!title || !dest) {
        alert("Please enter at least Title and Destination to get suggestions!");
        return;
    }

    // Since this is a static site without a backend, we prompt the user for their key.
    // In a production app, this call would be routed through a backend to hide the key.
    let apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey) {
        apiKey = prompt("Please enter your Gemini API Key to use AI suggestions. It will be saved in your browser's local storage.");
        if (!apiKey) return;
        localStorage.setItem('gemini_api_key', apiKey);
    }

    const suggestionBox = document.getElementById('geminiSuggestions');
    const content = document.getElementById('geminiContent');
    
    suggestionBox.style.display = 'block';
    content.innerHTML = '<span style="animation: pulse 1s infinite alternate;">Analyzing route and generating suggestions via Gemini...</span>';
    
    const promptText = `I am organizing a motorcycle ride called "${title}" going to "${dest}". It is a "${type}". Write an engaging, short paragraph (under 4 sentences) describing the ride. Mention that gear is mandatory and advise on pacing or fuel stops.`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: promptText }]
                }]
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        const genText = data.candidates[0].content.parts[0].text;
        
        window.tempGeminiDesc = genText;
        
        // Use a standard string concatenation to avoid template literal escaping issues inside another template literal in the main script block
        content.innerHTML = 
            '<strong>Generated Description:</strong><br>' +
            '<em style="color:var(--text-primary); font-size:13px; display:block; margin: 8px 0;">"' + genText.replace(/\\n/g, '<br>') + '"</em>' +
            '<button type="button" class="btn btn-secondary" style="padding: 6px 12px; font-size:12px;" onclick="applyGeminiText()">Apply to Description</button> ' +
            '<button type="button" class="btn btn-secondary" style="padding: 6px 12px; font-size:12px; border:none; color:var(--text-secondary);" onclick="localStorage.removeItem(\\\'gemini_api_key\\\'); alert(\\\'Key cleared!\\\');">Clear API Key</button>';
        
    } catch (err) {
        content.innerHTML = '<span style="color: var(--error-red);">Error: ' + err.message + '. Please check your API key.</span>' +
        '<br><button type="button" class="btn" style="font-size:12px; padding:4px;" onclick="localStorage.removeItem(\\\'gemini_api_key\\\');">Reset API Key</button>';
    }
};

window.applyGeminiText = () => {
    if(window.tempGeminiDesc) {
        document.getElementById('description').value = window.tempGeminiDesc;
        document.getElementById('geminiSuggestions').style.display = 'none';
    }
};

window.handlePostRide = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const ride = Object.fromEntries(formData.entries());
    
    // Create new ride object
    const newRide = {
        id: 'r' + Date.now(),
        title: ride.rideTitle,
        startLocation: ride.startLocation,
        destination: ride.destination,
        distance: ride.distance,
        date: ride.date,
        startTime: ride.startTime,
        type: ride.rideType,
        currentRiders: 1, // Organizer is default rider
        maxRiders: ride.maxRiders || 20,
        organizer: AppState.profile?.fullName || 'Anonymous',
        brandIcons: [AppState.profile?.bikeBrand || 'Other']
    };
    
    // Add to global state
    AppState.rides.unshift(newRide);
    
    // Redirect to home
    router.navigate('/', {}, 'replace');
};

// Register route
if (window.router) {
    window.router.addRoute('/post-ride', PostRidePage);
}
