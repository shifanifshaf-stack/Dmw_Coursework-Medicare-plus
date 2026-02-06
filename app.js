const DATA = {
    specialties: [
        { id: 'cardio', name: 'Cardiologist', public: 'Heart Specialist' },
        { id: 'endo', name: 'Endocrinologist', public: 'Diabetes & Hormone Specialist' },
        { id: 'nephro', name: 'Nephrologist', public: 'Kidney Specialist' },
        { id: 'paed', name: 'Paediatrician', public: 'Child Specialist' },
        { id: 'gyn', name: 'Gynaecologist', public: "Women's Health" },
        { id: 'surg', name: 'General Surgeon', public: 'Surgeon' },
        { id: 'neuro', name: 'Neurologist', public: 'Brain & Spine Specialist' },
        { id: 'ortho', name: 'Orthopaedic Surgeon', public: 'Bone & Joint Surgeon' },
        { id: 'derm', name: 'Dermatologist', public: 'Skin Specialist' }
    ],
    doctors: [
        { id: 1, name: 'Prof. Pandula A.', specialty: 'cardio', qualifications: 'MBBS, MD, MRCP (UK)', experience: '15+ years', fee: 3500, availability: 'Mon/Wed/Fri', hospitals: ['central', 'metro'] },
        { id: 2, name: 'Prof. Prasad K.', specialty: 'endo', qualifications: 'MBBS, MD, FRCP', experience: '25+ years', fee: 3200, availability: 'Tue/Thu', hospitals: ['central', 'city'] },
        { id: 3, name: 'Prof. Eranga W.', specialty: 'nephro', qualifications: 'MBBS, MD (Nephrology)', experience: '15+ years', fee: 2800, availability: 'Mon/Wed', hospitals: ['metro', 'wellness'] },
        { id: 4, name: 'Dr. N.V. Ranasinghe', specialty: 'paed', qualifications: 'MBBS, MD (Paediatrics)', experience: '18+ years', fee: 2500, availability: 'Sat', hospitals: ['family', 'plus'] },
        { id: 5, name: 'Dr. A.P. Wickramasinghe', specialty: 'gyn', qualifications: 'MBBS, MD, MRCOG', experience: '20+ years', fee: 3000, availability: 'Tue/Fri', hospitals: ['plus', 'central'] },
        { id: 6, name: 'Dr. D.P.K Jean', specialty: 'surg', qualifications: 'MBBS, MS, FRCS', experience: '15+ years', fee: 2800, availability: 'Thu', hospitals: ['city', 'wellness'] },
        { id: 7, name: 'Dr. A.T. Alibhoy', specialty: 'neuro', qualifications: 'MBBS, MD (Neurology)', experience: '12+ years', fee: 3500, availability: 'Wed/Sat', hospitals: ['central', 'metro'] },
        { id: 8, name: 'Dr. Ashan Abeywardene', specialty: 'ortho', qualifications: 'MBBS, MD, Board Certified', experience: '15+ years', fee: 3000, availability: 'Mon/Thu', hospitals: ['city', 'family'] },
        { id: 9, name: 'Dr. Ayesha Ziauddin', specialty: 'derm', qualifications: 'MBBS, MD (Dermatology)', experience: '10+ years', fee: 2500, availability: 'Fri', hospitals: ['central', 'family'] }
    ],
    hospitals: [
        { id: 'central', name: 'MediCare Central', fullName: 'MediCare Central Hospital', services: ['Cardiology', 'Oncology', 'Neuroscience', 'IVF', '24/7 Emergency'], roomRate: 'Rs. 10,000 - 15,000', phone: '+94 11 234 5678', address: 'No. 42, Galle Road, Colombo 03' },
        { id: 'city', name: 'MediCare City', fullName: 'MediCare City Hospital', services: ['24/7 Emergency', 'Cardiac Centre', 'Orthopaedics', 'ICU'], roomRate: 'Rs. 8,500 - 12,000', phone: '+94 11 345 6789', address: 'No. 78, Duplication Road, Colombo 04' },
        { id: 'metro', name: 'MediCare Metro', fullName: 'MediCare Metro Hospital', services: ['Cardiology', 'Renal Transplant', 'Neurosciences', 'IVF'], roomRate: 'Rs. 11,000 - 16,000', phone: '+94 11 456 7890', address: 'No. 156, High Level Road, Nugegoda' },
        { id: 'wellness', name: 'MediCare Wellness', fullName: 'MediCare Wellness Centre', services: ['Cardiology', 'Surgery', 'ICU', 'Diagnostics'], roomRate: 'Rs. 9,500 - 14,000', phone: '+94 11 567 8901', address: 'No. 23, Kandy Road, Kelaniya' },
        { id: 'family', name: 'MediCare Family', fullName: 'MediCare Family Hospital', services: ['Maternity', 'Paediatrics', 'Orthopaedics', '24/7 Emergency'], roomRate: 'Rs. 7,500 - 11,000', phone: '+94 11 678 9012', address: 'No. 89, Negombo Road, Wattala' },
        { id: 'plus', name: 'MediCare Plus', fullName: 'MediCare Plus Hospital', services: ['Obstetrics', 'Paediatrics', 'IVF', 'NICU'], roomRate: 'Rs. 12,000 - 18,000', phone: '+94 11 789 0123', address: 'No. 45, Baseline Road, Colombo 09' }
    ],
    labCategories: [
        { id: 'blood', name: 'Blood & General Health', icon: 'droplet', tests: [
            { name: 'Full Blood Count (FBC)', desc: 'Measures RBC, WBC, Platelets', prep: 'No preparation needed', time: 'Same Day', price: 400 },
            { name: 'ESR', desc: 'Detects inflammation', prep: 'No preparation needed', time: 'Same Day', price: 200 },
            { name: 'C-Reactive Protein (CRP)', desc: 'Acute inflammation marker', prep: 'No fasting required', time: 'Same Day', price: 700 }
        ]},
        { id: 'diabetes', name: 'Metabolism & Diabetes', icon: 'activity', tests: [
            { name: 'Fasting Blood Sugar (FBS)', desc: 'Screens for diabetes', prep: 'Fast 8-10 hours', time: 'Same Day', price: 250 },
            { name: 'HbA1c', desc: 'Average blood sugar (2-3 months)', prep: 'No fasting required', time: 'Same Day', price: 1400 }
        ]},
        { id: 'heart', name: 'Heart & Cardiovascular', icon: 'heart', tests: [
            { name: 'Lipid Profile', desc: 'Cholesterol, HDL, LDL', prep: 'Fast 9-12 hours', time: 'Same Day', price: 1200 },
            { name: 'hs-Troponin I', desc: 'Heart attack diagnosis', prep: 'No fasting required', time: 'Urgent (<3hrs)', price: 3300 }
        ]},
        { id: 'liver', name: 'Liver Function', icon: 'package', tests: [
            { name: 'Liver Function Tests (LFTs)', desc: 'ALT, AST, Bilirubin', prep: 'Fast 10-12 hours', time: 'Same Day', price: 2900 }
        ]},
        { id: 'kidney', name: 'Kidney Function', icon: 'filter', tests: [
            { name: 'Creatinine & eGFR', desc: 'Kidney function indicator', prep: 'No fasting required', time: 'Same Day', price: 450 },
            { name: 'Urine Full Report (UFR)', desc: 'UTI, kidney screening', prep: 'Mid-stream sample', time: 'Same Day', price: 300 }
        ]},
        { id: 'thyroid', name: 'Thyroid & Hormones', icon: 'zap', tests: [
            { name: 'TSH', desc: 'Thyroid screening', prep: 'No fasting required', time: 'Same Day', price: 1200 },
            { name: 'Vitamin D (25-OH)', desc: 'Bone health assessment', prep: 'No fasting required', time: '1-3 Days', price: 7000 }
        ]},
        { id: 'cancer', name: 'Cancer Screening', icon: 'shield', tests: [
            { name: 'PSA', desc: 'Prostate cancer screening', prep: 'Avoid activity 48hrs', time: 'Same/Next Day', price: 5180 }
        ]},
        { id: 'infections', name: 'Infections', icon: 'alert-circle', tests: [
            { name: 'Dengue NS1 Antigen', desc: 'Early dengue detection', prep: 'No preparation needed', time: 'Rapid (<3hrs)', price: 1850 }
        ]}
    ]
};

