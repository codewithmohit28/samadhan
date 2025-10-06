// --- DATA AND STATE MANAGEMENT ---
let currentPage = 'landing';
let isLoggedIn = false; // Simulated login state
const userName = "Employee [PWR-456]";

const unifiedTickets = [
    { id: 'SOLMAN-5001', title: 'SAP Login Lock (AI Escalate)', status: 'In Progress', assigned: 'R. Sharma', source: 'Solman', urgency: 'High', lastUpdate: '10:15 AM' },
    { id: 'GLPI-8874', title: 'Printer Malfunction (3rd Floor)', status: 'Assigned', assigned: 'K. Patel', source: 'GLPI', urgency: 'Medium', lastUpdate: 'Yesterday' },
    { id: 'EMAIL-9021', title: 'New Monitor Request', status: 'Pending Approval', assigned: 'M. Singh', source: 'GLPI', urgency: 'Low', lastUpdate: '2 days ago' },
];

let chatLog = [];
const knowledgeArticles = {
    'vpn': {
        title: 'Guide: Configure VPN Access',
        content: '<h3>Step 1: Download the Client</h3><p>Ensure you have the latest VPN client installed from the Software Center.</p><h3>Step 2: Enter Credentials</h3><p>Use your standard Windows login (PWR\\username) and password.</p><h3>Step 3: Troubleshooting</h3><p>If connection fails, run the Network Diagnostic Tool linked on the main dashboard.</p><p class="mt-4 p-2 bg-gray-100 rounded-lg">***AI Note: This step often resolves 90% of connectivity issues.***</p>',
    },
    'password': {
        title: 'Instant Password Reset Protocol',
        content: '<h3>Use the Self-Service Portal (Recommended)</h3><p>Navigate to the dedicated **Password Reset** link on the dashboard. This is the fastest method, bypassing the service desk.</p><h3>If Portal Fails</h3><p>Contact the service desk immediately via chat. The AI will initiate a manual reset and track the temporary password securely.</p>'
    },
    'search': {
        title: 'Knowledge Base Search',
        content: 'Use the search bar above to find technical guides and FAQs. Popular topics include Printer Troubleshooting, Email Setup, and SAP Access Rights.',
    }
};

// --- NAVIGATION AND VIEW RENDERING ---

function updateNavBar() {
    const navLinks = document.getElementById('nav-links');
    const navActions = document.getElementById('nav-actions');

    if (isLoggedIn) {
        // Logged In State (Dashboard Navigation)
        navLinks.innerHTML = `
            <a href="#" onclick="navigate('dashboard')" class="nav-link text-gray-700 hover:text-gray-900">Dashboard</a>
            <a href="#" onclick="navigate('kb', 'search')" class="nav-link text-gray-700 hover:text-gray-900">Knowledge Base</a>
            <a href="#" onclick="navigate('status')" class="nav-link text-gray-700 hover:text-gray-900">System Statuses</a>
            <a href="#" onclick="navigate('form')" class="nav-link text-gray-700 hover:text-gray-900">New Ticket</a>
        `;
        navActions.innerHTML = `
            <button onclick="navigate('tickets')" class="py-2 px-4 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition duration-150 text-sm">
                My Tickets
            </button>
            <button onclick="navigate('chat')" class="py-2 px-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-black transition duration-150 shadow-md text-sm">
                <i class="fas fa-robot mr-1"></i> Start Chat
            </button>
            <button onclick="simulateLogout()" class="py-2 px-4 text-gray-700 hover:text-red-500 transition duration-150 text-sm">
                Log out
            </button>
        `;
    } else {
        // Logged Out State (Landing Page Navigation)
        navLinks.innerHTML = `
            <a href="#" onclick="navigate('landing')" class="nav-link text-gray-700 hover:text-gray-900">Home</a>
            <a href="#" onclick="navigate('kb', 'search')" class="nav-link text-gray-700 hover:text-gray-900">Features</a>
            <a href="#" onclick="navigate('status')" class="nav-link text-gray-700 hover:text-gray-900">Status Check</a>
        `;
        navActions.innerHTML = `
            <button onclick="simulateLogin()" class="py-2 px-4 bg-transparent text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition duration-150 text-sm">
                Log in
            </button>
            <button onclick="simulateLogin()" class="py-2 px-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-black transition duration-150 shadow-md text-sm">
                Sign Up
            </button>
        `;
    }
}

