// Data model: schedule per day
// Each entry: { from: "08:00", to: "10:00", course: "...", instructor: "...", type: "محاضرة"|"سكشن", location: "..." }

const weeklySchedule = {
  السبت: [
    { from: "14:10", to: "15:50", course: "الوسائط المتعددة", instructor: "د/ سماء شهيب و د/ شاهنده الخولي", type: "محاضرة", location: "مدرج 2" },
    { from: "16:00", to: "17:40", course: "إدارة المشروعات", instructor: "م/ خلود صلاح", type: "سكشن", location: "D8" },
    { from: "17:50", to: "19:30", course: "قواعد البيانات الموزعة", instructor: "م/ محمود سعيد", type: "سكشن", location: "B5" }
  ],
  الأحد: [
    { from: "14:10", to: "15:50", course: "إدارة المشروعات", instructor: "د/ حازم البكري و د/ سمير عبد الرازق", type: "محاضرة", location: "مدرج 1" },
    { from: "16:00", to: "17:40", course: "نظم المعلومات الإدارية", instructor: "م/ تيسير مصطفى", type: "سكشن", location: "D8" },
    { from: "17:50", to: "19:30", course: "الحسابات المتنقلة", instructor: "م/ محمد السيد", type: "سكشن", location: "B2" }
  ],
  الإثنين: [],
  الثلاثاء: [
    { from: "12:20", to: "14:00", course: "الوسائط المتعددة", instructor: "م/ نورا عبد الناصر", type: "سكشن", location: "C3" },
    { from: "14:10", to: "15:50", course: "نظم المعلومات الإدارية", instructor: "د/ شاهنده الخولي", type: "محاضرة", location: "مدرج 3" }
  ],
  الأربعاء: [
    { from: "12:20", to: "14:00", course: "الحسابات المتنقلة", instructor: "د/ نهى هيكل", type: "محاضرة", location: "مدرج 3" },
    { from: "14:10", to: "15:50", course: "قواعد البيانات الموزعة", instructor: "د/ نجوى العربي", type: "محاضرة", location: "مدرج 3" }
  ],
  الخميس: [],
  الجمعة: []
};

function renderSchedule(day) {
  const container = document.getElementById("scheduleContainer");
  const title = document.getElementById("scheduleTitle");
  title.textContent = `جدول يوم ${day}`;

  const entries = weeklySchedule[day] || [];
  if (!entries.length) {
    container.className = "schedule-container empty";
    container.innerHTML = '<div class="empty-state">لا يوجد محاضرات أو سكاشن في هذا اليوم</div>';
    return;
  }

  container.className = "schedule-container";
  function formatTime12(time24) {
    const [hStr, m] = time24.split(":");
    let h = Number(hStr);
    const isPM = h >= 12;
    const period = isPM ? "م" : "ص";
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${m} ${period}`;
  }
  const rowsHtml = entries
    .map((e) => {
      const time = `${formatTime12(e.from)} - ${formatTime12(e.to)}`;
      const typeBadge = `<span class="badge">${e.type}</span>`;
      return `
        <tr>
          <td>${time}</td>
          <td>${e.course}</td>
          <td>${e.instructor}</td>
          <td>${typeBadge}</td>
          <td>${e.location}</td>
        </tr>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="table-wrapper">
      <table class="schedule-table" aria-label="الجدول">
        <thead>
          <tr>
            <th>الوقت</th>
            <th>المادة</th>
            <th>الدكتور</th>
            <th>النوع</th>
            <th>المكان</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>
  `;
}

function setupDayClicks() {
  const buttons = document.querySelectorAll(".day-card");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      const day = btn.getAttribute("data-day");
      renderSchedule(day);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupDayClicks();
});


