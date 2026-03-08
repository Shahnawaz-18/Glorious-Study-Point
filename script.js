// ============================================================
// DATA
// ============================================================
const NOTICES = [
  {id:1,title:"Half Yearly Exam Schedule",desc:"Half yearly exams for Class 10 & 12 will begin from 15th November 2025. Admit cards will be distributed 3 days before.",date:"01 Nov 2025",tag:"exam",color:"badge-red",full:"Exam timetable: Physics - 15 Nov, Chemistry - 17 Nov, Maths - 19 Nov, Biology - 21 Nov, English - 23 Nov. Students must carry their admit card and school ID. No electronic devices allowed."},
  {id:2,title:"Fee Submission Reminder",desc:"Last date for fee submission is 10th November 2025. Late fee of Rs.100/day will be charged after due date.",date:"28 Oct 2025",tag:"fee",color:"badge-yellow",full:"Fee can be submitted via cash, UPI, or bank transfer. UPI ID: brightfuture@upi. Bank: HDFC Bank, A/C: 1234567890, IFSC: HDFC0001234. Please submit fee receipt to the office after payment."},
  {id:3,title:"New Batch Starting",desc:"New batch for Class 12 (Science) starting from 1st December 2025. Morning and evening slots available.",date:"25 Oct 2025",tag:"batch",color:"badge-green",full:"Morning batch: 7AM - 9AM. Evening batch: 5PM - 7PM. Subjects covered: Physics, Chemistry, Maths, Biology. Batch size limited to 25 students. Register early to confirm your seat. Call +91-99999-99999 for registration."},
  {id:4,title:"Diwali Holiday Notice",desc:"Institute will remain closed from 1st Nov to 5th Nov 2025 on account of Diwali festival.",date:"22 Oct 2025",tag:"holiday",color:"badge-purple",full:"The institute will be closed from 1st November to 5th November 2025. Regular classes will resume from 6th November 2025. Students are advised to complete their holiday homework during this period. Happy Diwali to all students and parents!"},
  {id:5,title:"Class 10 Result Declared",desc:"Class 10 board exam results have been declared. Our students achieved outstanding results with 95% pass rate.",date:"20 Oct 2025",tag:"result",color:"badge-blue",full:"Congratulations to all Class 10 students! This year's results: 95% pass rate, 45 students scored above 90%, 12 students scored above 95%, Top scorer: Priya Sharma with 98.6%. Special felicitation ceremony will be held on 25th October 2025."},
  {id:6,title:"Parent Teacher Meeting",desc:"PTM scheduled for 12th November 2025 from 10AM to 1PM. All parents are requested to attend.",date:"18 Oct 2025",tag:"exam",color:"badge-red",full:"Parent Teacher Meeting will be held on 12th November 2025 from 10:00 AM to 1:00 PM. Parents can discuss their child's progress, attendance, and performance with respective subject teachers. Please bring your child's test copies and attendance record. Prior appointment is not required."},
  {id:7,title:"Free Demo Class",desc:"Free demo class for new admissions every Saturday from 10AM to 12PM. No registration required.",date:"15 Oct 2025",tag:"batch",color:"badge-green",full:"Free demo classes are conducted every Saturday from 10:00 AM to 12:00 PM for students interested in admission. Topics covered: Introduction to our teaching methodology, sample lecture, doubt session. Students of Class 9, 10, 11, and 12 are welcome. Bring your previous year marksheet."},
  {id:8,title:"Study Material Available",desc:"Updated study material for Class 12 Physics and Chemistry now available at the institute office.",date:"12 Oct 2025",tag:"batch",color:"badge-blue",full:"New study material for Class 12 includes: Chapter-wise notes, Important formulas, Previous year questions (2015-2025), Sample papers, NCERT solutions. Cost: Rs.500 for complete set. Available at the institute office from Monday to Saturday, 9AM to 6PM."},
  {id:9,title:"Online Classes Update",desc:"Online classes will now be conducted via Google Meet. New links will be shared on WhatsApp group.",date:"10 Oct 2025",tag:"batch",color:"badge-purple",full:"From 1st November 2025, all online classes will be conducted via Google Meet instead of Zoom. New meeting links will be shared on the WhatsApp group every morning by 7:30 AM. Students must join with their full name. Classes will be recorded and shared for revision purposes."}
];