function navigate(page, param = null) {
    if (!isLoggedIn && page !== 'landing' && page !== 'kb' && page !== 'status') {
        showToast("Please log in or sign up to access the full dashboard!");
        page = 'landing';
    }
    currentPage = page;
    renderView(param);
}

function renderView(param) {
    const container = document.getElementById('app-container');
    container.innerHTML = '';
    
    switch (currentPage) {
        case 'landing':
            container.innerHTML = renderLandingPage();
            break;
        case 'dashboard':
            container.innerHTML = renderDashboard();
            break;
        case 'chat':
            container.innerHTML = renderChatInterface();
            initializeChat();
            break;
        case 'tickets':
            container.innerHTML = renderTicketsView();
            break;
        case 'form':
            container.innerHTML = renderNewTicketForm();
            break;
        case 'kb':
            container.innerHTML = renderKnowledgeBase(param);
            break;
        case 'status':
            container.innerHTML = renderSystemStatuses();
            break;
        default:
            container.innerHTML = renderLandingPage();
    }
}

// --- SIMULATED LOGIN/LOGOUT ---
function simulateLogin() {
    isLoggedIn = true;
    updateNavBar();
    showToast(`Welcome back, ${userName}! Redirecting to Dashboard.`);
    navigate('dashboard');
}

function simulateLogout() {
    isLoggedIn = false;
    updateNavBar();
    showToast("You have been logged out.");
    navigate('landing');
}

// --- VIEW TEMPLATES ---

