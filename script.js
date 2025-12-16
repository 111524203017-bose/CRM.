
let users = {};
let currentUser = null;
let leads = {};


function initializeDemoData() {
    users = {
        'demo@example.com': {
            email: 'demo@example.com',
            password: 'demo123',
            name: 'John Doe',
            phone: '+1234567890',
            company: 'Demo Corp',
            address: '123 Demo Street, Demo City'
        }
    };
    
    leads = {
        'demo@example.com': [
            {
                id: 1,
                name: 'Alice Johnson',
                email: 'alice@example.com',
                phone: '+1234567891',
                company: 'Tech Solutions',
                status: 'new',
                source: 'Website',
                notes: 'Interested in our premium package'
            },
            {
                id: 2,
                name: 'Bob Smith',
                email: 'bob@example.com',
                phone: '+1234567892',
                company: 'Marketing Pro',
                status: 'contacted',
                source: 'Referral',
                notes: 'Follow up next week'
            }
        ]
    };
}

initializeDemoData();


function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}


document.getElementById('showRegister').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('registerPage');
});

document.getElementById('showLogin').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('loginPage');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (users[email] && users[email].password === password) {
        currentUser = email;
        showDashboard();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid email or password', 'error');
    }
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const password = document.getElementById('regPassword').value;
    
    if (users[email]) {
        showNotification('Email already registered', 'error');
        return;
    }
    
    users[email] = {
        name: name,
        email: email,
        phone: phone,
        password: password,
        company: '',
        address: ''
    };
    
    leads[email] = [];
    
    showNotification('Registration successful! Please login.', 'success');
    showPage('loginPage');
    document.getElementById('registerForm').reset();
});


function showDashboard() {
    showPage('dashboardPage');
    document.getElementById('userNameDisplay').textContent = users[currentUser].name;
    loadProfile();
    loadLeads();
}

document.getElementById('logoutBtn').addEventListener('click', () => {
    currentUser = null;
    showPage('loginPage');
    document.getElementById('loginForm').reset();
    showNotification('Logged out successfully', 'success');
});


document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabName + 'Tab').classList.add('active');
    });
});


function loadProfile() {
    const user = users[currentUser];
    document.getElementById('profileName').value = user.name;
    document.getElementById('profileEmail').value = user.email;
    document.getElementById('profilePhone').value = user.phone;
    document.getElementById('profileCompany').value = user.company || '';
    document.getElementById('profileAddress').value = user.address || '';
}

document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    users[currentUser].name = document.getElementById('profileName').value;
    users[currentUser].email = document.getElementById('profileEmail').value;
    users[currentUser].phone = document.getElementById('profilePhone').value;
    users[currentUser].company = document.getElementById('profileCompany').value;
    users[currentUser].address = document.getElementById('profileAddress').value;
    
    document.getElementById('userNameDisplay').textContent = users[currentUser].name;
    showNotification('Profile updated successfully!', 'success');
});


let editingLeadId = null;

document.getElementById('addLeadBtn').addEventListener('click', () => {
    document.getElementById('leadFormContainer').style.display = 'block';
    document.getElementById('leadFormTitle').textContent = 'Add New Lead';
    document.getElementById('leadForm').reset();
    document.getElementById('leadId').value = '';
    editingLeadId = null;
});

document.getElementById('cancelLeadBtn').addEventListener('click', () => {
    document.getElementById('leadFormContainer').style.display = 'none';
    document.getElementById('leadForm').reset();
    editingLeadId = null;
});

document.getElementById('leadForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const leadData = {
        name: document.getElementById('leadName').value,
        email: document.getElementById('leadEmail').value,
        phone: document.getElementById('leadPhone').value,
        company: document.getElementById('leadCompany').value,
        status: document.getElementById('leadStatus').value,
        source: document.getElementById('leadSource').value,
        notes: document.getElementById('leadNotes').value
    };
    
    if (!leads[currentUser]) {
        leads[currentUser] = [];
    }
    
    if (editingLeadId !== null) {
        
        const index = leads[currentUser].findIndex(l => l.id === editingLeadId);
        if (index !== -1) {
            leads[currentUser][index] = { ...leadData, id: editingLeadId };
            showNotification('Lead updated successfully!', 'success');
        }
    } else {
        
        const newId = leads[currentUser].length > 0 
            ? Math.max(...leads[currentUser].map(l => l.id)) + 1 
            : 1;
        leads[currentUser].push({ ...leadData, id: newId });
        showNotification('Lead added successfully!', 'success');
    }
    
    document.getElementById('leadFormContainer').style.display = 'none';
    document.getElementById('leadForm').reset();
    editingLeadId = null;
    loadLeads();
});

function loadLeads() {
    const tbody = document.getElementById('leadsTableBody');
    tbody.innerHTML = '';
    
    if (!leads[currentUser] || leads[currentUser].length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">No leads found. Add your first lead!</td></tr>';
        return;
    }
    
    leads[currentUser].forEach(lead => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.phone}</td>
            <td>${lead.company || '-'}</td>
            <td><span class="status-badge status-${lead.status}">${lead.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-success" onclick="editLead(${lead.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteLead(${lead.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editLead(id) {
    const lead = leads[currentUser].find(l => l.id === id);
    if (!lead) return;
    
    editingLeadId = id;
    document.getElementById('leadFormTitle').textContent = 'Edit Lead';
    document.getElementById('leadId').value = id;
    document.getElementById('leadName').value = lead.name;
    document.getElementById('leadEmail').value = lead.email;
    document.getElementById('leadPhone').value = lead.phone;
    document.getElementById('leadCompany').value = lead.company;
    document.getElementById('leadStatus').value = lead.status;
    document.getElementById('leadSource').value = lead.source;
    document.getElementById('leadNotes').value = lead.notes;
    
    document.getElementById('leadFormContainer').style.display = 'block';
    document.getElementById('leadFormContainer').scrollIntoView({ behavior: 'smooth' });
}

function deleteLead(id) {
    if (confirm('Are you sure you want to delete this lead?')) {
        leads[currentUser] = leads[currentUser].filter(l => l.id !== id);
        loadLeads();
        showNotification('Lead deleted successfully!', 'success');
    }
}


window.editLead = editLead;
window.deleteLead = deleteLead;