const TOPPERS = [
  {
    id: 1,
    name: "Ayesha Khan",
    class: "12",
    marks: "98.6%",
    subject: "PCM",
    year: "2025",
    rank: 1,
    img: "images/Students/ayesha.jpg?text=Ayesha",
  },
  {
    id: 2,
    name: "Ahmed Ali",
    class: "10",
    marks: "97.8%",
    subject: "All Subjects",
    year: "2025",
    rank: 1,
    img: "images/Students/ahmed.jpg?text=Ahmed",
  },
  {
    id: 3,
    name: "Fatima Noor",
    class: "12",
    marks: "96.4%",
    subject: "PCB",
    year: "2025",
    rank: 2,
    img: "images/Students/fatima.jpg?text=Fatima",
  },
  {
    id: 4,
    name: "Mohammed Zaid",
    class: "10",
    marks: "95.8%",
    subject: "All Subjects",
    year: "2025",
    rank: 2,
    img: "images/Students/zaid.jpg?text=Zaid",
  },
  {
    id: 5,
    name: "Zara Sheikh",
    class: "12",
    marks: "94.2%",
    subject: "PCM",
    year: "2025",
    rank: 3,
    img: "images/Students/zara.jpg?text=Zara",
  },
  {
    id: 6,
    name: "Imran Hussain",
    class: "10",
    marks: "93.6%",
    subject: "All Subjects",
    year: "2025",
    rank: 3,
    img: "images/Students/imran.jpg?text=Imran",
  },
  {
    id: 7,
    name: "Sana Rahman",
    class: "12",
    marks: "92.8%",
    subject: "PCB",
    year: "2024",
    rank: 1,
    img: "images/Students/sana.jpg?text=Sana",
  },
  {
    id: 8,
    name: "Faizan Khan",
    class: "10",
    marks: "91.4%",
    subject: "All Subjects",
    year: "2024",
    rank: 1,
    img: "images/Students/faizan.jpg?text=Faizan",
  },
  {
    id: 9,
    name: "Hiba Ansari",
    class: "12",
    marks: "90.6%",
    subject: "PCM",
    year: "2024",
    rank: 2,
    img: "images/Students/hiba.jpg?text=Hiba",
  },
  {
    id: 10,
    name: "Arman Malik",
    class: "10",
    marks: "89.8%",
    subject: "All Subjects",
    year: "2024",
    rank: 2,
    img: "images/Students/arman.jpg?text=Arman",
  },
  {
    id: 11,
    name: "Alina Siddiqui",
    class: "12",
    marks: "88.4%",
    subject: "PCB",
    year: "2024",
    rank: 3,
    img: "images/Students/alina.jpg?text=Alina",
  },
  {
    id: 12,
    name: "Yusuf Qureshi",
    class: "10",
    marks: "87.6%",
    subject: "All Subjects",
    year: "2024",
    rank: 3,
    img: "images/Students/yusuf.jpg?text=Yusuf",
  },
];