function renderLandingPage() {
    return `
        <div class="space-y-16">
            <!-- Hero Section -->
            <div class="py-16 md:py-24 bg-white card shadow-xl">
                <div class="max-w-4xl mx-auto text-center">
                    <h1 class="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Samadhan: Your <span class="text-red-600">Unified</span> IT Resolution Platform
                    </h1>
                    <p class="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                        Stop navigating fragmented systems. Samadhan uses **AI** to instantly classify, route, and resolve your IT issues in one place.
                    </p>
                    <div class="mt-8 flex justify-center space-x-4">
                        <button onclick="simulateLogin()" class="py-3 px-8 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition duration-150 shadow-lg">
                            Get Started (Login)
                        </button>
                        <button onclick="navigate('kb', 'search')" class="py-3 px-8 bg-gray-100 text-gray-900 font-bold rounded-xl hover:bg-gray-200 transition duration-150">
                            Explore Features
                        </button>
                    </div>
                </div>
            </div>

            <!-- Features Section -->
            <div class="pb-16">
                <h2 class="text-3xl font-extrabold text-gray-900 text-center mb-10">Why Samadhan?</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    <!-- Feature 1: Unified Hub -->
                    <div class="card p-6 text-center">
                        <i class="fas fa-sitemap text-4xl text-gray-900 mb-4"></i>
                        <h3 class="text-xl font-bold text-gray-900">Unified Ingestion</h3>
                        <p class="text-gray-600 mt-2">Consolidates tickets from GLPI, Solman, and Email into one single queue.</p>
                    </div>

                    <!-- Feature 2: AI Automation -->
                    <div class="card p-6 text-center">
                        <i class="fas fa-robot text-4xl text-gray-900 mb-4"></i>
                        <h3 class="text-xl font-bold text-gray-900">Instant AI Resolution</h3>
                        <p class="text-gray-600 mt-2">AI chatbots resolve common issues (e.g., password resets) without human waiting time.</p>
                    </div>

                    <!-- Feature 3: Intelligent Routing -->
                    <div class="card p-6 text-center">
                        <i class="fas fa-route text-4xl text-gray-900 mb-4"></i>
                        <h3 class="text-xl font-bold text-gray-900">Intelligent Routing</h3>
                        <p class="text-gray-600 mt-2">NLP classifies your query and assigns it to the exact correct human team instantly.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderDashboard() {
    const openTicketsCount = unifiedTickets.filter(t => t.status !== 'Resolved' && t.status !== 'Closed').length;
    
    return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            
            <!-- My Status Card - New Monochrome Style -->
            <div class="lg:col-span-1 space-y-4 order-last lg:order-first">
                
                <!-- Alerts Card -->
                <div class="card bg-white p-6 border-l-4 border-red-500">
                    <h3 class="font-bold text-gray-900 flex items-center mb-2">
                        <span class="status-dot bg-red-500 mr-2"></span> CRITICAL ALERT
                    </h3>
                    <p class="text-sm text-gray-700">
                        **ERP (SAP) System Slowdown** reported. IT is investigating. Expect delays.
                    </p>
                </div>
                
                <!-- Tracking Card -->
                <div class="card bg-white p-6">
                    <h3 class="font-bold text-gray-900 flex items-center mb-2">
                        <i class="fas fa-ticket-alt mr-2 text-gray-700"></i> Active Tickets
                    </h3>
                    <div class="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">${openTicketsCount}</div>
                    <p class="text-sm text-gray-600 mb-4">Awaiting resolution across Solman and GLPI.</p>
                    <button onclick="navigate('tickets')" class="w-full py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition duration-150">
                        View Unified Tracking List
                    </button>
                </div>
            </div>


            <!-- Central Action Card -->
            <div class="lg:col-span-2 card bg-white p-6 sm:p-8 space-y-6 order-first lg:order-last">
                <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Need Help? Get Instant Resolution.</h2>
                <p class="text-gray-600 text-lg">Use the AI Assistant for the fastest support. It handles most issues immediately.</p>
                
                <!-- Primary Action Button -->
                <button onclick="navigate('chat')" class="btn-primary w-full md:w-auto px-10 py-4 bg-gray-900 text-white font-extrabold text-xl rounded-xl hover:bg-black transition duration-150 shadow-lg shadow-gray-400">
                    <i class="fas fa-robot mr-2"></i> Start Chat
                </button>
                
                <div class="pt-4 border-t border-gray-200">
                    <p class="text-sm text-gray-500">
                        Or, for detailed requests: 
                        <button onclick="navigate('form')" class="text-gray-900 font-semibold hover:underline">Create New Ticket Manually</button>
                    </p>
                </div>
            </div>

        </div>

        <!-- Quick Actions / Knowledge Base -->
        <div class="mt-8 card bg-white p-6 space-y-4">
            <h3 class="text-xl font-bold text-gray-800 border-b pb-2 mb-4">Quick Self-Service & Resources</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div onclick="navigate('kb', 'password')" class="p-4 bg-white text-gray-900 border border-gray-300 rounded-xl flex flex-col items-center hover:bg-gray-100 cursor-pointer transition duration-150">
                    <i class="fas fa-key text-3xl mb-1"></i>
                    <span class="text-sm font-semibold text-center mt-2">Password Reset</span>
                </div>
                <div onclick="navigate('kb', 'vpn')" class="p-4 bg-white text-gray-900 border border-gray-300 rounded-xl flex flex-col items-center hover:bg-gray-100 cursor-pointer transition duration-150">
                    <i class="fas fa-wifi text-3xl mb-1"></i>
                    <span class="text-sm font-semibold text-center mt-2">Configure VPN</span>
                </div>
                <div onclick="navigate('kb', 'search')" class="p-4 bg-white text-gray-900 border border-gray-300 rounded-xl flex flex-col items-center hover:bg-gray-100 cursor-pointer transition duration-150">
                    <i class="fas fa-book-open text-3xl mb-1"></i>
                    <span class="text-sm font-semibold text-center mt-2">Knowledge Base</span>
                </div>
                <div onclick="navigate('status')" class="p-4 bg-white text-gray-900 border border-gray-300 rounded-xl flex flex-col items-center hover:bg-gray-100 cursor-pointer transition duration-150">
                    <i class="fas fa-sitemap text-3xl mb-1"></i>
                    <span class="text-sm font-semibold text-center mt-2">System Statuses</span>
                </div>
            </div>
        </div>
    `;
}