const Utils = {
    validateEmail: e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),
    validatePhone: p => /^(0|94|\+94)?[0-9]{9,10}$/.test(p.replace(/[\s\-]/g, '')),
    validateNIC: n => /^[0-9]{9}[vVxX]$/.test(n) || /^[0-9]{12}$/.test(n),
    formatCurrency: a => 'Rs. ' + a.toLocaleString('en-LK'),
    generateRef: () => 'MCP-' + Date.now().toString(36).toUpperCase(),
    getDateRange: (days = 7, offset = 0) => {
        const dates = [];
        for (let i = 0; i < days; i++) {
            const d = new Date();
            d.setDate(d.getDate() + i + (offset * 7));
            const slots = Math.floor(Math.random() * 15) + 5;
            const full = Math.random() < 0.15;
            dates.push({ date: d, day: d.toLocaleDateString('en-US', { weekday: 'short' }), num: d.getDate(), iso: d.toISOString().split('T')[0], slots: full ? 0 : slots, isFull: full });
        }
        return dates;
    }
};

const UI = {
    showToast(type, title, msg = '') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<span class="toast-icon">${type === 'success' ? '✓' : '✕'}</span><div class="toast-content"><strong>${title}</strong>${msg ? `<span>${msg}</span>` : ''}</div>`;
        container.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 4000);
    },
    showError(input, msg) {
        const group = input.closest('.form-group');
        group.classList.add('has-error');
        input.classList.add('error');
        group.querySelector('.error-msg').textContent = msg;
    },
    clearErrors(form) {
        form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
        form.querySelectorAll('.form-input, .form-select').forEach(i => i.classList.remove('error'));
    }
};

function openModal(id) { document.getElementById(id).classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeModal(id) { document.getElementById(id).classList.remove('active'); document.body.style.overflow = ''; }
function switchModal(from, to) { closeModal(from); setTimeout(() => openModal(to), 200); }
function openMobileMenu() { document.getElementById('mobileMenu').classList.add('active'); document.getElementById('menuOverlay').classList.add('active'); }
function closeMobileMenu() { document.getElementById('mobileMenu').classList.remove('active'); document.getElementById('menuOverlay').classList.remove('active'); }

let currentUser = null, weekOffset = 0, selectedDate = null, selectedAppointmentType = 'physical';
window.bookingData = {};

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 800);
    initNavigation();
    initAppointmentForm();
    initPaymentMethods();
    loadUser();
    initDoctorsPage();
    initPartnersPage();
    initLabsPage();
});

function initNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', e => { e.preventDefault(); showPage(link.dataset.page); }));
    document.querySelectorAll('.tab-item').forEach(tab => tab.addEventListener('click', () => showPage(tab.dataset.page)));
    document.querySelectorAll('.mobile-nav-link').forEach(link => link.addEventListener('click', e => { e.preventDefault(); showPage(link.dataset.page); closeMobileMenu(); }));
}

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id)?.classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === id));
    document.querySelectorAll('.tab-item').forEach(t => t.classList.toggle('active', t.dataset.page === id));
    document.querySelectorAll('.mobile-nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === id));
    window.scrollTo(0, 0);
}

function selectAppointmentType(type) {
    selectedAppointmentType = type;
    document.querySelectorAll('.appointment-type').forEach(t => t.classList.toggle('active', t.dataset.type === type));
}

function initAppointmentForm() {
    const specSelect = document.getElementById('aptSpecialty');
    specSelect.innerHTML = '<option value="">Choose specialty</option>' + DATA.specialties.map(s => `<option value="${s.id}">${s.public}</option>`).join('');
    specSelect.addEventListener('change', () => {
        const docs = DATA.doctors.filter(d => d.specialty === specSelect.value);
        const docSelect = document.getElementById('aptDoctor');
        docSelect.disabled = !specSelect.value;
        docSelect.innerHTML = '<option value="">Select doctor</option>' + docs.map(d => `<option value="${d.id}">${d.name} - ${Utils.formatCurrency(d.fee)}</option>`).join('');
        document.getElementById('aptHospital').innerHTML = '<option value="">Select doctor first</option>';
        document.getElementById('aptHospital').disabled = true;
    });
    document.getElementById('aptDoctor').addEventListener('change', function() {
        const doc = DATA.doctors.find(d => d.id == this.value);
        const hospSelect = document.getElementById('aptHospital');
        if (doc) {
            const hospitals = DATA.hospitals.filter(h => doc.hospitals.includes(h.id));
            hospSelect.disabled = false;
            hospSelect.innerHTML = '<option value="">Select hospital</option>' + hospitals.map(h => `<option value="${h.id}">${h.name}</option>`).join('');
        }
    });
}

function goToStep(step) {
    if (step === 2 && !validateStep1()) return;
    if (step === 3 && !selectedDate) { UI.showToast('error', 'Please select a date'); return; }
    document.querySelectorAll('.form-section').forEach(s => s.style.display = 'none');
    document.getElementById('step' + step).style.display = 'block';
    document.querySelectorAll('.step').forEach((s, i) => s.classList.toggle('active', i < step));
    if (step === 2) renderDates();
    if (step === 3) updateSummary();
}

function validateStep1() {
    let valid = true;
    const name = document.getElementById('aptName'), phone = document.getElementById('aptPhone'), nic = document.getElementById('aptNIC');
    const spec = document.getElementById('aptSpecialty'), doc = document.getElementById('aptDoctor'), hosp = document.getElementById('aptHospital');
    UI.clearErrors(document.getElementById('appointmentForm'));
    if (!name.value.trim()) { UI.showError(name, 'Enter your name'); valid = false; }
    if (!Utils.validatePhone(phone.value)) { UI.showError(phone, 'Enter valid phone'); valid = false; }
    if (!Utils.validateNIC(nic.value)) { UI.showError(nic, 'Enter valid NIC'); valid = false; }
    if (!spec.value) { UI.showError(spec, 'Select specialty'); valid = false; }
    if (!doc.value) { UI.showError(doc, 'Select doctor'); valid = false; }
    if (!hosp.value) { UI.showError(hosp, 'Select hospital'); valid = false; }
    return valid;
}

function renderDates() {
    const dates = Utils.getDateRange(7, weekOffset);
    document.getElementById('weekLabel').textContent = weekOffset === 0 ? 'This Week' : `Week ${weekOffset + 1}`;
    document.getElementById('dateGrid').innerHTML = dates.map(d => `
        <div class="date-slot ${d.isFull ? 'full' : ''} ${selectedDate === d.iso ? 'selected' : ''}" onclick="${d.isFull ? '' : `selectDate('${d.iso}', ${d.slots})`}">
            <div class="day">${d.day}</div><div class="date">${d.num}</div><div class="slots">${d.isFull ? 'Full' : d.slots + ' left'}</div>
        </div>
    `).join('');
    updateQueueDisplay();
}

function selectDate(iso, slots) {
    selectedDate = iso;
    const queue = Math.floor(Math.random() * 10) + 1;
    window.bookingData.queue = queue;
    window.bookingData.totalSlots = slots + queue;
    window.bookingData.remaining = slots;
    renderDates();
}

function updateQueueDisplay() {
    document.getElementById('totalQueue').textContent = window.bookingData.totalSlots || '--';
    document.getElementById('remainingSlots').textContent = window.bookingData.remaining || '--';
    document.getElementById('yourNumber').textContent = window.bookingData.queue ? '#' + window.bookingData.queue : '--';
}

function changeWeek(dir) { weekOffset = Math.max(0, Math.min(4, weekOffset + dir)); renderDates(); }

function updateSummary() {
    const doc = DATA.doctors.find(d => d.id == document.getElementById('aptDoctor').value);
    const spec = DATA.specialties.find(s => s.id === doc?.specialty);
    const hosp = DATA.hospitals.find(h => h.id === document.getElementById('aptHospital').value);
    const typeLabels = { physical: 'Physical Visit', video: 'Video Call', audio: 'Audio Call' };
    document.getElementById('sumName').textContent = document.getElementById('aptName').value;
    document.getElementById('sumDoctor').textContent = doc?.name || '-';
    document.getElementById('sumSpecialty').textContent = spec?.public || '-';
    document.getElementById('sumHospital').textContent = hosp?.name || '-';
    document.getElementById('sumDate').textContent = selectedDate || '-';
    document.getElementById('sumType').textContent = typeLabels[selectedAppointmentType] || 'Physical Visit';
    document.getElementById('sumQueue').textContent = '#' + (window.bookingData.queue || '-');
    document.getElementById('sumFee').textContent = Utils.formatCurrency(doc?.fee || 0);
    window.bookingData = { ...window.bookingData, type: 'appointment', appointmentType: selectedAppointmentType, doctor: doc, hospital: hosp, date: selectedDate, amount: doc?.fee };
}

function proceedToPayment(type) { updatePaymentPage(); showPage('payment'); }

function updatePaymentPage() {
    const data = window.bookingData;
    let details = '';
    if (data.type === 'appointment') {
        details = `<div class="detail-row"><span>Service</span><strong>Doctor Appointment</strong></div>
            <div class="detail-row"><span>Doctor</span><strong>${data.doctor?.name || '-'}</strong></div>
            <div class="detail-row"><span>Hospital</span><strong>${data.hospital?.name || '-'}</strong></div>
            <div class="detail-row"><span>Date</span><strong>${data.date || '-'}</strong></div>
            <div class="detail-row"><span>Queue #</span><strong>${data.queue || '-'}</strong></div>`;
    } else if (data.type === 'lab') {
        details = `<div class="detail-row"><span>Service</span><strong>Lab Test</strong></div><div class="detail-row"><span>Test</span><strong>${data.name || '-'}</strong></div>`;
    }
    document.getElementById('paymentDetails').innerHTML = details;
    document.getElementById('paymentTotal').textContent = Utils.formatCurrency(data.amount || 0);
}

