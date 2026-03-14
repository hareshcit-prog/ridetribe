const RideChatPage = (params) => {
    // For mock purposes, get ride by ID or default to first
    const ride = AppState.rides.find(r => r.id === params?.id) || AppState.rides[0];
    
    // Mock Chat Messages
    window.mockMessages = window.mockMessages || [
        { sender: 'Alex M.', role: 'Organizer', text: 'Hey everyone, please ensure your bikes are fueled up before arriving at the start point.', time: '10:30 AM', isSelf: false },
        { sender: 'Priya S.', role: 'Rider', text: 'Will do! What time is the briefing?', time: '10:45 AM', isSelf: false },
        { sender: 'Alex M.', role: 'Organizer', text: 'Briefing is at 5:15 AM sharp.', time: '10:50 AM', isSelf: false }
    ];

    const renderMessages = () => {
        return window.mockMessages.map(m => `
            <div class="mb-md flex-col ${m.isSelf ? 'align-end' : 'align-start'} slide-in-up" auto-scroll="true">
                ${!m.isSelf ? `<div class="text-xs mb-xs"><span style="color:var(--accent-orange); font-weight:bold;">${m.sender}</span> ${m.role === 'Organizer' ? '<span class="badge ml-2" style="font-size:10px; padding: 2px 6px;">ORG</span>' : ''}</div>` : ''}
                <div style="background: ${m.isSelf ? 'var(--accent-orange)' : 'var(--bg-card)'}; color: ${m.isSelf ? 'white' : 'var(--text-primary)'}; padding: 10px 16px; border-radius: 16px; border-bottom-right-radius: ${m.isSelf ? '4px' : '16px'}; border-bottom-left-radius: ${!m.isSelf ? '4px' : '16px'}; max-width: 80%;">
                    ${m.text}
                </div>
                <div class="text-xs text-secondary mt-xs" style="opacity:0.7;">${m.time}</div>
            </div>
        `).join('');
    };

    // Need a special layout that takes up the full screen minus header and input
    setTimeout(() => {
        const chatContainer = document.getElementById('chatMessages');
        if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 100);

    return `
        <header class="app-header">
            <div style="cursor:pointer;" onclick="window.history.back()">← Back</div>
            <div class="flex-col align-center">
                <h1 class="header-title" style="font-size:16px;">${ride.title}</h1>
                <div class="text-xs text-secondary">Chat Room (${ride.currentRiders} riders)</div>
            </div>
            <div style="width:40px; text-align:right;" title="Share Location" onclick="alert('Live location sharing activated')">📍</div>
        </header>

        <div style="display: flex; flex-direction: column; height: calc(100vh - 65px);">
            <!-- Messages Area -->
            <div id="chatMessages" style="flex: 1; overflow-y: auto; padding: 16px; scroll-behavior: smooth;">
                ${renderMessages()}
            </div>

            <!-- Input Area -->
            <form style="padding: 12px 16px; background: var(--bg-card); display:flex; gap: 8px; align-items: center; border-top: 1px solid rgba(255,255,255,0.05);" onsubmit="sendMessage(event)">
                <input type="text" id="chatInput" placeholder="Message group..." style="flex: 1; padding: 12px 16px; border-radius: 24px; border: none; background: rgba(255,255,255,0.05); color: white; outline:none;">
                <button type="submit" class="fab" style="position:static; width: 44px; height: 44px; min-width: 44px; transform:none; box-shadow:none;">
                    ➤
                </button>
            </form>
        </div>
    `;
};

window.sendMessage = (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;
    
    // Create new message
    const msg = {
        sender: AppState.profile?.fullName || 'You',
        role: 'Rider',
        text: text,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        isSelf: true
    };
    
    window.mockMessages.push(msg);
    input.value = '';
    
    // Cheap re-render of just the chat messages
    const container = document.getElementById('chatMessages');
    const msgHTML = `
        <div class="mb-md flex-col align-end slide-in-right">
            <div style="background: var(--accent-orange); color: white; padding: 10px 16px; border-radius: 16px; border-bottom-right-radius: 4px; max-width: 80%;">
                ${msg.text}
            </div>
            <div class="text-xs text-secondary mt-xs" style="opacity:0.7;">${msg.time}</div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', msgHTML);
    container.scrollTop = container.scrollHeight;
};

// Register route
if (window.router) {
    window.router.addRoute('/chat', RideChatPage);
}
