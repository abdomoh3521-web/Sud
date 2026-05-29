// بيانات النظام والمهام الفعالة
let AppTasks = [
    { id: 1, title: 'المتتاليات والمتسلسلات', subject: 'math', done: false, date: 'الأحد' },
    { id: 2, title: 'الاتزان الكيميائي', subject: 'chem', done: false, date: 'الأحد' }
];

// أيقونات الـ SVG المخصصة لكل مادة لمحاكاة التطبيق الحقيقي
const SVGIcons = {
    math: `<svg class="subject-svg-icon" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0-2-.9-2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>`,
    chem: `<svg class="subject-svg-icon" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0-2-.9-2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>`,
    phys: `<svg class="subject-svg-icon" viewBox="0 0 24 24"><path d="M12 21.04c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9-4.03 9-9 9z"/></svg>`,
    bio: `<svg class="subject-svg-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L12 15v5c0 .34.1.66.27.93z"/></svg>`,
    eng: `<svg class="subject-svg-icon" viewBox="0 0 24 24"><path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-1.04z"/></svg>`
};

const SubjectNames = { math: 'الرياضيات', chem: 'الكيمياء', phys: 'الفيزياء', bio: 'الأحياء', eng: 'اللغة الإنجليزية' };

// تحديث وعرض لوحة التحكم بالكامل
function renderDashboard() {
    const container = document.getElementById('tasksContainer');
    container.innerHTML = '';

    let doneCount = 0;

    AppTasks.forEach(task => {
        if(task.done) doneCount++;

        const item = document.createElement('div');
        item.className = `schedule-item ${task.done ? 'task-done' : ''}`;
        item.innerHTML = `
            ${SVGIcons[task.subject] || SVGIcons.math}
            <div class="task-details">
                <h4>${SubjectNames[task.subject]}</h4>
                <p>${task.title}</p>
            </div>
            ${task.done ? '<span class="task-done-badge">✓ تم الانتهاء</span>' : `<button class="btn-complete" onclick="completeTask(${task.id})">إنجاز</button>`}
        `;
        container.appendChild(item);
    });

    // العمليات الحسابية لمؤشرات الأداء الفعلي
    const total = AppTasks.length;
    const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

    document.getElementById('totalHours').innerText = total;
    document.getElementById('doneHours').innerText = doneCount;
    document.getElementById('remainingTasks').innerText = total - doneCount;
    
    document.getElementById('dailyPercent').innerText = percent + '%';
    document.getElementById('dailyBarFill').style.width = percent + '%';
    document.getElementById('dailyStatText').innerText = `${doneCount} من ${total} مهام منجزة`;

    updateWeeklyChart(percent);
}

// إضافة مهمة مخصصة
function addNewTask() {
    const titleInput = document.getElementById('taskInput');
    const subjectSelect = document.getElementById('subjectSelect');

    if(titleInput.value.trim() === "") return;

    AppTasks.push({
        id: Date.now(),
        title: titleInput.value.trim(),
        subject: subjectSelect.value,
        done: false,
        date: 'الأحد'
    });

    titleInput.value = '';
    renderDashboard();
    triggerNotification("تم إضافة مهمة جديدة بنجاح!");
}

// إنهاء ومعالجة المهمة وربطها بالرسم البياني للأسبوع
function completeTask(id) {
    const task = AppTasks.find(t => t.id === id);
    if(task) {
        task.done = true;
        renderDashboard();
        triggerNotification(`رائع! أنجزت مهمة ${SubjectNames[task.subject]}`);
    }
}

// رسم بياني تفاعلي حقيقي يعتمد على تقدم الطالب الفعلي وليس ممتلئاً تلقائياً
function updateWeeklyChart(currentProgress) {
    const columns = document.querySelectorAll('#weeklyChart .bar');
    // نطبق التقدم الفعلي لليوم الحالي (على سبيل المثال الأحد) ليرتفع العمود ديناميكياً
    columns[1].style.height = currentProgress + '%'; 
    
    const badge = document.getElementById('chartBadge');
    if(currentProgress > 0 && currentProgress < 100) {
        badge.innerText = `🔥 أداء جيد جداً! تقدمك الحالي اليوم هو ${currentProgress}%`;
    } else if(currentProgress === 100) {
        badge.innerText = `🏆 مذهل يا عبد الرحمن! لقد أنهيت خطة اليوم بالكامل!`;
    }
}

// مؤقت بومودورو المرن بالتحكم الكامل في التوقيت
let pomodoroSeconds = 45 * 60;
let timerInterval = null;

function applyCustomTime() {
    const minInput = document.getElementById('customMinutes').value;
    pomodoroSeconds = parseInt(minInput) * 60;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const m = Math.floor(pomodoroSeconds / 60);
    const s = pomodoroSeconds % 60;
    document.getElementById('pomodoroDisplay').innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
}

function togglePomodoro() {
    const btn = document.getElementById('timerBtn');
    if(timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.innerText = "ابدأ الجلسة";
    } else {
        btn.innerText = "إيقاف مؤقت";
        timerInterval = setInterval(() => {
            if(pomodoroSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                btn.innerText = "ابدأ الجلسة";
                triggerNotification("انتهت جلسة التركيز! خذ قسطاً من الراحة.");
                alert("جلسة بومودورو المحددة انتهت!");
                return;
            }
            pomodoroSeconds--;
            updateTimerDisplay();
        }, 1000);
    }
}

// نظام الإشعارات الداخلي للموقع
function triggerNotification(msg) {
    if (Notification.permission === "granted") {
        new Notification("StudyOS", { body: msg, icon: "icon.png" });
    }
}

// كود تثبيت التطبيق وتفعيله كـ PWA على الموبايل والكمبيوتر تلبية لطلبك
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const installBtn = document.getElementById('pwaInstallBtn');
    if(installBtn) installBtn.style.display = 'flex';
});

document.getElementById('pwaInstallBtn')?.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            document.getElementById('pwaInstallBtn').style.display = 'none';
        }
        deferredPrompt = null;
    }
});

// التشغيل الأولي عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    updateTimerDisplay();
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }
});