function initPaymentMethods() {
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', () => {
            document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
            method.classList.add('active');
            const val = method.querySelector('input').value;
            document.getElementById('cardPaymentForm').style.display = val === 'card' ? 'block' : 'none';
            document.getElementById('bankPaymentForm').style.display = val === 'bank' ? 'block' : 'none';
        });
    });
}

function processPayment() {
    const method = document.querySelector('.payment-method.active input').value;
    let valid = true;
    if (method === 'card') {
        const card = document.getElementById('cardNumber'), expiry = document.getElementById('cardExpiry'), cvv = document.getElementById('cardCvv'), name = document.getElementById('cardName');
        if (!/^[0-9]{13,19}$/.test(card.value.replace(/\s/g, ''))) { UI.showError(card, 'Invalid card number'); valid = false; }
        if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiry.value)) { UI.showError(expiry, 'Invalid expiry (MM/YY)'); valid = false; }
        if (!/^[0-9]{3,4}$/.test(cvv.value)) { UI.showError(cvv, 'Invalid CVV'); valid = false; }
        if (!name.value.trim()) { UI.showError(name, 'Enter cardholder name'); valid = false; }
    } else {
        const slip = document.getElementById('bankSlip');
        if (!slip.files.length) { UI.showToast('error', 'Please upload bank slip'); valid = false; }
    }
    if (!valid) return;
    const refNum = Utils.generateRef();
    const isPending = method === 'bank';
    document.getElementById('successRef').textContent = refNum;
    document.getElementById('successAmount').textContent = Utils.formatCurrency(window.bookingData.amount || 0);
    document.getElementById('successQueue').textContent = '#' + (window.bookingData.queue || '-');
    document.getElementById('successQueueRow').style.display = window.bookingData.type === 'appointment' ? 'flex' : 'none';
    document.getElementById('pendingNotice').style.display = isPending ? 'block' : 'none';
    document.getElementById('successStatus').textContent = isPending ? 'Pending Approval' : 'Confirmed';
    document.getElementById('successStatus').className = 'badge ' + (isPending ? 'badge-warning' : 'badge-success');
    showPage('success');
    UI.showToast('success', isPending ? 'Booking Submitted!' : 'Payment Successful!', 'Ref: ' + refNum);
}

