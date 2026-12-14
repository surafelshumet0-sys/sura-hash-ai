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
      location.href = "dashboard.html";
    } else {
      document.getElementById("loginError").textContent =
        "Username or password is incorrect.";
    }
  });
}

if (document.getElementById("content")) {
  if (sessionStorage.getItem("nxLogged") !== "1") {
    location.href = "index.html";
  } else {
    translateUI();
    updateClock();
    setInterval(updateClock, 1000);
    updateProfileChip();
    navigate("dashboard");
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
      <h3>✦ ${T("assistant")}</h3>
      <p>${T("aiDemo")}</p>
      <div class="chat-box" id="chatBox">
        <div class="message ai">${T("aiDemo")}</div>
      </div>
      <div class="chat-row">
        <input id="chatInput" placeholder="${T("message")}"
          onkeydown="if(event.key==='Enter')sendChat()">
        <button class="btn primary" onclick="sendChat()">${T("send")}</button>
      </div>
    </div>`;
}

function sendChat() {
  const input = document.getElementById("chatInput");
  const value = input.value.trim();
  if (!value) return;

  const box = document.getElementById("chatBox");
  box.innerHTML += `
    <div class="message user">${esc(value)}</div>
    <div class="message ai">${T("aiDemo")}</div>`;

  input.value = "";
  box.scrollTop = box.scrollHeight;
}

function renderProjects() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>🚀 ${T("projects")}</h3>
      <div class="form-stack">
        <input id="pTitle" placeholder="${T("title")}">
        <textarea id="pDesc" placeholder="${T("description")}"></textarea>
        <button class="action" onclick="addProject()">${T("newProject")}</button>
      </div>
    </div>
    <div class="grid" id="projectGrid" style="margin-top:16px"></div>`;

  const grid = document.getElementById("projectGrid");

  grid.innerHTML = projects.length
    ? projects.map((p, i) => `
      <div class="card">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        <label>${T("progress")}: ${p.progress || 0}%</label>
        <input type="range" min="0" max="100"
          value="${p.progress || 0}"
          onchange="setProgress(${i},this.value)">
        <button class="action danger" onclick="delProject(${i})">${T("delete")}</button>
      </div>`).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function addProject() {
  const title = document.getElementById("pTitle").value.trim();
  if (!title) return alert(T("enterTitle"));

  projects.push({
    title,
    desc:document.getElementById("pDesc").value.trim(),
    progress:0
  });

  store("nxProjects", projects);
  renderProjects();
}

function setProgress(index, value) {
  projects[index].progress = Number(value);
  store("nxProjects", projects);
  renderProjects();
}

function delProject(index) {
  projects.splice(index, 1);
  store("nxProjects", projects);
  renderProjects();
}

function renderNotes() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>✎ ${T("notes")}</h3>
      <div class="form-stack">
        <input id="nTitle" placeholder="${T("title")}">
        <textarea id="nText" placeholder="${T("description")}"></textarea>
        <button class="action" onclick="addNote()">${T("newNote")}</button>
      </div>
    </div>
    <div id="notesList" style="margin-top:16px"></div>`;

  document.getElementById("notesList").innerHTML = notes.length
    ? notes.map((n, i) => `
      <div class="card" style="margin-bottom:12px">
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.text)}</p>
        <small class="muted">${esc(n.date)}</small>
        <button class="action danger" onclick="delNote(${i})">${T("delete")}</button>
      </div>`).join("")
    : `<p class="muted">${T("empty")}</p>`;
}

function addNote() {
  const title = document.getElementById("nTitle").value.trim();
  if (!title) return alert(T("enterTitle"));

  notes.push({
    title,
    text:document.getElementById("nText").value,
    date:new Date().toLocaleDateString()
  });

  store("nxNotes", notes);
  renderNotes();
}

function delNote(index) {
  notes.splice(index, 1);
  store("nxNotes", notes);
  renderNotes();
}

function renderStudy() {
  document.getElementById("content").innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>▣ ${T("study")}</h3>
        <div class="form-stack">
          <input id="subInput" placeholder="${T("subject")}">
          <button class="action" onclick="addSubject()">${T("addSubject")}</button>
        </div>
        <div id="subjectsList"></div>
      </div>

      <div class="card">
        <h3>☑ ${T("assignments")}</h3>
        <div class="form-stack">
          <input id="assInput" placeholder="${T("title")}">
          <button class="action" onclick="addAssignment()">${T("addAssignment")}</button>
        </div>
        <div id="assList"></div>
      </div>

      <div class="card">
        <h3>💬 ${T("chat")}</h3>
        <p>${T("aiDemo")}</p>
        <button class="action" onclick="navigate('assistant')">${T("chat")}</button>
      </div>

      <div class="card">
        <h3>🏫 ${T("rooms")}</h3>
        <input id="roomInput" placeholder="${T("rooms")}">
        <button class="action" onclick="addRoom()">${T("rooms")}</button>
        <div id="roomList"></div>
      </div>
    </div>`;

  renderSubjectList();
  renderAssList();
  renderRoomList();
}

