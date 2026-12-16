/* SURA HASH AI — JavaScript */

const LOGIN_USER = "hash robot";
const LOGIN_PASS = "1535";

const translations = {
  en: {
    dashboard:"Dashboard", assistant:"AI Assistant", study:"Study Center",
    projects:"Projects", notes:"Notes", profile:"Profile",
    settings:"Settings", logout:"Logout", utilities:"Utilities",
    calculator:"Calculator", translator:"Translator", timer:"Timer",
    welcome:"Welcome to your workspace", username:"Username",
    password:"Password", login:"Login", tagline:"Your ideas, tools, and learning in one place.",
    overview:"Overview", quick:"Quick actions", totalProjects:"Projects",
    totalNotes:"Notes", subjects:"Study subjects", createProject:"Create project",
    createNote:"Create note", openStudy:"Open Study Center", title:"Title",
    description:"Description", save:"Save", delete:"Delete",
    language:"Language", privacy:"Privacy", clearData:"Clear data",
    profileName:"Profile name", uploadPhoto:"Upload photo",
    message:"Write a message…", send:"Send", newProject:"New project",
    newNote:"New note", subject:"Subject", assignments:"Assignments",
    chat:"Study Chat", rooms:"Study Rooms", addSubject:"Add subject",
    addAssignment:"Add assignment", progress:"Progress",
    empty:"Nothing here yet.", aiDemo:"This is a demo assistant. It is not connected to a live AI service.",
    enterTitle:"Please enter a title", logoutConfirm:"Log out?",
    clearConfirm:"Clear all projects and notes?", translate:"Translate",
    start:"Start", stop:"Stop", reset:"Reset", minutes:"Minutes",
    seconds:"Seconds", translateFrom:"From", translateTo:"To"
  },
  am: {
    dashboard:"ዳሽቦርድ", assistant:"AI ረዳት", study:"የትምህርት ማዕከል",
    projects:"ፕሮጀክቶች", notes:"ማስታወሻዎች", profile:"ፕሮፋይል",
    settings:"ቅንብሮች", logout:"ውጣ", utilities:"መሳሪያዎች",
    calculator:"ካልኩሌተር", translator:"ተርጓሚ", timer:"ቆጣሪ",
    welcome:"ወደ የስራ ቦታዎ እንኳን ደህና መጡ",
    username:"የተጠቃሚ ስም", password:"የይለፍ ቃል",
    login:"ግባ", tagline:"ሀሳቦችዎ፣ መሳሪያዎችዎ እና ትምህርትዎ በአንድ ቦታ።",
    overview:"አጠቃላይ እይታ", quick:"ፈጣን ተግባራት",
    totalProjects:"ፕሮጀክቶች", totalNotes:"ማስታወሻዎች",
    subjects:"የትምህርት ዘርፎች", createProject:"ፕሮጀክት ፍጠር",
    createNote:"ማስታወሻ ፍጠር", openStudy:"የትምህርት ማዕከል ክፈት",
    title:"ርዕስ", description:"መግለጫ", save:"አስቀምጥ",
    delete:"ሰርዝ", language:"ቋንቋ", privacy:"ግላዊነት",
    clearData:"ዳታ አጽዳ", profileName:"የፕሮፋይል ስም",
    uploadPhoto:"ፎቶ ጫን", message:"መልእክት ጻፍ…",
    send:"ላክ", newProject:"አዲስ ፕሮጀክት",
    newNote:"አዲስ ማስታወሻ", subject:"ትምህርት",
    assignments:"የቤት ስራ", chat:"የትምህርት ቻት",
    rooms:"የትምህርት ክፍሎች", addSubject:"ትምህርት ጨምር",
    addAssignment:"ስራ ጨምር", progress:"እድገት",
    empty:"እስካሁን ምንም የለም።",
    aiDemo:"ይህ ረዳት ከቀጥታ AI አገልግሎት ጋር አልተገናኘም።",
    enterTitle:"ርዕስ ያስገቡ", logoutConfirm:"መውጣት?",
    clearConfirm:"ሁሉንም ፕሮጀክቶችና ማስታወሻዎች ያጽዱ?",
    translate:"ተርጉም", start:"ጀምር", stop:"አቁም",
    reset:"ዳግም", minutes:"ደቂቃዎች", seconds:"ሰከንዶች",
    translateFrom:"ከ", translateTo:"ወደ"
  },
  om: {
    dashboard:"Daashboordii", assistant:"Gargaaraa AI",
    study:"Giddugala Barnootaa", projects:"Pirojektoota",
    notes:"Yaadannoo", profile:"Profaayilii", settings:"Qindaa'ina",
    logout:"Ba'i", utilities:"Meeshaalee", calculator:"Herregaa",
    translator:"Hiikaa", timer:"Sa'aatii", welcome:"Baga gara bakka hojii dhuftan",
    username:"Maqaa fayyadamaa", password:"Jecha iccitii",
    login:"Seeni", title:"Mata-duree", description:"Ibsa",
    save:"Olkaa'i", delete:"Haqi", language:"Afaan",
    message:"Ergaa barreessi…", send:"Ergi",
    newProject:"Pirojektii haaraa", newNote:"Yaadannoo haaraa",
    translate:"Hiiki", start:"Jalqabi", stop:"Dhaabi", reset:"Irra deebi'i"
  },
  so: {
    dashboard:"Dashboard", assistant:"AI Caawiye",
    study:"Xarunta Waxbarashada", projects:"Mashaariic",
    notes:"Qoraallo", profile:"Profile", settings:"Dejinta",
    logout:"Ka bax", utilities:"Qalab", calculator:"Xisaabiye",
    translator:"Turjubaan", timer:"Saacad", welcome:"Ku soo dhowow goobtaada",
    username:"Magaca isticmaalaha", password:"Furaha sirta",
    login:"Gal", title:"Cinwaan", description:"Sharaxaad",
    save:"Kaydi", delete:"Tirtir", language:"Luqad",
    message:"Qor fariin…", send:"Dir", newProject:"Mashruuc cusub",
    newNote:"Qoraal cusub", translate:"Turjun", start:"Bilow",
    stop:"Jooji", reset:"Dib u bilow"
  },
  ti: {
    dashboard:"ዳሽቦርድ", assistant:"AI ሓጋዚ",
    study:"ማእከል ትምህርቲ", projects:"ፕሮጀክትታት",
    notes:"መዘኻኸሪ", profile:"ፕሮፋይል",
    settings:"ቅንብራት", logout:"ውጻእ",
    utilities:"መሳርሒታት", calculator:"ካልኩሌተር",
    translator:"ተርጓሚ", timer:"ቆጻሪ",
    username:"ስም ተጠቃሚ", password:"መሕለፊ ቃል",
    login:"እቶ", title:"ኣርእስቲ", description:"መግለጺ",
    save:"ዓቅብ", delete:"ሰርዝ", language:"ቋንቋ",
    message:"መልእኽቲ ጽሓፍ…", send:"ስደድ",
    translate:"ተርጉም", start:"ጀምር", stop:"ኣቁም"
  },
  ar: {
    dashboard:"لوحة التحكم", assistant:"مساعد AI",
    study:"مركز الدراسة", projects:"المشاريع",
    notes:"الملاحظات", profile:"الملف الشخصي",
    settings:"الإعدادات", logout:"خروج", utilities:"الأدوات",
    calculator:"آلة حاسبة", translator:"مترجم", timer:"مؤقت",
    welcome:"مرحباً بك", username:"اسم المستخدم",
    password:"كلمة المرور", login:"دخول",
    title:"العنوان", description:"الوصف", save:"حفظ",
    delete:"حذف", language:"اللغة", message:"اكتب رسالة…",
    send:"إرسال", translate:"ترجمة", start:"ابدأ",
    stop:"إيقاف", reset:"إعادة"
  }
};