function renderChatInterface() {
    return `
        <div class="flex flex-col lg:flex-row h-[70vh] space-y-6 lg:space-y-0 lg:space-x-6">
            <!-- Chat Window (Left) -->
            <div class="lg:w-2/3 w-full card bg-white flex flex-col p-4">
                <div class="flex-none pb-2 border-b mb-4">
                    <h3 class="text-xl font-bold text-gray-900">Samadhan AI Assistant</h3>
                    <p class="text-sm text-gray-600">I can classify your issue, offer instant solutions, or route your ticket correctly.</p>
                </div>
                
                <!-- Chat Log -->
                <div id="chat-log" class="flex-grow overflow-y-auto space-y-4 p-2 mb-4 bg-gray-50 rounded-lg">
                    <!-- Chat messages will be appended here -->
                </div>
                
                <!-- Input Area -->
                <div class="flex-none flex space-x-2">
                    <input type="text" id="chat-input" placeholder="Type your issue here..." class="flex-grow p-3 border border-gray-300 rounded-xl focus:ring-gray-500 focus:border-gray-500">
                    <button onclick="processChatInput()" class="btn-primary flex-none px-4 sm:px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-black transition duration-150">
                        Send
                    </button>
                </div>
            </div>

            <!-- Side Panel / Actions (Right) -->
            <div class="lg:w-1/3 w-full space-y-6 flex flex-col">
                <button onclick="navigate('dashboard')" class="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition duration-150">
                    <i class="fas fa-arrow-left mr-2"></i> Back to Dashboard
                </button>
                
                <div class="card bg-white p-6 flex-grow">
                    <h3 class="text-lg font-bold text-gray-900 mb-4 border-b pb-2">AI Routing Status</h3>
                    <div id="ai-status" class="space-y-3 text-sm">
                        <p><span class="font-semibold text-gray-500">Classification:</span> <span class="text-gray-700 font-medium">Pending...</span></p>
                        <p><span class="font-semibold text-gray-500">Routing:</span> <span class="text-gray-700">Awaiting Query...</span></p>
                        <p><span class="font-semibold text-gray-500">New Ticket ID:</span> <span class="text-gray-700">N/A</span></p>
                        <p><span class="font-semibold text-gray-500">Action:</span> <span class="text-gray-700">Ready for chat.</span></p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderTicketsView() {
    const getStatusColor = (status) => {
        if (status === 'In Progress') return 'bg-yellow-50 text-yellow-800';
        if (status === 'Assigned') return 'bg-gray-200 text-gray-800';
        if (status === 'Pending Approval') return 'bg-gray-300 text-gray-900';
        if (status === 'New') return 'bg-red-50 text-red-700';
        if (status === 'Closed') return 'bg-gray-100 text-gray-500';
        return 'bg-gray-100 text-gray-800';
    };

    const ticketsHtml = unifiedTickets.map(ticket => `
        <tr class="border-b hover:bg-gray-50 transition duration-150">
            <td class="p-4 text-sm font-semibold text-gray-900">${ticket.id}</td>
            <td class="p-4 text-sm text-gray-700">${ticket.title}</td>
            <td class="p-4 text-center">
                <span class="px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}">
                    ${ticket.status}
                </span>
            </td>
            <td class="p-4 text-sm text-gray-700">${ticket.assigned}</td>
            <td class="p-4 text-sm font-medium text-gray-700">${ticket.source}</td>
            <td class="p-4 text-sm text-gray-500">${ticket.lastUpdate}</td>
            <td class="p-4">
                <button class="text-sm text-gray-900 font-medium hover:underline">Details</button>
            </td>
        </tr>
    `).join('');

    return `
        <div class="space-y-6">
            <div class="flex justify-between items-center pb-2 border-b">
                <h2 class="text-xl sm:text-2xl font-bold text-gray-900">Unified Ticket Tracking (Samadhan)</h2>
                <button onclick="navigate('dashboard')" class="text-gray-900 hover:underline text-sm sm:text-base">
                    <i class="fas fa-arrow-left mr-1"></i> Back to Dashboard
                </button>
            </div>

            <div class="card bg-white overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-100">
                        <tr>
                            <th class="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Ticket ID</th>
                            <th class="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Title</th>
                            <th class="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                            <th class="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Assigned To</th>
                            <th class="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Source System</th>
                            <th class="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Last Update</th>
                            <th class="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${ticketsHtml}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderNewTicketForm() {
    // Simple mock form data
    const categories = ['Network Access', 'SAP/ERP Error', 'Hardware (Desktop/Printer)', 'Software Request', 'Email/Outlook'];
    
    return `
        <div class="max-w-3xl mx-auto space-y-6">
            <div class="flex justify-between items-center pb-2 border-b">
                <h2 class="text-xl sm:text-2xl font-bold text-gray-900">Create New Structured Ticket</h2>
                <button onclick="navigate('dashboard')" class="text-gray-900 hover:underline text-sm sm:text-base">
                    <i class="fas fa-arrow-left mr-1"></i> Back to Dashboard
                </button>
            </div>

            <div class="card bg-white p-6 sm:p-8 space-y-6">
                <div class="space-y-2">
                    <label for="form-title" class="block text-sm font-bold text-gray-700">Ticket Title</label>
                    <input type="text" id="form-title" placeholder="e.g., Printer is offline on 3rd floor" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-gray-500 focus:border-gray-500">
                </div>

                <div class="space-y-2">
                    <label for="form-category" class="block text-sm font-bold text-gray-700">Category (AI Suggestion)</label>
                    <select id="form-category" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-gray-500 focus:border-gray-500">
                        <option value="" disabled selected>Select or wait for AI Suggestion...</option>
                        ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                </div>

                <div class="space-y-2">
                    <label for="form-description" class="block text-sm font-bold text-gray-700">Detailed Description and Location</label>
                    <textarea id="form-description" rows="5" placeholder="Include location, asset tag, and specific error messages." class="w-full p-3 border border-gray-300 rounded-lg focus:ring-gray-500 focus:border-gray-500"></textarea>
                </div>

                <div class="space-y-2">
                    <label for="form-attachment" class="block text-sm font-bold text-gray-700">Attachments (Screenshots/Logs)</label>
                    <input type="file" id="form-attachment" class="w-full p-3 border border-gray-300 rounded-lg">
                </div>

                <button onclick="simulateFormSubmission()" class="btn-primary w-full py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition duration-150 shadow-lg">
                    <i class="fas fa-paper-plane mr-2"></i> Submit Ticket (Unified Ingestion)
                </button>
                
                <div id="form-feedback" class="text-sm text-green-700 font-semibold hidden p-3 bg-green-50 rounded-lg border border-green-200"></div>
            </div>
        </div>
    `;
}

