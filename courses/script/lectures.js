/* ==============================
HEADER TEMPLATE
============================== */
const headerTemplate = `
<header class="header" id="mainHeader">
  <div class="container header-inner">
    
    <a href="../../index.html"><h2>مـلـك تـرك</h2></a>

    <nav class="nav" id="navMenu">
      <a href="#learn">تعلم بصرياً</a>
      <a href="#challenges">تحديات برمجية</a>
      <a href="editor.html">ايديتور</a>
    </nav>

    <a href="start.html" class="btn-start">سلم التاسك</a>

    <div class="menu-btn" id="menuBtn">☰</div>
  </div>
</header>
`;

/* ==============================
SITE HEADER TEMPLATE
============================== */
const siteHeaderTemplate = `
<div class="site-header">
    <h1 id="pageTitle"></h1>
    <p class="site-subtitle" id="pageSubtitle"></p>
</div>
`;

/* ==============================
FOOTER TEMPLATE
============================== */
const footerTemplate = `
<footer class="footer">
  <div class="container footer-inner">
    &copy; Malak Tork 2026
  </div>
</footer>
`;

/* ==============================
DOM LOAD
============================== */
document.addEventListener("DOMContentLoaded", () => {

  insertHeader();
  insertSiteHeader();
  insertFooter();
  initHeaderFunctions();
  initSidebar();
  initActiveLinks();
  initAceEditors();
  initRunCode();
  initFileEditorSystem();

});


/* ==============================
INSERT HEADER
============================== */
function insertHeader() {
  const headerContainer = document.getElementById("header");
  if (headerContainer) {
    headerContainer.innerHTML = headerTemplate;
  }
}

/* ==============================
INSERT SITE HEADER
============================== */
function insertSiteHeader() {
  const siteHeaderContainer = document.getElementById("siteHeader");
  if (siteHeaderContainer) {
    siteHeaderContainer.innerHTML = siteHeaderTemplate;

    const title = siteHeaderContainer.dataset.title;
    const subtitle = siteHeaderContainer.dataset.subtitle;

    const pageTitle = document.getElementById("pageTitle");
    const pageSubtitle = document.getElementById("pageSubtitle");

    if (pageTitle) pageTitle.textContent = title || "";
    if (pageSubtitle) pageSubtitle.textContent = subtitle || "";
  }
}

/* ==============================
INSERT FOOTER
============================== */
function insertFooter() {
  const footerContainer = document.getElementById("footer");
  if (footerContainer) {
    footerContainer.innerHTML = footerTemplate;
  }
}

/* ==============================
HEADER FUNCTIONS
============================== */
function initHeaderFunctions() {
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");
  const header = document.getElementById("mainHeader");

  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      navMenu.classList.remove("active");
    }
  });

  window.addEventListener("scroll", () => {
    if (!header) return;
    if (window.scrollY > 50) {
      header.style.padding = "5px 0";
    } else {
      header.style.padding = "";
    }
  });
}

/* ==============================
SIDEBAR
============================== */
function initSidebar() {
  const toggleBtn = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.visual-nav');
  const content = document.querySelector('.content');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      if (content) content.classList.toggle('shifted');
    });
  }
}