let lang = localStorage.getItem("nxLang") || "en";

function T(key) {
  return translations[lang]?.[key] || translations.en[key] || key;
}

function translateUI() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = T(el.dataset.i18n);
  });
  document.documentElement.lang = lang;
  document.body.classList.toggle("rtl", lang === "ar");
  document.querySelectorAll("#langSelect").forEach(el => el.value = lang);
}

function load(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function store(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let projects = load("nxProjects");
let notes = load("nxNotes");
let subjects = load("nxSubjects");
let assignments = load("nxAssignments");
let rooms = load("nxRooms");

let profileName = localStorage.getItem("nxName") || "Surafel";
let profilePhoto = localStorage.getItem("nxPhoto") || "";
let page = "dashboard";

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  translateUI();

  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    if (
      document.getElementById("username").value.trim() === LOGIN_USER &&
      document.getElementById("password").value === LOGIN_PASS
    ) {
      sessionStorage.setItem("nxLogged", "1");
      sessionStorage.setItem("nxLoginMethod", "legacy");
      location.href = "dashboard.html";
    } else {
      document.getElementById("loginError").textContent =
        "Username or password is incorrect.";
    }
  });
}

function initializeDashboard() {
  translateUI();
  updateClock();
  setInterval(updateClock, 1000);
  updateProfileChip();
  navigate("dashboard");
}