function renderKnowledgeBase(articleKey) {
    const article = knowledgeArticles[articleKey] || knowledgeArticles['search'];
    
    return `
        <div class="max-w-4xl mx-auto space-y-6">
            <div class="flex justify-between items-center pb-2 border-b">
                <h2 class="text-xl sm:text-2xl font-bold text-gray-900">Knowledge Base: ${article.title}</h2>
                <button onclick="navigate('dashboard')" class="text-gray-900 hover:underline text-sm sm:text-base">
                    <i class="fas fa-arrow-left mr-1"></i> Back to Dashboard
                </button>
            </div>

            <div class="card bg-white p-6 sm:p-8 space-y-4">
                <div class="flex items-center space-x-3 mb-4">
                    <input type="text" placeholder="Search for articles (e.g., 'Email setup')" class="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-gray-500 focus:border-gray-500">
                    <button class="bg-gray-900 text-white p-3 rounded-lg hover:bg-black"><i class="fas fa-search"></i></button>
                </div>

                <h3 class="text-2xl font-semibold text-gray-900">${article.title}</h3>
                <div class="prose max-w-none text-gray-700 leading-relaxed space-y-4">
                    ${article.content}
                    <div class="mt-6 pt-4 border-t border-gray-200">
                        <p class="font-semibold text-sm text-gray-900">Was this article helpful?</p>
                        <button class="text-gray-900 mr-3 hover:text-green-600"><i class="far fa-thumbs-up"></i> Yes</button>
                        <button class="text-gray-900 hover:text-red-600"><i class="far fa-thumbs-down"></i> No</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderSystemStatuses() {
    const systems = [
        { name: 'SAP Solution Manager (Solman)', status: 'Operational', color: 'green', icon: 'fa-check-circle', details: 'All core modules functioning normally.' },
        { name: 'GLPI Ticketing System', status: 'Operational', color: 'green', icon: 'fa-check-circle', details: 'Ticket ingestion and routing running normally.' },
        { name: 'External Email Gateway', status: 'Degraded Performance', color: 'yellow', icon: 'fa-minus-circle', details: 'External emails experiencing a 5-minute delay due to high traffic.' },
        { name: 'Office 365 / Exchange Server', status: 'Operational', color: 'green', icon: 'fa-check-circle', details: 'No known issues.' },
        { name: 'VPN Gateway Access', status: 'Maintenance Window', color: 'red', icon: 'fa-times-circle', details: 'Scheduled maintenance from 11 PM to 1 AM. Access will be intermittent.' },
    ];

    const getStatusClasses = (color) => {
        if (color === 'green') return 'bg-white text-green-700 border-l-4 border-green-500';
        if (color === 'yellow') return 'bg-white text-yellow-700 border-l-4 border-yellow-500';
        if (color === 'red') return 'bg-white text-red-700 border-l-4 border-red-500';
        return 'bg-white text-gray-700 border-l-4 border-gray-500';
    };

    const statusHtml = systems.map(sys => `
        <div class="p-4 border rounded-xl ${getStatusClasses(sys.color)} card shadow-none">
            <div class="flex justify-between items-center">
                <span class="font-semibold text-base text-gray-900">${sys.name}</span>
                <span class="flex items-center font-bold text-sm">
                    <i class="fas ${sys.icon} mr-2"></i> ${sys.status}
                </span>
            </div>
            <p class="text-xs mt-2 text-gray-600">${sys.details}</p>
        </div>
    `).join('');

    return `
        <div class="max-w-4xl mx-auto space-y-6">
            <div class="flex justify-between items-center pb-2 border-b">
                <h2 class="text-xl sm:text-2xl font-bold text-gray-900">Real-Time System Health Status</h2>
                <button onclick="navigate('dashboard')" class="text-gray-900 hover:underline text-sm sm:text-base">
                    <i class="fas fa-arrow-left mr-1"></i> Back to Dashboard
                </button>
            </div>

            <div class="space-y-4">
                <p class="text-sm text-gray-600">This page reflects the current operational status of key IT services. Please check here before raising a ticket for known outages.</p>
                ${statusHtml}
                <p class="text-xs text-gray-500 pt-4 border-t mt-4">Last Updated: ${new Date().toLocaleTimeString()}</p>
            </div>
        </div>
    `;
}


// --- CHAT LOGIC (Kept functional logic, updated styles) ---

function initializeChat() {
    chatLog = [];
    appendChat('ai', `Hello ${userName}! I'm your Samadhan AI Assistant. How can I help you today? Please describe your issue clearly.`);
}