const TEACHERS = [
  {
    id: 1,
    name: "Mr. Sakil Ahmad",
    subject: "Mathematics",
    exp: "12 Years",
    qual: "M.Sc. Maths, B.Ed.",
    img: "images/Teachers/sakil.jpg?text=Sakil",
    desc: "Expert in Calculus, Algebra and Trigonometry. Known for making complex topics simple.",
  },
  {
    id: 2,
    name: "Mrs. Adeeba Khan",
    subject: "Physics",
    exp: "10 Years",
    qual: "M.Sc. Physics, B.Ed.",
    img: "images/Teachers/adeeba.jpg?text=Adeeba",
    desc: "Specializes in Mechanics and Electromagnetism. Excellent track record in board results.",
  },
  {
    id: 3,
    name: "Mr. Shahnawaz Akhtar",
    subject: "Chemistry",
    exp: "14 Years",
    qual: "M.Sc. Chemistry, B.Ed.",
    img: "images/Teachers/shahnawaz.jpg?text=Shahnawaz",
    desc: "Expert in Organic and Inorganic Chemistry. Simplifies reactions with easy mnemonics.",
  },
  {
    id: 4,
    name: "Mrs. Reshma Khan",
    subject: "Biology",
    exp: "9 Years",
    qual: "M.Sc. Biology, B.Ed.",
    img: "images/Teachers/reshma.jpg?text=Reshma",
    desc: "Specializes in Human Physiology and Genetics. Makes biology interesting with diagrams.",
  },
  {
    id: 5,
    name: "Mr. Anil Gupta",
    subject: "English",
    exp: "11 Years",
    qual: "M.A. English, B.Ed.",
    img: "images/Teachers/anil.jpg?text=Anil",
    desc: "Expert in Grammar, Writing Skills and Literature. Helps students score full marks in English.",
  },
  {
    id: 6,
    name: "Mrs. Kavita Singh",
    subject: "Hindi",
    exp: "8 Years",
    qual: "M.A. Hindi, B.Ed.",
    img: "images/Teachers/kavita.jpg?text=Kavita",
    desc: "Specializes in Hindi Grammar and Literature. Known for her interactive teaching style.",
  },
  {
    id: 7,
    name: "Mr. Mohd. Samim",
    subject: "Social Science",
    exp: "10 Years",
    qual: "M.A. History, B.Ed.",
    img: "images/Teachers/samim.jpg?text=Samim",
    desc: "Expert in History, Geography, Civics and Economics. Makes social science easy to remember.",
  },
  {
    id: 8,
    name: "Mrs. Meena Joshi",
    subject: "Computer Science",
    exp: "7 Years",
    qual: "MCA, B.Ed.",
    img: "images/Teachers/meena.webp?text=Meena",
    desc: "Specializes in Programming and Computer Fundamentals. Practical approach to teaching.",
  },
];

const TIMELINE = [
  {year:"2013",text:"Institute founded by Mr. Rajesh Kumar with just 20 students and 2 teachers."},
  {year:"2015",text:"Expanded to 3 classrooms. First batch of Class 12 achieved 100% pass rate."},
  {year:"2017",text:"Introduced NEET and JEE Foundation courses. Student strength crossed 200."},
  {year:"2019",text:"Won Best Local Coaching Award for the first time. New building inaugurated."},
  {year:"2021",text:"Launched online classes during pandemic. Served 500+ students digitally."},
  {year:"2022",text:"Won Excellence in Science Education Award. 100+ students scored 90%+."},
  {year:"2023",text:"Introduced crash courses and doubt-clearing sessions. Student count crossed 500/year."},
  {year:"2025",text:"Celebrating 12 years of excellence with 3000+ successful students."}
];

const EVENTS = [
  {name:"Half Yearly Exams",date:"15 Nov 2025",badge:"badge-red"},
  {name:"Parent Teacher Meeting",date:"12 Nov 2025",badge:"badge-blue"},
  {name:"Fee Last Date",date:"10 Nov 2025",badge:"badge-yellow"},
  {name:"New Batch Starts",date:"01 Dec 2025",badge:"badge-green"}
];

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function openModal(title, meta, bodyHTML) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalMeta").textContent = meta;
  document.getElementById("modalBody").innerHTML = bodyHTML;
  document.getElementById("modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal").classList.remove("open");
  document.body.style.overflow = "";
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3500);
}

function setError(id, msg) {
  const el = document.getElementById("err-" + id);
  if (el) el.textContent = msg;
}