if (document.getElementById("content")) {
  if (
    sessionStorage.getItem("nxLoginMethod") === "legacy" &&
    sessionStorage.getItem("nxLogged") === "1"
  ) {
    initializeDashboard();
  } else {
    window.firebaseAuthReady
      .then(({ user }) => {
        if (user) {
          initializeDashboard();
        } else {
          location.href = "index.html";
        }
      })
      .catch(() => {
        location.href = "index.html";
      });
  }
}

async function logout() {
  if (!confirm(T("logoutConfirm"))) return;

  const method = sessionStorage.getItem("nxLoginMethod");

  sessionStorage.removeItem("nxLogged");
  sessionStorage.removeItem("nxLoginMethod");

  if (method === "google" && window.suraHashLogout) {
    await window.suraHashLogout();
  } else {
    location.href = "index.html";
  }
}

if (loginForm) {
  translateUI();

  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    if (
      document.getElementById("username").value.trim() === LOGIN_USER &&
      document.getElementById("password").value === LOGIN_PASS
    ) {
      sessionStorage.setItem("nxLogged", "1");
      location.href = "dashboard.html";
    } else {
      document.getElementById("loginError").textContent =
        "Username or password is incorrect.";
    }
  });
}

if (document.getElementById("content")) {
  if (
    sessionStorage.getItem("nxLoginMethod") === "legacy" &&
    sessionStorage.getItem("nxLogged") === "1"
  ) {
    translateUI();
    updateClock();
    setInterval(updateClock, 1000);
    updateProfileChip();
    navigate("dashboard");
  } else {
    window.firebaseAuthReady
      .then(({ user }) => {
        if (user) {
          translateUI();
          updateClock();
          setInterval(updateClock, 1000);
          updateProfileChip();
          navigate("dashboard");
        } else {
          location.href = "index.html";
        }
      })
      .catch(() => {
        location.href = "index.html";
      });
  }
}

function logout() {
  if (confirm(T("logoutConfirm"))) {
    sessionStorage.removeItem("nxLogged");
    location.href = "index.html";
  }
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}

function navigate(p) {
  page = p;

  document.querySelectorAll(".nav-btn[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === p);
  });

  const titles = {
    dashboard:"dashboard", assistant:"assistant",
    study:"study", projects:"projects",
    notes:"notes", profile:"profile", settings:"settings"
  };

  document.getElementById("pageTitle").textContent =
    T(titles[p] || p);

  const renderers = {
    dashboard:renderDashboard,
    assistant:renderAssistant,
    study:renderStudy,
    projects:renderProjects,
    notes:renderNotes,
    profile:renderProfile,
    settings:renderSettings
  };

  (renderers[p] || renderDashboard)();
  translateUI();
}

function toggleUtilities() {
  document.getElementById("utilityDrawer").classList.toggle("show");
  document.getElementById("drawerBackdrop").classList.toggle("show");
  utilityTab("calculator");
}

function closeUtilities() {
  document.getElementById("utilityDrawer").classList.remove("show");
  document.getElementById("drawerBackdrop").classList.remove("show");
}

function utilityTab(tab) {
  document.querySelectorAll(".utility-tab").forEach((button, index) => {
    button.classList.toggle(
      "active",
      ["calculator", "translator", "timer"][index] === tab
    );
  });

  if (tab === "calculator") renderCalculator();
  if (tab === "translator") renderTranslator();
  if (tab === "timer") renderTimer();
}