function appendChat(speaker, message) {
    chatLog.push({ speaker, message });
    const log = document.getElementById('chat-log');
    if (!log) return;

    const bubbleClass = speaker === 'ai' ? 'chat-bubble-ai' : 'chat-bubble-user ml-auto';
    const alignment = speaker === 'ai' ? 'justify-start' : 'justify-end';
    
    const newEntry = document.createElement('div');
    newEntry.className = `flex ${alignment}`;
    newEntry.innerHTML = `
        <div class="max-w-xs md:max-w-md p-3 ${bubbleClass} shadow-md">
            <p class="text-sm">${message}</p>
        </div>
    `;
    log.appendChild(newEntry);
    log.scrollTop = log.scrollHeight; // Scroll to bottom
}

async function processChatInput() {
    const input = document.getElementById('chat-input');
    const query = input.value.trim();
    if (!query) return;

    // 1. Display user input
    appendChat('user', query);
    input.value = '';

    const statusPanel = document.getElementById('ai-status');
    statusPanel.innerHTML = '<p class="text-sm text-yellow-600 font-bold">AI Processing...</p>';

    // Simulate Network Delay (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 2. AI Classification and Routing Logic (Simplified)
    let classification, routingSystem, action;
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('sap') || lowerQuery.includes('login') || lowerQuery.includes('payroll')) {
        classification = 'SAP Access/ERP Error - P1';
        routingSystem = 'Solman';
        action = "Initiating Automated Password Reset...";
    } else if (lowerQuery.includes('printer') || lowerQuery.includes('pc') || lowerQuery.includes('keyboard')) {
        classification = 'Hardware Malfunction - P2';
        routingSystem = 'GLPI';
        action = "Suggesting KB Article for Troubleshooting...";
    } else if (lowerQuery.includes('vpn') || lowerQuery.includes('network') || lowerQuery.includes('wifi')) {
        classification = 'Network/Access - P2';
        routingSystem = 'AI Self-Resolve';
        action = "Suggesting VPN Setup Script...";
    } else {
        classification = 'General Inquiry - P3';
        routingSystem = 'GLPI';
        action = "Creating general ticket for Level 1 support...";
    }

    // 3. Update Status Panel
    statusPanel.innerHTML = `
        <p><span class="font-semibold text-gray-500">Classification:</span> <span class="text-gray-900 font-medium">${classification}</span></p>
        <p><span class="font-semibold text-gray-500">Routing:</span> <span class="text-gray-900 font-medium">Auto-Routing to ${routingSystem}</span></p>
        <p><span class="font-semibold text-gray-500">Action:</span> <span class="text-gray-900">${action}</span></p>
    `;

    // 4. Determine AI Response and Action Execution
    if (routingSystem === 'AI Self-Resolve' || classification.includes('SAP Access/ERP Error')) {
        const solution = classification.includes('SAP') 
            ? "Attempting automated password sync..."
            : "Executing VPN configuration script...";

        appendChat('ai', `I classify this as a **${classification}**. ${solution} This is a self-service fix.`);
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Simulate Success/Failure
        const success = Math.random() < 0.8; 

        if (success) {
            appendChat('ai', `**SUCCESS!** The issue is likely resolved. Did that fix your problem? (Yes/No)`);
            statusPanel.innerHTML += `<p class="text-xs font-bold text-green-700 mt-2">RESULT: AI Deflection Successful!</p>`;
        } else {
            // Self-service failed, escalating to human
            const newTicketId = routingSystem === 'Solman' ? 'SOLMAN-' + Math.floor(1000 + Math.random() * 9000) : 'GLPI-' + Math.floor(1000 + Math.random() * 9000);
            const finalRouting = routingSystem === 'Solman' ? 'Solman' : 'GLPI';

            appendChat('ai', `I was unable to fix this automatically. I am escalating this to the human **${finalRouting}** team now.`);
            appendChat('ai', `**TICKET CREATED:** Your issue is now tracked as **${newTicketId}**. You will receive an SMS alert shortly.`);
            
            unifiedTickets.unshift({ 
                id: newTicketId, 
                title: query.substring(0, 30) + '...', 
                status: 'New', 
                assigned: 'Unassigned', 
                source: finalRouting, 
                urgency: 'High', 
                lastUpdate: 'Just now' 
            });
            
            statusPanel.innerHTML += `<p><span class="font-semibold text-gray-500">New Ticket ID:</span> <span class="text-red-600 font-bold">${newTicketId}</span></p>`;
            showToast(`Alert: New Ticket ${newTicketId} created and routed to ${finalRouting}.`);
        }

    } else {
         // Routing to human agents (Hardware/General)
        const newTicketId = routingSystem.substring(0, 4) + '-' + Math.floor(1000 + Math.random() * 9000);
        appendChat('ai', `I classify this as **${classification}**. I am creating a formal ticket and routing it directly to the **${routingSystem}** team now.`);
        appendChat('ai', `**TICKET CREATED:** Your issue is now tracked as **${newTicketId}**. You can track its status under 'My Tickets'.`);
        
        unifiedTickets.unshift({ 
            id: newTicketId, 
            title: query.substring(0, 30) + '...', 
            status: 'New', 
            assigned: 'Unassigned', 
            source: routingSystem, 
            urgency: classification.split('-')[1] || 'Medium', 
            lastUpdate: 'Just now' 
        });

        statusPanel.innerHTML += `<p><span class="font-semibold text-gray-500">New Ticket ID:</span> <span class="text-red-600 font-bold">${newTicketId}</span></p>`;
        showToast(`Alert: New Ticket ${newTicketId} created and routed to ${routingSystem}.`);
    }
}