function clearError(id) {
  const el = document.getElementById("err-" + id);
  if (el) el.textContent = "";
}

// ============================================================
// PARTICLES
// ============================================================
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const colors = ["#38bdf8","#818cf8","#34d399","#fbbf24","#fb7185"];
  for (let i = 0; i < 35; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width:${size}px;
      height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
      opacity:${Math.random()*0.4+0.1};
    `;
    container.appendChild(p);
  }
}

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// ============================================================
// FADE UP ANIMATION
// ============================================================
function initFadeUp() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.querySelector(".counter")) {
          animateCounters();
        }
        if (entry.target.querySelector(".marks-fill")) {
          entry.target.querySelectorAll(".marks-fill").forEach(bar => {
            const w = bar.getAttribute("data-width");
            setTimeout(() => bar.style.width = w + "%", 300);
          });
        }
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
}

// ============================================================
// THEME TOGGLE
// ============================================================
function initTheme() {
  const btn = document.getElementById("themeBtn");
  const saved = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  btn.textContent = saved === "dark" ? "☀️" : "🌙";
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    btn.textContent = next === "dark" ? "☀️" : "🌙";
    showToast(next === "dark" ? "🌙 Dark mode on" : "☀️ Light mode on");
  });
}

// ============================================================
// MOBILE NAV
// ============================================================
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const mobnav = document.getElementById("mobnav");
  hamburger.addEventListener("click", () => {
    mobnav.classList.toggle("open");
  });
  mobnav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobnav.classList.remove("open");
    });
  });
}

// ============================================================
// TICKER
// ============================================================
function buildTicker() {
  const track = document.getElementById("tickerTrack");
  if (!track) return;
  const items = NOTICES.map(n => `<span class="ticker-item">📌 ${n.title}</span>`).join("");
  track.innerHTML = items + items;
}

// ============================================================
// UPCOMING EVENTS
// ============================================================
function buildEvents() {
  const container = document.getElementById("upcomingEvents");
  if (!container) return;
  container.innerHTML = EVENTS.map(e => `
    <div class="events-item">
      <span>${e.name}</span>
      <span class="badge ${e.badge}">${e.date}</span>
    </div>
  `).join("");
}

// ============================================================
// HIGHLIGHT CARD
// ============================================================
function buildHighlight() {
  const notice = NOTICES[0];
  document.getElementById("hlText").textContent = notice.title + " — " + notice.desc;
  document.getElementById("hlTag").textContent = notice.tag.toUpperCase();
  document.getElementById("hlBtn").addEventListener("click", () => {
    openModal(notice.title, "📅 " + notice.date + " · " + notice.tag.toUpperCase(), `<p>${notice.full}</p>`);
  });
}

// ============================================================
// NOTICE CARDS
// ============================================================
let currentNoticeFilter = "all";

function buildNotices(filter = "all", search = "") {
  const grid = document.getElementById("noticeGrid");
  if (!grid) return;
  let filtered = NOTICES;
  if (filter !== "all") filtered = filtered.filter(n => n.tag === filter);
  if (search.trim()) filtered = filtered.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.desc.toLowerCase().includes(search.toLowerCase())
  );
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted)">No notifications found.</div>`;
    return;
  }
  grid.innerHTML = filtered.map(n => `
    <div class="notice-card fade-up">
      <div class="notice-top">
        <span class="notice-title">${n.title}</span>
        <span class="badge ${n.color}">${n.tag.toUpperCase()}</span>
      </div>
      <p class="notice-desc">${n.desc}</p>
      <div class="notice-bottom">
        <span class="notice-date">📅 ${n.date}</span>
        <button class="btn btn-primary btn-sm" onclick="openModal('${n.title}','📅 ${n.date} · ${n.tag.toUpperCase()}','<p>${n.full}</p>')">Read More</button>
      </div>
    </div>
  `).join("");
  initFadeUp();
}

function initNoticeTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentNoticeFilter = btn.getAttribute("data-filter");
      buildNotices(currentNoticeFilter, document.getElementById("noticeSearch").value);
    });
  });
  document.getElementById("noticeSearch").addEventListener("input", e => {
    buildNotices(currentNoticeFilter, e.target.value);
  });
}

// ============================================================
// TOPPERS PODIUM
// ============================================================
function buildPodium(toppers) {
  const podium = document.getElementById("topperPodium");
  if (!podium) return;
  const top3 = toppers.filter(t => t.year === "2025").slice(0, 3);
  if (top3.length < 3) { podium.innerHTML = ""; return; }
  const order = [top3[1], top3[0], top3[2]];
  const medals = ["🥈", "🥇", "🥉"];
  const classes = ["podium-2", "podium-1", "podium-3"];
  const heights = [60, 80, 45];
  podium.innerHTML = order.map((t, i) => `
    <div class="podium-item ${classes[i]}">
      <img class="podium-img" src="${t.img}" alt="${t.name}"/>
      <div class="podium-name">${t.name}</div>
      <div class="podium-marks">${t.marks}</div>
      <div class="podium-block" style="height:${heights[i]}px">${medals[i]}</div>
    </div>
  `).join("");
}

// ============================================================
// TOPPERS GRID
// ============================================================
function buildToppers(filter = "all") {
  const grid = document.getElementById("topperGrid");
  if (!grid) return;
  let filtered = filter === "all" ? TOPPERS : TOPPERS.filter(t => t.class === filter);
  buildPodium(filtered);
  const marksNum = t => parseFloat(t.marks);
  grid.innerHTML = filtered.map(t => {
    const pct = marksNum(t);
    const rankColor = t.rank === 1 ? "badge-yellow" : t.rank === 2 ? "badge-blue" : "badge-green";
    return `
      <div class="person-card fade-up">
        <img class="person-img" src="${t.img}" alt="${t.name}"/>
        <div class="person-body">
          <div class="person-name">${t.name}</div>
          <div class="person-meta">Class ${t.class} · ${t.subject} · ${t.year}</div>
          <div class="marks-bar"><div class="marks-fill" data-width="${pct}" style="width:0%"></div></div>
          <div class="person-row">
            <span class="badge ${rankColor}">Rank ${t.rank}</span>
            <strong style="color:var(--green)">${t.marks}</strong>
          </div>
        </div>
      </div>
    `;
  }).join("");
  initFadeUp();
}

function initTopperFilter() {
  document.getElementById("topperFilter").addEventListener("change", e => {
    buildToppers(e.target.value);
  });
}

// ============================================================
// TEACHERS
// ============================================================
function buildTeachers() {
  const grid = document.getElementById("teacherGrid");
  if (!grid) return;
  grid.innerHTML = TEACHERS.map(t => `
    <div class="person-card fade-up">
      <img class="person-img" src="${t.img}" alt="${t.name}"/>
      <div class="person-body">
        <div class="person-name">${t.name}</div>
        <div class="person-meta">${t.subject}</div>
        <div class="person-meta">${t.qual}</div>
        <div class="person-row">
          <span class="badge badge-blue">${t.exp}</span>
          <button class="btn btn-primary btn-sm" onclick="openModal('${t.name}','${t.subject} · ${t.exp}','<p>${t.desc}</p><p><strong>Qualification:</strong> ${t.qual}</p><p><strong>Experience:</strong> ${t.exp}</p>')">Profile</button>
        </div>
      </div>
    </div>
  `).join("");
  initFadeUp();
}

// ============================================================
// TIMELINE
// ============================================================
function buildTimeline() {
  const tl = document.getElementById("timeline");
  if (!tl) return;
  tl.innerHTML = TIMELINE.map(
    (item) => `
    <div class="tl-item fade-up">
      <div class="tl-dot"></div>
      <div class="tl-year">${item.year}</div>
      <div class="tl-text">${item.text}</div>
    </div>
  `,
  ).join("");
  initFadeUp();
}

