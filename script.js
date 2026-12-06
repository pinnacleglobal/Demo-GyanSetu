// ==========================================
// FIXED DEMO DATA
// ==========================================
const demoStudent = {
    name: "Aarav Sharma",
    adm: "PGS-2026-104",
    class: "8th",
    father: "Rajesh Sharma",
    mother: "Sunita Sharma",
    phone: "9876543210",
    address: "42, Shanti Niketan, Bulandshahr, UP",
    photo: "images/stu.jpg"
};

const demoNotice = "Dear Parents,\n\n1. Parent-Teacher Meeting (PTM) will be held this Saturday from 9:00 AM to 12:00 PM.\n2. Half-Yearly Examination Admit Cards can be collected from the school office after clearing pending fee dues.";

const demoFeeStructure = {
    monthlyTuition: 1800,
    tuitionMonths: 12,
    transportFees: 900,
    transportMonths: 11,
    examFee: 1000,
    prevRemain: 0,
    discount: 200 // ₹200/month sibling/merit discount
};

const demoPaidFees = [
    {
        date: "12-Apr-2026",
        slip: "REC-0112",
        amount: 8000,
        type: "Monthly Fees",
        session: "2026-27",
        tuitionM: "Apr, May, Jun",
        transM: "Apr, May",
        examM: "Half Yearly",
        mode: "UPI / Online"
    },
    {
        date: "15-Jul-2026",
        slip: "REC-0489",
        amount: 7500,
        type: "Monthly Fees",
        session: "2026-27",
        tuitionM: "Jul, Aug, Sep",
        transM: "Jul, Aug, Sep",
        examM: "-",
        mode: "Cash"
    },
    {
        date: "10-Oct-2026",
        slip: "REC-0834",
        amount: 5000,
        type: "Monthly Fees",
        session: "2026-27",
        tuitionM: "Oct, Nov",
        transM: "Oct, Nov",
        examM: "-",
        mode: "Bank Transfer"
    }
];

const demoAttendance = [
    { month: "April", status: "22 / 24 Days" },
    { month: "May", status: "20 / 21 Days" },
    { month: "June", status: "Summer Break" },
    { month: "July", status: "24 / 26 Days" },
    { month: "August", status: "21 / 23 Days" },
    { month: "September", status: "23 / 24 Days" },
    { month: "October", status: "19 / 20 Days" },
    { month: "November", status: "22 / 22 Days" },
    { month: "December", status: "-" },
    { month: "January", status: "-" },
    { month: "February", status: "-" },
    { month: "March", status: "-" }
];

const demoDateSheet = {
    examTitle: "Half Yearly Examination (2026-27)",
    minor: [
        { date: "14-Sep-2026", subject: "Computer Applications" },
        { date: "15-Sep-2026", subject: "General Knowledge & Moral Science" }
    ],
    major: [
        { date: "17-Sep-2026", subject: "Mathematics" },
        { date: "19-Sep-2026", subject: "Science" },
        { date: "21-Sep-2026", subject: "English" },
        { date: "23-Sep-2026", subject: "Social Science" },
        { date: "25-Sep-2026", subject: "Hindi" },
        { date: "28-Sep-2026", subject: "Sanskrit" }
    ]
};

const demoResult = {
    heading: "Half Yearly Examination",
    subjects: [
        { name: "English", marks: 88, grade: "A2" },
        { name: "Hindi", marks: 91, grade: "A1" },
        { name: "Mathematics", marks: 95, grade: "A1" },
        { name: "Science", marks: 86, grade: "A2" },
        { name: "Social Science", marks: 82, grade: "A2" },
        { name: "Computer", marks: 94, grade: "A1" }
    ]
};

// ==========================================
// INITIALIZATION
// ==========================================
let originalDiscount = demoFeeStructure.discount;
let deferredPrompt;

document.addEventListener("DOMContentLoaded", () => {
    initDemoPortal();
});

function initDemoPortal() {
    populateStudentProfile();
    renderFees();
    renderAttendance();
    setupDateSheet();
    renderResult();
    setupSendScreenshotButtons();
}

function loginDemo() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("installBtn").style.display = "none";
    document.getElementById("portal").style.display = "block";
    document.getElementById("notifIcon").style.display = "block";
    showView('view-dashboard');
}

function logoutDemo() {
    document.getElementById("portal").style.display = "none";
    document.getElementById("notifIcon").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    if (deferredPrompt) {
        document.getElementById("installBtn").style.display = "block";
    }
}

// ==========================================
// VIEW NAVIGATION
// ==========================================
function showView(viewId, isHardwareBack = false) {
    const views = ['view-dashboard', 'view-fees', 'view-attendance', 'view-datesheet', 'view-result'];
    
    views.forEach(v => {
        const el = document.getElementById(v);
        if (el) el.style.display = (v === viewId) ? 'block' : 'none';
    });

    if (!isHardwareBack && viewId !== 'view-dashboard') {
        history.pushState({ view: viewId }, "");
    }
    window.scrollTo(0, 0);
}