function addSubject() {
  const value = document.getElementById("subInput").value.trim();
  if (!value) return;
  subjects.push(value);
  store("nxSubjects", subjects);
  renderSubjectList();
}

function renderSubjectList() {
  const el = document.getElementById("subjectsList");
  if (!el) return;

  el.innerHTML = subjects.map((s, i) => `
    <div class="item">${esc(s)}
      <button onclick="subjects.splice(${i},1);store('nxSubjects',subjects);renderSubjectList()">×</button>
    </div>`).join("");
}

function addAssignment() {
  const value = document.getElementById("assInput").value.trim();
  if (!value) return;

  assignments.push({title:value, done:false});
  store("nxAssignments", assignments);
  renderAssList();
}

function renderAssList() {
  const el = document.getElementById("assList");
  if (!el) return;

  el.innerHTML = assignments.map((a, i) => `
    <div class="item">
      <label>
        <input style="width:auto" type="checkbox"
          ${a.done ? "checked" : ""}
          onchange="assignments[${i}].done=this.checked;store('nxAssignments',assignments)">
        ${esc(a.title)}
      </label>
      <button onclick="assignments.splice(${i},1);store('nxAssignments',assignments);renderAssList()">×</button>
    </div>`).join("");
}

function addRoom() {
  const value = document.getElementById("roomInput").value.trim();
  if (!value) return;

  rooms.push(value);
  store("nxRooms", rooms);
  renderRoomList();
}

function renderRoomList() {
  const el = document.getElementById("roomList");
  if (!el) return;

  el.innerHTML = rooms.map((r, i) => `
    <div class="item">${esc(r)}
      <button onclick="rooms.splice(${i},1);store('nxRooms',rooms);renderRoomList()">×</button>
    </div>`).join("");
}

function renderProfile() {
  document.getElementById("content").innerHTML = `
    <div class="card">
      <h3>◉ ${T("profile")}</h3>
      <img class="profile-photo" id="profilePreview" src="${profilePhoto}" alt="">
      <div class="form-stack">
        <label>${T("profileName")}</label>
        <input id="nameInput" value="${esc(profileName)}">
        <label>${T("uploadPhoto")}</label>
        <input type="file" accept="image/*" onchange="uploadPhoto(event)">
        <button class="action" onclick="saveProfile()">${T("save")}</button>
      </div>
    </div>`;
}

function uploadPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (file.size > 1.2 * 1024 * 1024) {
    alert("Please choose an image under 1.2 MB.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    profilePhoto = reader.result;
    localStorage.setItem("nxPhoto", profilePhoto);
    document.getElementById("profilePreview").src = profilePhoto;
    updateProfileChip();
  };

  reader.readAsDataURL(file);
}