// ============================================================
// FORM VALIDATION & SUBMIT
// ============================================================
function validateForm() {
  let valid = true;

  const sName = document.getElementById("sName").value.trim();
  const sClass = document.getElementById("sClass").value;
  const sPhone = document.getElementById("sPhone").value.trim();
  const sEmail = document.getElementById("sEmail").value.trim();
  const sCourse = document.getElementById("sCourse").value;
  const sCity = document.getElementById("sCity").value.trim();
  const sParent = document.getElementById("sParent").value.trim();

  clearError("sName");
  clearError("sClass");
  clearError("sPhone");
  clearError("sEmail");
  clearError("sCourse");
  clearError("sCity");
  clearError("sParent");

  if (sName.length < 2) {
    setError("sName", "Please enter a valid name (min 2 characters)");
    valid = false;
  }
  if (!sClass) {
    setError("sClass", "Please select a class");
    valid = false;
  }
  if (!/^[6-9]\d{9}$/.test(sPhone)) {
    setError("sPhone", "Please enter a valid 10-digit mobile number");
    valid = false;
  }
  if (sEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail)) {
    setError("sEmail", "Please enter a valid email address");
    valid = false;
  }
  if (!sCourse) {
    setError("sCourse", "Please select a course");
    valid = false;
  }
  if (sCity.length < 2) {
    setError("sCity", "Please enter your city");
    valid = false;
  }
  if (sParent.length < 2) {
    setError("sParent", "Please enter parent/guardian name");
    valid = false;
  }

  return valid;
}

function initForm() {
  const form = document.getElementById("enquiryForm");
  const resetBtn = document.getElementById("resetBtn");
  const formStatus = document.getElementById("formStatus");
  const enquiryCount = document.getElementById("enquiryCount");

  // Load saved count
  const saved = JSON.parse(localStorage.getItem("enquiries") || "[]");
  if (enquiryCount) enquiryCount.textContent = saved.length;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateForm()) {
      formStatus.textContent = "❌ Please fix the errors above.";
      formStatus.className = "form-status error";
      return;
    }

    const data = {
      id: Date.now(),
      name: document.getElementById("sName").value.trim(),
      class: document.getElementById("sClass").value,
      phone: document.getElementById("sPhone").value.trim(),
      email: document.getElementById("sEmail").value.trim(),
      course: document.getElementById("sCourse").value,
      city: document.getElementById("sCity").value.trim(),
      parent: document.getElementById("sParent").value.trim(),
      school: document.getElementById("sSchool").value.trim(),
      message: document.getElementById("sMsg").value.trim(),
      date: new Date().toLocaleDateString("en-IN"),
    };

    const enquiries = JSON.parse(localStorage.getItem("enquiries") || "[]");
    enquiries.push(data);
    localStorage.setItem("enquiries", JSON.stringify(enquiries));

    if (enquiryCount) enquiryCount.textContent = enquiries.length;

    formStatus.textContent =
      "✅ Enquiry submitted successfully! We will contact you within 24 hours.";
    formStatus.className = "form-status success";

    showToast("🎉 Enquiry submitted successfully!");

    // Launch confetti
    launchConfetti();

    form.reset();

    setTimeout(() => {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }, 6000);
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    [
      "sName",
      "sClass",
      "sPhone",
      "sEmail",
      "sCourse",
      "sCity",
      "sParent",
    ].forEach((id) => clearError(id));
    formStatus.textContent = "";
    formStatus.className = "form-status";
    showToast("🔄 Form reset!");
  });

  // View enquiries button
  const viewBtn = document.getElementById("viewEnquiries");
  if (viewBtn) {
    viewBtn.addEventListener("click", () => {
      const list = JSON.parse(localStorage.getItem("enquiries") || "[]");
      if (list.length === 0) {
        openModal(
          "Saved Enquiries",
          "No enquiries yet",
          "<p class='muted'>No enquiries have been submitted yet.</p>",
        );
        return;
      }
      const html = list
        .map(
          (e) => `
        <div style="padding:12px;border:1px solid var(--border);border-radius:12px;margin-bottom:10px;background:var(--card)">
          <strong>${e.name}</strong> — Class ${e.class} — ${e.course}<br/>
          <span style="color:var(--muted);font-size:.85rem">📞 ${e.phone} · 📍 ${e.city} · 📅 ${e.date}</span>
        </div>
      `,
        )
        .join("");
      openModal("Saved Enquiries", `Total: ${list.length} enquiries`, html);
    });
  }
}

