const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const admissionForm = document.getElementById('admissionForm');
const admissionStatusTitle = document.getElementById('admissionStatusTitle');
const admissionStatusText = document.getElementById('admissionStatusText');
const feeForm = document.getElementById('feeForm');
const feeNoticeTitle = document.getElementById('feeNoticeTitle');
const feeNoticeBody = document.getElementById('feeNoticeBody');

const feeNotices = {
    'S1001': { student: 'Anita Sharma', grade: '8', due: '₹12,500', dueDate: '30 June 2026' },
    'S1002': { student: 'Rahul Mehta', grade: '10', due: '₹14,200', dueDate: '15 June 2026' },
    'S1003': { student: 'Priya Singh', grade: '6', due: '₹11,800', dueDate: '20 June 2026' },
};

const navObserverOptions = {
    threshold: 0.15,
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, navObserverOptions);

document.querySelectorAll('.fade-in, .slide-up').forEach((section) => {
    observer.observe(section);
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        document.querySelector('.navbar').classList.add('scrolled');
    } else {
        document.querySelector('.navbar').classList.remove('scrolled');
    }
});

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

function renderAdmissionSuccess(data) {
    admissionStatusTitle.textContent = 'Application Received';
    admissionStatusText.innerHTML = `
        Thank you, <strong>${data.name}</strong>. Your request for Grade <strong>${data.grade}</strong> has been submitted.
        <br />
        We will contact you at <strong>${data.email}</strong> or <strong>${data.phone}</strong>.
    `;
}

function renderFeeNotice(notice, studentId) {
    if (notice) {
        feeNoticeTitle.textContent = `Fee Notice for ${notice.student}`;
        feeNoticeBody.innerHTML = `
            <p><strong>Grade:</strong> ${notice.grade}</p>
            <p><strong>Amount Due:</strong> ${notice.due}</p>
            <p><strong>Due Date:</strong> ${notice.dueDate}</p>
            <p>Present this notice at the school office or use the online portal for payment.</p>
        `;
    } else {
        feeNoticeTitle.textContent = 'No Notice Found';
        feeNoticeBody.innerHTML = `
            <p>We could not find a fee notice for student ID <strong>${studentId}</strong>. Please verify the ID and try again.</p>
        `;
    }
}

admissionForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(admissionForm);
    const data = {
        name: formData.get('name').trim(),
        grade: formData.get('grade').trim(),
        email: formData.get('email').trim(),
        phone: formData.get('phone').trim(),
        message: formData.get('message').trim(),
    };

    if (!data.name || !data.grade || !data.email || !data.phone) {
        admissionStatusTitle.textContent = 'Submission Required';
        admissionStatusText.textContent = 'Please fill in all required fields before submitting the application.';
        return;
    }

    renderAdmissionSuccess(data);
    admissionForm.reset();
});

feeForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(feeForm);
    const studentId = formData.get('student_id').trim().toUpperCase();
    const notice = feeNotices[studentId] || null;

    renderFeeNotice(notice, studentId);
});