function saveProfile() {
  profileName = document.getElementById("nameInput").value.trim() || "Surafel";
  localStorage.setItem("nxName", profileName);
  updateProfileChip();
  renderProfile();
}

function updateProfileChip() {
  const name = document.getElementById("profileTopName");
  const avatar = document.getElementById("avatarTop");

  if (name) name.textContent = profileName;
  if (avatar && profilePhoto) avatar.src = profilePhoto;
}

function renderSettings() {
  const options = [
    ["en","English"], ["am","አማርኛ"], ["om","Afaan Oromo"],
    ["ti","ትግርኛ"], ["so","Somali"], ["ar","العربية"]
  ];

  document.getElementById("content").innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>⚙ ${T("settings")}</h3>
        <label>${T("language")}</label>
        <select id="langSelect" onchange="changeLanguage(this.value)">
          ${options.map(([code, name]) =>
            `<option value="${code}" ${lang === code ? "selected" : ""}>${name}</option>`
          ).join("")}
        </select>
        <label>${T("privacy")}</label>
        <select onchange="localStorage.setItem('nxPrivacy',this.value)">
          <option value="private">Private</option>
          <option value="public">Public</option>
        </select>
        <p class="muted" style="margin-top:12px">
          Privacy setting is only stored on this device in this demo.
        </p>
      </div>

      <div class="card">
        <h3>🗑 ${T("clearData")}</h3>
        <button class="action danger" onclick="clearData()">${T("clearData")}</button>
      </div>
    </div>`;

  document.querySelector("#content select[onchange*='nxPrivacy']").value =
    localStorage.getItem("nxPrivacy") || "private";
}

function changeLanguage(value) {
  if (!translations[value]) value = "en";
  lang = value;
  localStorage.setItem("nxLang", lang);
  translateUI();

  if (document.getElementById("content")) {
    navigate(page);
  }
}

function clearData() {
  if (!confirm(T("clearConfirm"))) return;

  projects = [];
  notes = [];

  store("nxProjects", projects);
  store("nxNotes", notes);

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

      if (!Number.isFinite(result)) throw new Error("Invalid");
      display.value = String(result);
    } catch {
      display.value = "Error";
    }
  } else {
    display.value = display.value === "0" ? key : display.value + key;
  }
}

/* TRANSLATOR */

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

      <button class="btn primary" onclick="translatePhrase()">${T("translate")}</button>
      <textarea id="translateOutput" readonly placeholder="Translation appears here"></textarea>
      <small class="muted">Small offline phrase dictionary.</small>
    </div>`;
}

function translatePhrase() {
  const text = document.getElementById("translateInput").value.trim().toLowerCase();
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
      <input id="timerMinutes" type="number" min="0" placeholder="${T("minutes")}">
      <input id="timerSeconds" type="number" min="0" max="59" placeholder="${T("seconds")}">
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
    timerRemaining =
      Number(document.getElementById("timerMinutes").value || 0) * 60 +
      Number(document.getElementById("timerSeconds").value || 0);
  }

  if (timerRemaining <= 0) return;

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

  const minutes = String(Math.floor(timerRemaining / 60)).padStart(2, "0");
  const seconds = String(timerRemaining % 60).padStart(2, "0");

  el.textContent = `${minutes}:${seconds}`;
}

/* VOICE ASSISTANT */

let recognition = null;
let listening = false;

function toggleVoice(force) {
  const panel = document.getElementById("voicePanel");
  if (!panel) return;

  if (force === false) panel.classList.remove("show");
  else panel.classList.toggle("show");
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

  recognition.start();
}

function stopListening() {
  if (recognition && listening) recognition.stop();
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

  if (text.includes("close tools") || text.includes("close utilities")) {
    closeUtilities();
    speak("Closing tools");
    return;
  }

  voiceLog("Command not recognized. Try: open notes or open calculator.");
  speak("Command not recognized. Please try again.");
}