// ============================================================
// CONFETTI
// ============================================================
function launchConfetti() {
  const colors = [
    "#38bdf8",
    "#818cf8",
    "#34d399",
    "#fbbf24",
    "#fb7185",
    "#f472b6",
  ];
  for (let i = 0; i < 80; i++) {
    const conf = document.createElement("div");
    conf.style.cssText = `
      position:fixed;
      top:-10px;
      left:${Math.random() * 100}vw;
      width:${Math.random() * 10 + 5}px;
      height:${Math.random() * 10 + 5}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
      z-index:9999;
      pointer-events:none;
      animation:confettiFall ${Math.random() * 2 + 2}s ease forwards;
      animation-delay:${Math.random() * 0.5}s;
    `;
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 4000);
  }

  // Add confetti animation if not exists
  if (!document.getElementById("confettiStyle")) {
    const style = document.createElement("style");
    style.id = "confettiStyle";
    style.textContent = `
      @keyframes confettiFall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// ============================================================
// MODAL
// ============================================================
function initModal() {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document
    .getElementById("modalBackdrop")
    .addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ============================================================
// ACTIVE NAV ON SCROLL
// ============================================================
function initActiveNav() {
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".nav a, .mobnav a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.style.color = "";
      link.style.background = "";
      if (link.getAttribute("href") === "#" + current) {
        link.style.color = "var(--primary)";
      }
    });
  });
}

// ============================================================
// SCROLL TO TOP BUTTON
// ============================================================
function initScrollTop() {
  const btn = document.createElement("button");
  btn.innerHTML = "⬆";
  btn.style.cssText = `
    position:fixed;
    bottom:80px;
    right:24px;
    z-index:400;
    width:44px;
    height:44px;
    border-radius:50%;
    border:1px solid var(--border);
    background:var(--glass);
    backdrop-filter:blur(10px);
    color:var(--text);
    font-size:1.1rem;
    cursor:pointer;
    display:none;
    align-items:center;
    justify-content:center;
    box-shadow:var(--shadow);
    transition:all .3s;
  `;
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 400 ? "flex" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ============================================================
// FOOTER YEAR
// ============================================================
function setYear() {
  const el = document.getElementById("yr");
  if (el) el.textContent = new Date().getFullYear();
}

// ============================================================
// INIT ALL
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  initTheme();
  initMobileNav();
  buildTicker();
  buildEvents();
  buildHighlight();
  buildNotices();
  initNoticeTabs();
  buildToppers();
  initTopperFilter();
  buildTeachers();
  buildTimeline();
  initForm();
  initModal();
  initFadeUp();
  initActiveNav();
  initScrollTop();
  setYear();

  // Animate counters on load
  setTimeout(animateCounters, 500);

  // Close mobile nav on link click
  document.querySelectorAll(".mobnav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("mobnav").classList.remove("open");
    });
  });

  // Marks bar animation on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".marks-fill").forEach((bar) => {
            const w = bar.getAttribute("data-width");
            if (w)
              setTimeout(() => {
                bar.style.width = w + "%";
              }, 300);
          });
        }
      });
    },
    { threshold: 0.2 },
  );

  document
    .querySelectorAll(".person-card")
    .forEach((card) => observer.observe(card));

  console.log(
    "✅ Bright Future Coaching Institute website loaded successfully!",
  );
});