function getCurrentVisibleView() {
    const views = ['view-dashboard', 'view-fees', 'view-attendance', 'view-datesheet', 'view-result'];
    return views.find(id => document.getElementById(id).style.display === 'block');
}

window.onpopstate = function() {
    if (document.getElementById("portal").style.display !== "none") {
        const current = getCurrentVisibleView();
        if (current !== 'view-dashboard') {
            showView('view-dashboard', true);
        }
    }
};

// ==========================================
// RENDER FUNCTIONS
// ==========================================
function populateStudentProfile() {
    document.getElementById("welcomeName").innerText = "Welcome, " + demoStudent.name;
    document.getElementById("studentName").innerText = demoStudent.name;
    document.getElementById("adm").innerText = demoStudent.adm;
    document.getElementById("class").innerText = demoStudent.class;
    document.getElementById("father").innerText = demoStudent.father;
    document.getElementById("mother").innerText = demoStudent.mother;
    document.getElementById("phone").innerText = demoStudent.phone;
    document.getElementById("address").innerText = demoStudent.address;
    document.getElementById("studentPhoto").src = demoStudent.photo;
}

function renderFees() {
    let tableHtml = "";
    let cardsHtml = "";
    let totalPaid = 0;

    demoPaidFees.forEach(r => {
        totalPaid += r.amount;
        tableHtml += `<tr>
            <td>${r.date}</td>
            <td>${r.slip}</td>
            <td>₹${r.amount}</td>
            <td>${r.type}</td>
            <td>${r.session}</td>
            <td>${r.tuitionM}</td>
            <td>${r.transM}</td>
            <td>${r.examM}</td>
            <td>${r.mode}</td>
        </tr>`;

        cardsHtml += `<div class="fee-card">
            <div><span class="label">Date:</span> ${r.date}</div>
            <div><span class="label">Slip Number:</span> ${r.slip}</div>
            <div><span class="label">Amount Paid:</span> ₹${r.amount}</div>
            <div><span class="label">Fee Type:</span> ${r.type}</div>
            <div><span class="label">Session:</span> ${r.session}</div>
            <div><span class="label">Tuition Fee Months:</span> ${r.tuitionM}</div>
            <div><span class="label">Transport Fee Months:</span> ${r.transM}</div>
            <div><span class="label">Exam Fee Months:</span> ${r.examM}</div>
            <div><span class="label">Payment Mode:</span> ${r.mode}</div>
        </div>`;
    });

    document.getElementById("feeTable").innerHTML = tableHtml;
    document.getElementById("feeCards").innerHTML = cardsHtml;

    const fs = demoFeeStructure;
    document.getElementById("monthlyTuition").innerText = "₹" + fs.monthlyTuition;
    document.getElementById("tuitionMonths").innerText = fs.tuitionMonths;
    document.getElementById("transportFees").innerText = "₹" + fs.transportFees;
    document.getElementById("transportMonths").innerText = fs.transportMonths;
    document.getElementById("examFee").innerText = "₹" + fs.examFee;
    document.getElementById("prevRemain").innerText = "₹" + fs.prevRemain;
    document.getElementById("discount").innerText = "₹" + fs.discount + " / month";

    let totalAnnualFee = ((fs.monthlyTuition - fs.discount) * fs.tuitionMonths) + 
                         (fs.transportFees * fs.transportMonths) + 
                         fs.examFee + fs.prevRemain;
    let balance = Math.round(totalAnnualFee - totalPaid);

    document.getElementById("totalPaid").innerText = "₹" + totalPaid;
    const balEl = document.getElementById("feeBalance");
    balEl.innerText = "₹" + balance;
    balEl.style.color = balance > 0 ? "red" : "green";

    populateFeeSelectors(fs.examFee, fs.monthlyTuition, fs.transportFees);
    setupPaymentLink(balance, "payBalanceBtn");
}

function populateFeeSelectors(exFee, monthly, transport) {
    const t = document.getElementById("calcTuitionMonths");
    const tr = document.getElementById("calcTransportMonths");
    const ex = document.getElementById("calcExamMonths");
    const res = document.getElementById("calcTotal");

    t.innerHTML = tr.innerHTML = ex.innerHTML = "";
    for (let i = 0; i <= 12; i++) t.innerHTML += `<option value="${i}">${i}</option>`;
    for (let i = 0; i <= 11; i++) tr.innerHTML += `<option value="${i}">${i}</option>`;
    for (let i = 0; i <= 2; i++) ex.innerHTML += `<option value="${i}">${i}</option>`;

    const updateCalc = () => {
        let total = (t.value * (monthly - originalDiscount)) + (tr.value * transport) + (ex.value * (exFee / 2));
        res.innerText = "₹" + Math.round(total);
        setupPaymentLink(total, "payNowBtn");
    };
    t.onchange = tr.onchange = ex.onchange = updateCalc;
    setupPaymentLink(0, "payNowBtn");
}