function renderDashboard() {
  document.getElementById("content").innerHTML = `
    <h3 class="section-title">${T("overview")}</h3>
    <div class="grid">
      <div class="card"><h3>🚀 ${T("totalProjects")}</h3>
        <div class="stat">${projects.length}</div></div>
      <div class="card"><h3>✎ ${T("totalNotes")}</h3>
        <div class="stat">${notes.length}</div></div>
      <div class="card"><h3>▣ ${T("subjects")}</h3>
        <div class="stat">${subjects.length}</div></div>
    </div>

    <h3 class="section-title">${T("quick")}</h3>
    <div class="grid">
      <div class="card"><h3>🚀 ${T("projects")}</h3>
        <p>${T("tagline")}</p>
        <button class="action" onclick="navigate('projects')">${T("createProject")}</button>
      </div>
      <div class="card"><h3>✎ ${T("notes")}</h3>
        <p>${T("tagline")}</p>
        <button class="action" onclick="navigate('notes')">${T("createNote")}</button>
      </div>
      <div class="card"><h3>▣ ${T("study")}</h3>
        <p>${T("tagline")}</p>
        <button class="action" onclick="navigate('study')">${T("openStudy")}</button>
      </div>
    </div>`;
}

function renderAssistant() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>✦ SURA HASH AI</h3>
      <div class="chat-box" id="chatBox">
        <div class="message ai">
          Hello! I'm SURA HASH AI. How can I help you today?
        </div>
      </div>
      <div class="chat-row">
        <input id="chatInput" placeholder="${T("message")}"
          onkeydown="if(event.key==='Enter')sendChat()">
        <button class="btn primary" onclick="sendChat()">
          ${T("send")}
        </button>
      </div>
    </div>`;
}

async function sendChat() {async function sendChat() {
  const input = document.getElementById("chatInput");
  const box = document.getElementById("chatBox");
  if (!input || !box) return;

  const message = input.value.trim();
  if (!message) return;

  const button = document.querySelector(".chat-row button");
  input.disabled = true;
  if (button) button.disabled = true;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = message;
  box.appendChild(userMessage);

  const replyElement = document.createElement("div");
  replyElement.className = "message ai";
  replyElement.textContent = "SURA HASH AI is thinking...";
  box.appendChild(replyElement);

  input.value = "";
  box.scrollTop = box.scrollHeight;

  try {
    const user = window.suraHashAuth?.currentUser;

    if (!user) {
      throw new Error("Please sign in with Google to use AI chat.");
    }

    const token = await user.getIdToken();

    const response = await fetch(
      "https://sura-hash-ai.onrender.com/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "AI service error");
    }

    replyElement.textContent =
      data.reply || "I received an empty response.";

  } catch (error) {
    replyElement.textContent =
      "Connection error: " + error.message;
  } finally {
    input.disabled = false;
    if (button) button.disabled = false;
    input.focus();
    box.scrollTop = box.scrollHeight;
  }
}
    }

    replyElement.textContent =
      data.reply || "I received an empty response.";

  } catch (error) {
    replyElement.textContent =
      "Connection error: " + error.message;
  } finally {
    input.disabled = false;
    if (button) button.disabled = false;
    input.focus();
    box.scrollTop = box.scrollHeight;
  }
}
function renderProjects() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>🚀 ${T("projects")}</h3>
      <div class="form-stack">
        <input id="pTitle" placeholder="${T("title")}">
        <textarea id="pDesc" placeholder="${T("description")}"></textarea>
        <button class="action" onclick="addProject()">
          ${T("newProject")}
        </button>
      </div>
    </div>
    <div class="grid" id="projectGrid" style="margin-top:16px"></div>`;

  renderProjectList();
}

function addProject() {
  const title = document.getElementById("pTitle").value.trim();
  const description = document.getElementById("pDesc").value.trim();

  if (!title) {
    alert(T("enterTitle"));
    return;
  }

  projects.push({
    id: Date.now(),
    title,
    description,
    date: new Date().toLocaleDateString()
  });

  store("nxProjects", projects);
  renderProjectList();

  document.getElementById("pTitle").value = "";
  document.getElementById("pDesc").value = "";
}