function bookDoctor(id) {
    const doc = DATA.doctors.find(d => d.id === id);
    document.getElementById('aptSpecialty').value = doc.specialty;
    document.getElementById('aptSpecialty').dispatchEvent(new Event('change'));
    setTimeout(() => { document.getElementById('aptDoctor').value = id; document.getElementById('aptDoctor').dispatchEvent(new Event('change')); }, 100);
    showPage('appointments');
}

function trackBooking(e) {
    e.preventDefault();
    const ref = document.getElementById('trackRef').value;
    if (!ref) { UI.showToast('error', 'Enter booking reference'); return; }
    document.getElementById('trackRefDisplay').textContent = ref;
    document.getElementById('trackQueue').textContent = '#' + (Math.floor(Math.random() * 15) + 1);
    document.getElementById('trackingResult').style.display = 'block';
}

function submitRefund(e) { e.preventDefault(); UI.showToast('success', 'Refund Request Submitted', 'We will contact you within 24 hours'); e.target.reset(); }

function loadUser() { currentUser = JSON.parse(localStorage.getItem('user')); updateAuthUI(); }

function updateAuthUI() {
    const logged = !!currentUser;
    document.getElementById('authButtons').style.display = logged ? 'none' : 'flex';
    document.getElementById('userMenu').style.display = logged ? 'block' : 'none';
    if (logged) {
        document.getElementById('userInitial').textContent = (currentUser.name || 'U')[0].toUpperCase();
        document.getElementById('profileAvatar').textContent = (currentUser.name || 'U')[0].toUpperCase();
        document.getElementById('profileName').textContent = currentUser.name || 'User';
        document.getElementById('profileEmail').textContent = currentUser.email || '';
        document.getElementById('profName').value = currentUser.name || '';
        document.getElementById('profEmail').value = currentUser.email || '';
        document.getElementById('profPhone').value = currentUser.phone || '';
        if (currentUser.name) document.getElementById('aptName').value = currentUser.name;
        if (currentUser.phone) document.getElementById('aptPhone').value = currentUser.phone;
    }
}