function renderAttendance() {
    const html = demoAttendance.map(m => `<tr><td>${m.month}</td><td>${m.status}</td></tr>`).join('');
    document.getElementById("attBody").innerHTML = html;
}

function setupDateSheet() {
    document.getElementById("ds-title").innerText = "Date Sheet: " + demoDateSheet.examTitle;
    let html = `<tr class="ds-type-header"><td colspan="2">Minor Exams</td></tr>`;
    demoDateSheet.minor.forEach(item => {
        html += `<tr><td>${item.date}</td><td>${item.subject}</td></tr>`;
    });
    html += `<tr class="ds-type-header"><td colspan="2">Major Exams</td></tr>`;
    demoDateSheet.major.forEach(item => {
        html += `<tr><td>${item.date}</td><td>${item.subject}</td></tr>`;
    });
    document.getElementById("dsBody").innerHTML = html;
}

function renderResult() {
    const resultView = document.getElementById("view-result");
    let tableRows = "";
    let totalMarks = 0;

    demoResult.subjects.forEach(sub => {
        totalMarks += sub.marks;
        tableRows += `<tr><td>${sub.name}</td><td>${sub.marks}</td><td>${sub.grade}</td></tr>`;
    });

    const maxMarks = demoResult.subjects.length * 100;
    const percentage = ((totalMarks / maxMarks) * 100).toFixed(2);

    resultView.innerHTML = `
        <div class="section-title">${demoResult.heading}</div>
        <div class="profile">
            <h3 style="text-align:center; color:#0b3d91; margin-top:0;">Result</h3>
            <div class="info"><span class="label">Student Name :</span> ${demoStudent.name}</div>
            <div class="info"><span class="label">Class :</span> ${demoStudent.class}</div>
            <div class="table-container" style="margin: 15px 0;">
                <table>
                    <thead>
                        <tr><th>Subject</th><th>Marks (out of 100)</th><th>Grade</th></tr>
                    </thead>
                    <tbody id="resBody">${tableRows}</tbody>
                </table>
            </div>
            <div style="margin-top:15px; border-top:1px solid #ddd; padding-top:10px;">
                <div class="info"><span class="label">Total Marks :</span> ${totalMarks} / ${maxMarks}</div>
                <div class="info"><span class="label">Percentage :</span> ${percentage}%</div>
            </div>
        </div>
        <button class="back-btn" onclick="showView('view-dashboard')">← Back to Dashboard</button>`;
}

// ==========================================
// MODALS, NOTIFICATIONS & PWA
// ==========================================
function showPaymentModal(amount) {
    document.getElementById("payAmount").innerText = Math.round(amount);
    document.getElementById("payStudent").innerText = demoStudent.name;
    document.getElementById("payAdm").innerText = demoStudent.adm;
    document.getElementById("paymentModal").style.display = "block";
}

function closePaymentModal() {
    document.getElementById("paymentModal").style.display = "none";
}

function setupPaymentLink(amount, btnId) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.onclick = () => {
        if (amount <= 0) {
            alert("Please select at least 1 month to calculate an amount greater than zero.");
            return;
        }
        showPaymentModal(amount);
    };
}

function setupSendScreenshotButtons() {
    const handler = () => {
        const msg = encodeURIComponent(`Hello, I have completed the payment (Demo).\nAdmission No: ${demoStudent.adm}\nName: ${demoStudent.name}`);
        window.open(`https://wa.me/917830968000?text=${msg}`, '_blank');
    };
    document.getElementById("sendScreenshotBalanceBtn").onclick = handler;
    document.getElementById("sendScreenshotCalcBtn").onclick = handler;
}

function showNotification() {
    const overlay = document.createElement('div');
    overlay.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.7); z-index:10000; display:flex; align-items:center; justify-content:center; padding:20px; box-sizing:border-box;";
    overlay.innerHTML = `<div style="background:white; padding:20px; border-radius:10px; max-width:400px; width:100%; text-align:center;">
        <h3 style="color:#0b3d91; margin-top:0;">📢 School Notice</h3>
        <p style="white-space:pre-wrap; text-align:left; font-size:14px; line-height:1.5;">${demoNotice}</p>
        <button onclick="this.parentElement.parentElement.remove()" style="background:#0b3d91; color:white; border:none; padding:10px 20px; border-radius:5px; margin-top:10px;">Close</button>
    </div>`;
    document.body.appendChild(overlay);
}

// PWA Install Handling
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (document.getElementById("portal").style.display === "none") {
        document.getElementById("installBtn").style.display = "block";
    }
});

document.getElementById("installBtn").onclick = async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') document.getElementById("installBtn").style.display = "none";
        deferredPrompt = null;
    }
};

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
}