/* ==============================
ACTIVE LINKS
============================== */
function initActiveLinks() {
  const navLinks = document.querySelectorAll('.visual-nav a');
  if (!navLinks.length) return;

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

/* ==============================
ACE EDITOR (single editors)
============================== */
function initAceEditors() {
  const editors = document.querySelectorAll(".editor");
  if (!editors.length) return;

  editors.forEach((el) => {
    let editor = ace.edit(el);
    editor.setTheme("ace/theme/monokai");
    editor.session.setMode("ace/mode/html");
    editor.setFontSize(18);
    editor.setOptions({ wrap: true, showPrintMargin: false });
  });
}

/* ==============================
RUN CODE (playground)
============================== */
function initRunCode() {
  window.runCode = function(btn){
    let container = btn.closest(".playground");
    if(!container) return;

    let editorElement = container.querySelector(".editor");
    let preview = container.querySelector(".editor-preview");

    if(!editorElement || !preview) return;

    let editor = ace.edit(editorElement);
    let code = editor.getValue();

    preview.srcdoc = `
      <html>
      <head>
      <style>
      body{
        font-size:20px;
        font-family:Arial, sans-serif;
        padding:10px;
        line-height:1.6;
      }
      </style>
      </head>
      <body>
        ${code}
      </body>
      </html>
    `;
  };
}

/* ==============================
MULTI FILE EDITOR SYSTEM
============================== */
function initFileEditorSystem() {

  let projectFiles = {
    "index.html": "<!DOCTYPE html>\n<html>\n<head>\n<title>My Page</title>\n</head>\n<body>\n<h1>Hello 👋</h1>\n</body>\n</html>",
    "style.css": "body{font-family:Arial; background:#f0f0f0;}",
    "script.js": "console.log('Hello Malak');"
  };

  const editors = {};
  const editorArea = document.getElementById("editorArea");
  const fileButtonsContainer = document.getElementById("fileButtons");

  if (!editorArea || !fileButtonsContainer) return;

  function renderFileButtons(){
    fileButtonsContainer.innerHTML = "";
    Object.keys(projectFiles).forEach(file=>{
      let btn = document.createElement("button");
      btn.textContent = file;
      btn.className = "file-btn";
      btn.addEventListener("click", ()=>toggleFileEditor(file, btn));
      fileButtonsContainer.appendChild(btn);
    });
  }

  function toggleFileEditor(file, btn){
    if(editors[file]){
      editorArea.removeChild(editors[file].container);
      delete editors[file];
      btn.classList.remove("active");
      return;
    }

    let div = document.createElement("div");
    div.className = "editor";
    editorArea.appendChild(div);

    let type = file.endsWith(".html") ? "html" : file.endsWith(".css") ? "css" : "javascript";

    let editor = ace.edit(div);
    editor.setTheme("ace/theme/monokai");
    editor.session.setMode(`ace/mode/${type}`);
    editor.setFontSize(window.innerWidth < 768 ? 14 : 16);
    editor.setOptions({wrap:true, showPrintMargin:false, tabSize:2});
    editor.setValue(projectFiles[file]);
    editor.clearSelection();

    // AUTO SAVE
    editor.session.on('change', function(){
      projectFiles[file] = editor.getValue();
    });

    editors[file] = {editor:editor, container:div};
    btn.classList.add("active");
  }

  renderFileButtons();

  /* RUN PROJECT */
  const runBtn = document.querySelector(".run-btn");
  if(runBtn){
    runBtn.addEventListener("click", ()=>{
      const html = projectFiles["index.html"] || "";
      const css = projectFiles["style.css"] || "";
      const js = projectFiles["script.js"] || "";

      const preview = document.querySelector(".editor-preview");
      if(!preview) return;

      preview.srcdoc = `
<html>
<head>
<style>${css}</style>
</head>
<body>
${html}
<script>${js}<\/script>
</body>
</html>
`;
    });
  }

  /* UPLOAD FILE */
  const uploadInput = document.getElementById("uploadFile");
  if(uploadInput){
    uploadInput.addEventListener("change", (e)=>{
      const file = e.target.files[0];
      if(!file) return;

      const name = file.name;
      projectFiles[name] = "";
      renderFileButtons();
    });
  }

  /* DOWNLOAD */
  const downloadBtn = document.querySelector(".download-btn");
  if(downloadBtn){
    downloadBtn.addEventListener("click", ()=>{
      Object.keys(projectFiles).forEach(file=>{
        let content = projectFiles[file];
        let blob = new Blob([content], {type:"text/plain"});
        let link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = file;
        link.click();
      });
    });
  }

  /* NEW FILE */
  const newFileBtn = document.getElementById("newFileBtn");
  if(newFileBtn){
    newFileBtn.addEventListener("click", ()=>{
      const name = prompt("Enter new file name (e.g., new.js)");
      if(!name) return;
      projectFiles[name] = "";
      renderFileButtons();
    });
  }

  /* RESPONSIVE FONT */
  window.addEventListener("resize", ()=>{
    const fontSize = window.innerWidth < 768 ? 14 : 16;
    Object.values(editors).forEach(e=>e.editor.setFontSize(fontSize));
  });

}