function login(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value, pass = document.getElementById('loginPassword').value;
    if (!Utils.validateEmail(email)) { UI.showError(document.getElementById('loginEmail'), 'Invalid email'); return; }
    if (!pass) { UI.showError(document.getElementById('loginPassword'), 'Enter password'); return; }
    currentUser = { email, name: email.split('@')[0] };
    localStorage.setItem('user', JSON.stringify(currentUser));
    updateAuthUI();
    closeModal('loginModal');
    UI.showToast('success', 'Welcome back!');
}

function register(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value, email = document.getElementById('regEmail').value, phone = document.getElementById('regPhone').value, pass = document.getElementById('regPassword').value;
    if (!name.trim()) { UI.showError(document.getElementById('regName'), 'Enter your name'); return; }
    if (!Utils.validateEmail(email)) { UI.showError(document.getElementById('regEmail'), 'Invalid email'); return; }
    if (!Utils.validatePhone(phone)) { UI.showError(document.getElementById('regPhone'), 'Invalid phone'); return; }
    if (pass.length < 6) { UI.showError(document.getElementById('regPassword'), 'Min 6 characters'); return; }
    currentUser = { name, email, phone };
    localStorage.setItem('user', JSON.stringify(currentUser));
    updateAuthUI();
    closeModal('registerModal');
    UI.showToast('success', 'Account created!');
}