function renderProjectList() {
  const el = document.getElementById("projectGrid");
  if (!el) return;

  el.innerHTML = projects.length
    ? projects.map((item, index) => `
        <div class="card">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.description)}</p>
          <small>${esc(item.date)}</small>
          <button class="danger" onclick="removeProject(${index})">
            ${T("delete")}
          </button>
        </div>
      `).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function removeProject(index) {
  projects.splice(index, 1);
  store("nxProjects", projects);
  renderProjectList();
}

function renderNotes() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>✎ ${T("notes")}</h3>
      <div class="form-stack">
        <input id="nTitle" placeholder="${T("title")}">
        <textarea id="nBody" placeholder="${T("description")}"></textarea>
        <button class="action" onclick="addNote()">
          ${T("newNote")}
        </button>
      </div>
    </div>
    <div class="grid" id="noteGrid" style="margin-top:16px"></div>`;

  renderNoteList();
}

function addNote() {
  const title = document.getElementById("nTitle").value.trim();
  const body = document.getElementById("nBody").value.trim();

  if (!title) {
    alert(T("enterTitle"));
    return;
  }

  notes.push({
    id: Date.now(),
    title,
    body,
    date: new Date().toLocaleDateString()
  });

  store("nxNotes", notes);
  renderNoteList();

  document.getElementById("nTitle").value = "";
  document.getElementById("nBody").value = "";
}

function renderNoteList() {
  const el = document.getElementById("noteGrid");
  if (!el) return;

  el.innerHTML = notes.length
    ? notes.map((item, index) => `
        <div class="card">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.body)}</p>
          <small>${esc(item.date)}</small>
          <button class="danger" onclick="removeNote(${index})">
            ${T("delete")}
          </button>
        </div>
      `).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function removeNote(index) {
  notes.splice(index, 1);
  store("nxNotes", notes);
  renderNoteList();
}

function renderStudy() {
  document.getElementById("content").innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>▣ ${T("study")}</h3>
        <input id="subInput" placeholder="${T("subject")}">
        <button class="action" onclick="addSubject()">
          ${T("addSubject")}
        </button>
        <div id="subjectsList"></div>
      </div>

      <div class="card">
        <h3>☑ ${T("assignments")}</h3>
        <input id="assInput" placeholder="${T("title")}">
        <button class="action" onclick="addAssignment()">
          ${T("addAssignment")}
        </button>
        <div id="assList"></div>
      </div>

      <div class="card">
        <h3>💬 ${T("chat")}</h3>
        <button class="action" onclick="navigate('assistant')">
          ${T("chat")}
        </button>
      </div>

      <div class="card">
        <h3>🏫 ${T("rooms")}</h3>
        <input id="roomInput" placeholder="${T("rooms")}">
        <button class="action" onclick="addRoom()">
          ${T("rooms")}
        </button>
        <div id="roomList"></div>
      </div>
    </div>`;

  renderSubjectList();
  renderAssList();
  renderRoomList();
}

function addSubject() {
  const input = document.getElementById("subInput");
  const value = input.value.trim();
  if (!value) return;

  subjects.push(value);
  store("nxSubjects", subjects);
  input.value = "";
  renderSubjectList();
}