// --- FORM LOGIC ---
function simulateFormSubmission() {
    const title = document.getElementById('form-title').value.trim();
    const description = document.getElementById('form-description').value.trim();
    const category = document.getElementById('form-category').value;
    const feedbackDiv = document.getElementById('form-feedback');

    if (!title || !description || !category) {
        feedbackDiv.className = 'text-sm text-red-700 font-semibold p-3 bg-red-50 rounded-lg border border-red-200';
        feedbackDiv.textContent = 'Error: Please fill in all required fields (Title, Category, Description).';
        feedbackDiv.style.display = 'block';
        return;
    }

    // Simulate routing to GLPI (General IT)
    const newTicketId = 'GLPI-' + Math.floor(1000 + Math.random() * 9000);

    unifiedTickets.unshift({ 
        id: newTicketId, 
        title: title.substring(0, 30), 
        status: 'New', 
        assigned: 'Unassigned', 
        source: 'GLPI', 
        urgency: 'Medium', 
        lastUpdate: 'Just now' 
    });

    feedbackDiv.className = 'text-sm text-gray-900 font-semibold p-3 bg-gray-100 rounded-lg border border-gray-300';
    feedbackDiv.textContent = `Success! Ticket ${newTicketId} has been created and intelligently routed to the GLPI queue. You can view it under 'My Tickets'.`;
    feedbackDiv.style.display = 'block';
    
    showToast(`Alert: New Ticket ${newTicketId} created and routed to GLPI.`);

    // Clear form fields after submission
    document.getElementById('form-title').value = '';
    document.getElementById('form-description').value = '';
    document.getElementById('form-category').value = ''; 
}

// --- UTILITY ---
function showToast(message) {
    const toast = document.getElementById('message-toast');
    toast.textContent = message;
    toast.style.display = 'block';
    toast.style.opacity = '1';

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            toast.style.display = 'none';
        }, 300); 
    }, 4000); 
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateNavBar();
    // Start on the Landing Page by default
    renderView('landing'); 
});