function updateProfile(e) { e.preventDefault(); currentUser.name = document.getElementById('profName').value; currentUser.phone = document.getElementById('profPhone').value; localStorage.setItem('user', JSON.stringify(currentUser)); updateAuthUI(); UI.showToast('success', 'Profile updated!'); }

function logout() { localStorage.removeItem('user'); currentUser = null; updateAuthUI(); showPage('home'); UI.showToast('success', 'Logged out'); }

function initDoctorsPage() {
    const container = document.getElementById('doctorFilters');
    container.innerHTML = `<button class="filter-pill active" data-filter="all">All</button>` + DATA.specialties.map(s => `<button class="filter-pill" data-filter="${s.id}">${s.public}</button>`).join('');
    container.querySelectorAll('.filter-pill').forEach(btn => {
        btn.addEventListener('click', () => { container.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active')); btn.classList.add('active'); renderDoctors(btn.dataset.filter); });
    });
    renderDoctors('all');
}

function renderDoctors(filter) {
    const docs = filter === 'all' ? DATA.doctors : DATA.doctors.filter(d => d.specialty === filter);
    document.getElementById('doctorsGrid').innerHTML = docs.map(d => {
        const spec = DATA.specialties.find(s => s.id === d.specialty);
        return `<div class="doctor-card"><div class="doctor-header"><div class="doctor-avatar">${d.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div><div class="doctor-header-info"><h3>${d.name}</h3><span>${spec?.public || ''}</span></div></div><div class="doctor-body"><div class="doctor-info"><span>🎓 ${d.experience}</span><span>📅 ${d.availability}</span></div><div class="doctor-footer"><div class="doctor-fee">${Utils.formatCurrency(d.fee)}</div><button class="btn btn-primary" onclick="bookDoctor(${d.id})">Book</button></div></div></div>`;
    }).join('');
}

function initPartnersPage() {
    document.getElementById('hospitalsGrid').innerHTML = DATA.hospitals.map(h => `
        <div class="hospital-card"><div class="hospital-header"><div class="hospital-logo"><svg viewBox="0 0 24 24"><path d="M3 21h18M3 7v1a3 3 0 006 0V7m0 1a3 3 0 006 0V7m0 1a3 3 0 006 0V7H3l2-4h14l2 4M5 21V10.85M19 21V10.85M9 21v-4a2 2 0 012-2h2a2 2 0 012 2v4"/></svg></div><div class="hospital-header-info"><h3>${h.name}</h3><p>${h.fullName}</p></div></div><div class="hospital-body"><div class="service-tags">${h.services.map(s => `<span class="service-tag">${s}</span>`).join('')}</div><div class="hospital-meta"><p>📍 ${h.address}</p><p>📞 ${h.phone}</p><p>🛏️ ${h.roomRate}/night</p></div></div><div class="hospital-footer"><button class="btn btn-primary btn-block" onclick="showPage('appointments')">Book Appointment</button></div></div>
    `).join('');
}

function initLabsPage() {
    document.getElementById('labCategories').innerHTML = DATA.labCategories.map(c => `
        <div class="lab-category" onclick="selectLabCategory('${c.id}')"><div class="lab-category-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg></div><h4>${c.name}</h4><span>${c.tests.length} tests</span></div>
    `).join('');
}

function selectLabCategory(id) {
    const cat = DATA.labCategories.find(c => c.id === id);
    document.querySelectorAll('.lab-category').forEach(c => c.classList.remove('active'));
    document.querySelector(`.lab-category[onclick*="${id}"]`).classList.add('active');
    document.getElementById('labTestsSection').style.display = 'block';
    document.getElementById('labTestsTitle').textContent = cat.name;
    document.getElementById('labTestsGrid').innerHTML = cat.tests.map(t => `
        <div class="lab-test-card"><div class="lab-test-header"><div class="lab-test-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg></div><div class="lab-test-info"><h4>${t.name}</h4><p>${t.desc}</p></div></div><div class="lab-test-details"><div class="lab-test-row"><span>Preparation</span><span>${t.prep}</span></div><div class="lab-test-row"><span>Results</span><span>${t.time}</span></div></div><div class="lab-test-footer"><div class="lab-test-price">${Utils.formatCurrency(t.price)}</div><button class="btn btn-primary" onclick="bookLabTest('${t.name}', ${t.price})">Book</button></div></div>
    `).join('');
}

function bookLabTest(name, price) { window.bookingData = { type: 'lab', name, amount: price }; updatePaymentPage(); showPage('payment'); }