function renderSubjectList() {
  const el = document.getElementById("subjectsList");
  if (!el) return;

  el.innerHTML = subjects.length
    ? subjects.map((item, index) => `
        <div class="list-item">
          <span>${esc(item)}</span>
          <button class="danger" onclick="removeSubject(${index})">×</button>
        </div>
      `).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function removeSubject(index) {
  subjects.splice(index, 1);
  store("nxSubjects", subjects);
  renderSubjectList();
}

function addAssignment() {
  const input = document.getElementById("assInput");
  const value = input.value.trim();
  if (!value) return;

  assignments.push({ title: value, done: false });
  store("nxAssignments", assignments);
  input.value = "";
  renderAssList();
}

function renderAssList() {
  const el = document.getElementById("assList");
  if (!el) return;

  el.innerHTML = assignments.length
    ? assignments.map((item, index) => `
        <div class="list-item">
          <label>
            <input type="checkbox" ${item.done ? "checked" : ""}
              onchange="toggleAssignment(${index})">
            ${esc(item.title)}
          </label>
          <button class="danger" onclick="removeAssignment(${index})">×</button>
        </div>
      `).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function toggleAssignment(index) {
  assignments[index].done = !assignments[index].done;
  store("nxAssignments", assignments);
  renderAssList();
}

function removeAssignment(index) {
  assignments.splice(index, 1);
  store("nxAssignments", assignments);
  renderAssList();
}

function addRoom() {
  const input = document.getElementById("roomInput");
  const value = input.value.trim();
  if (!value) return;

  rooms.push(value);
  store("nxRooms", rooms);
  input.value = "";
  renderRoomList();
}

function renderRoomList() {
  const el = document.getElementById("roomList");
  if (!el) return;

  el.innerHTML = rooms.length
    ? rooms.map((item, index) => `
        <div class="list-item">
          <span>${esc(item)}</span>
          <button class="danger" onclick="removeRoom(${index})">×</button>
        </div>
      `).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function removeRoom(index) {
  rooms.splice(index, 1);
  store("nxRooms", rooms);
  renderRoomList();
}

function renderProfile() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>👤 ${T("profile")}</h3>
      <div class="form-stack">
        <input id="profileInput" value="${esc(profileName)}"
          placeholder="${T("profileName")}">
        <label>${T("uploadPhoto")}</label>
        <input id="photoInput" type="file" accept="image/*">
        <button class="action" onclick="saveProfile()">
          ${T("save")}
        </button>
      </div>
      ${profilePhoto
        ? `<img src="${profilePhoto}" class="profile-preview" alt="Profile">`
        : ""}
    </div>`;
}

function saveProfile() {
  profileName =
    document.getElementById("profileInput").value.trim() || "Surafel";

  localStorage.setItem("nxName", profileName);

  const file = document.getElementById("photoInput").files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = () => {
      profilePhoto = reader.result;
      localStorage.setItem("nxPhoto", profilePhoto);
      updateProfileChip();
      renderProfile();
    };

    reader.readAsDataURL(file);
  } else {
    updateProfileChip();
    renderProfile();
  }
}

function updateProfileChip() {
  const name = document.getElementById("profileName");
  const photo = document.getElementById("profileAvatar");

  if (name) name.textContent = profileName;
  if (photo && profilePhoto) photo.src = profilePhoto;
}

function renderSettings() {
  document.getElementById("content").innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>🌐 ${T("language")}</h3>
        <select id="settingsLanguage" onchange="changeLanguage(this.value)">
          <option value="en">English</option>
          <option value="am">አማርኛ</option>
          <option value="om">Afaan Oromo</option>
          <option value="ti">ትግርኛ</option>
          <option value="so">Somali</option>
          <option value="ar">العربية</option>
        </select>
      </div>

      <div class="card">
        <h3>🔒 ${T("privacy")}</h3>
        <select id="privacySelect"
          onchange="localStorage.setItem('nxPrivacy',this.value)">
          <option value="private">Private</option>
          <option value="public">Public</option>
        </select>
        <p class="muted">This setting is stored on this device.</p>
      </div>

      <div class="card">
        <h3>🗑 ${T("clearData")}</h3>
        <button class="action danger" onclick="clearData()">
          ${T("clearData")}
        </button>
      </div>
    </div>`;

  document.getElementById("settingsLanguage").value = lang;
  document.getElementById("privacySelect").value =
    localStorage.getItem("nxPrivacy") || "private";
}

function changeLanguage(value) {
  if (!translations[value]) value = "en";

  lang = value;
  localStorage.setItem("nxLang", lang);
  navigate(page);
}

function clearData() {
  if (!confirm(T("clearConfirm"))) return;

  projects = [];
  notes = [];
  subjects = [];
  assignments = [];
  rooms = [];

  store("nxProjects", projects);
  store("nxNotes", notes);
  store("nxSubjects", subjects);
  store("nxAssignments", assignments);
  store("nxRooms", rooms);

  navigate("dashboard");
}

function updateClock() {
  const now = new Date();
  const clock = document.getElementById("clock");
  const date = document.getElementById("date");

  if (clock) clock.textContent = now.toLocaleTimeString();
  if (date) date.textContent = now.toLocaleDateString();
}
/* CALCULATOR */

function renderCalculator() {
  document.getElementById("utilityContent").innerHTML = `
    <input class="calc-display" id="calcDisplay" value="0" readonly>
    <div class="calc-grid">
      ${["C","⌫","(",")","7","8","9","÷","4","5","6","×","1","2","3","−","0",".","=","+"]
        .map(key => `
          <button class="${["÷","×","−","+","="].includes(key) ? "op" : ""}"
            onclick="calcKey('${key}')">${key}</button>
        `).join("")}
    </div>`;
}

function calcKey(key) {
  const display = document.getElementById("calcDisplay");
  if (!display) return;

  if (key === "C") {
    display.value = "0";
  } else if (key === "⌫") {
    display.value = display.value.length > 1
      ? display.value.slice(0, -1) : "0";
  } else if (key === "=") {
    try {
      const expression = display.value
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

      if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        throw new Error("Invalid");
      }

      const result = Function('"use strict";return (' + expression + ')')();

      if (!Number.isFinite(result)) {
        throw new Error("Invalid");
      }

      display.value = String(result);
    } catch {
      display.value = "Error";
    }
  } else {
    display.value = display.value === "0" ? key : display.value + key;
  }
}

/* OFFLINE PHRASE TRANSLATOR */

const phraseDict = {
  "hello": {
    en:"Hello", am:"ሰላም", om:"Akkam",
    so:"Salaan", ti:"ሰላም", ar:"مرحبا"
  },
  "thank you": {
    en:"Thank you", am:"አመሰግናለሁ", om:"Galatoomi",
    so:"Mahadsanid", ti:"የቐንየለይ", ar:"شكراً"
  },
  "good morning": {
    en:"Good morning", am:"እንደምን አደርክ",
    om:"Akkam bulte", so:"Subax wanaagsan",
    ti:"ከመይ ሓዲርኩም", ar:"صباح الخير"
  },
  "how are you": {
    en:"How are you", am:"እንዴት ነህ?",
    om:"Akkam jirta?", so:"Sidee tahay?",
    ti:"ከመይ ኣለኻ?", ar:"كيف حالك؟"
  },
  "goodbye": {
    en:"Goodbye", am:"ደህና ሁን",
    om:"Nagaatti", so:"Nabadgelyo",
    ti:"ደሓን ኩን", ar:"مع السلامة"
  },
  "yes": {
    en:"Yes", am:"አዎ", om:"Eeyyee",
    so:"Haa", ti:"እወ", ar:"نعم"
  },
  "no": {
    en:"No", am:"አይ", om:"Lakki",
    so:"Maya", ti:"ኣይ", ar:"لا"
  }
};

function renderTranslator() {
  const languages = {
    en:"English", am:"Amharic", om:"Oromo",
    so:"Somali", ti:"Tigrinya", ar:"Arabic"
  };

  document.getElementById("utilityContent").innerHTML = `
    <div class="translator-area">
      <label>${T("translateFrom")}</label>
      <select id="fromLang">
        ${Object.entries(languages).map(([k,v]) =>
          `<option value="${k}">${v}</option>`).join("")}
      </select>

      <textarea id="translateInput" placeholder="Type a short phrase"></textarea>

      <label>${T("translateTo")}</label>
      <select id="toLang">
        ${Object.entries(languages).map(([k,v]) =>
          `<option value="${k}" ${k === "am" ? "selected" : ""}>${v}</option>`
        ).join("")}
      </select>

      <button class="btn primary" onclick="translatePhrase()">
        ${T("translate")}
      </button>

      <textarea id="translateOutput" readonly
        placeholder="Translation appears here"></textarea>

      <small class="muted">Small offline phrase dictionary.</small>
    </div>`;
}

function translatePhrase() {
  const text = document.getElementById("translateInput")
    .value.trim().toLowerCase();

  const from = document.getElementById("fromLang").value;
  const to = document.getElementById("toLang").value;

  let result = phraseDict[text]?.[to];

  if (!result) {
    for (const dictionary of Object.values(phraseDict)) {
      if (dictionary[from]?.toLowerCase() === text) {
        result = dictionary[to];
        break;
      }
    }
  }

  document.getElementById("translateOutput").value =
    result || "No offline phrase match found.";
}

/* TIMER */

let timerInterval = null;
let timerRemaining = 0;

function renderTimer() {
  document.getElementById("utilityContent").innerHTML = `
    <div class="timer-display" id="timerDisplay">00:00</div>

    <div class="timer-row">
      <input id="timerMinutes" type="number" min="0"
        placeholder="${T("minutes")}">

      <input id="timerSeconds" type="number" min="0" max="59"
        placeholder="${T("seconds")}">
    </div>

    <div class="timer-row" style="margin-top:10px">
      <button class="btn primary" onclick="startTimer()">${T("start")}</button>
      <button class="btn soft" onclick="pauseTimer()">${T("stop")}</button>
      <button class="btn soft" onclick="resetTimer()">${T("reset")}</button>
    </div>`;
}

function startTimer() {
  if (timerInterval) return;

  if (!timerRemaining) {
    const minutes = Number(
      document.getElementById("timerMinutes")?.value || 0
    );

    const seconds = Number(
      document.getElementById("timerSeconds")?.value || 0
    );

    if (
      !Number.isFinite(minutes) ||
      !Number.isFinite(seconds) ||
      minutes < 0 ||
      seconds < 0 ||
      seconds > 59
    ) {
      alert("Enter a valid timer duration.");
      return;
    }

    timerRemaining = minutes * 60 + seconds;
  }

  if (timerRemaining <= 0) {
    alert("Please enter a timer duration.");
    return;
  }

  timerInterval = setInterval(() => {
    timerRemaining--;
    displayTimer();

    if (timerRemaining <= 0) {
      pauseTimer();
      timerRemaining = 0;
      displayTimer();
      speak("Timer finished");
    }
  }, 1000);

  displayTimer();
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  timerRemaining = 0;
  displayTimer();
}

function displayTimer() {
  const el = document.getElementById("timerDisplay");
  if (!el) return;

  const minutes = String(
    Math.floor(timerRemaining / 60)
  ).padStart(2, "0");

  const seconds = String(
    timerRemaining % 60
  ).padStart(2, "0");

  el.textContent = `${minutes}:${seconds}`;
}

/* VOICE ASSISTANT */

let recognition = null;
let listening = false;

function toggleVoice(force) {
  const panel = document.getElementById("voicePanel");
  if (!panel) return;

  if (force === false) {
    panel.classList.remove("show");
  } else {
    panel.classList.toggle("show");
  }
}

function voiceStatus(message) {
  const el = document.getElementById("voiceStatus");
  if (el) el.textContent = message;
}

function voiceLog(message) {
  const el = document.getElementById("voiceLog");
  if (el) el.textContent = message;
}

function startListening() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    voiceStatus("Speech recognition is not supported. Try Chrome.");
    voiceLog("You can type commands below.");
    return;
  }

  recognition = new SpeechRecognition();

  recognition.lang = lang === "am" ? "am-ET" :
    lang === "om" ? "om-ET" :
    lang === "so" ? "so-SO" :
    lang === "ti" ? "ti-ET" :
    lang === "ar" ? "ar" : "en-US";

  recognition.interimResults = false;

  recognition.onstart = () => {
    listening = true;
    voiceStatus("Listening…");
  };

  recognition.onresult = event => {
    const command = event.results[0][0].transcript;
    voiceLog("Heard: " + command);
    runVoiceCommand(command);
  };

  recognition.onerror = event => {
    voiceStatus("Voice error: " + event.error);
  };

  recognition.onend = () => {
    listening = false;
    voiceStatus("Ready");
  };

  try {
    recognition.start();
  } catch (error) {
    voiceStatus("Could not start voice recognition.");
  }
}

function stopListening() {
  if (recognition && listening) {
    recognition.stop();
  }

  voiceStatus("Stopped");
}

function speak(message) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(message);

  utterance.lang = lang === "am" ? "am-ET" :
    lang === "om" ? "om-ET" :
    lang === "so" ? "so-SO" :
    lang === "ti" ? "ti-ET" :
    lang === "ar" ? "ar" : "en-US";

  window.speechSynthesis.speak(utterance);
}

function runVoiceCommand(raw) {
  const text = (raw || "").toLowerCase().trim();
  if (!text) return;

  voiceLog("Command: " + raw);

  const routes = [
    ["dashboard", ["dashboard", "home"]],
    ["assistant", ["assistant", "ai", "chat"]],
    ["study", ["study", "study center", "subjects"]],
    ["projects", ["project", "projects"]],
    ["notes", ["note", "notes"]],
    ["profile", ["profile"]],
    ["settings", ["settings"]]
  ];

  for (const [destination, words] of routes) {
    if (words.some(word => text.includes(word))) {
      navigate(destination);
      speak("Opening " + destination);
      return;
    }
  }

  if (text.includes("calculator")) {
    toggleUtilities();
    utilityTab("calculator");
    speak("Opening calculator");
    return;
  }

  if (text.includes("translator")) {
    toggleUtilities();
    utilityTab("translator");
    speak("Opening translator");
    return;
  }

  if (text.includes("timer")) {
    toggleUtilities();
    utilityTab("timer");
    speak("Opening timer");
    return;
  }

  if (text.includes("time") || text.includes("clock")) {
    const now = new Date().toLocaleTimeString();
    voiceLog("It is " + now);
    speak("It is " + now);
    return;
  }

  if (
    text.includes("close tools") ||
    text.includes("close utilities")
  ) {
    closeUtilities();
    speak("Closing tools");
    return;
  }

  voiceLog(
    "Command not recognized. Try: open notes or open calculator."
  );

  speak("Command not recognized. Please try again.");
}
