/* ==========================================
   USER DASHBOARD - PART 1
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       ELEMENTS
    =============================== */

    const sidebar = document.querySelector(".db-sidebar");
    const sidebarToggle = document.getElementById("sidebar-toggle");
    const overlay = document.getElementById("mobileOverlay");

    const navLinks = document.querySelectorAll(".db-nav-link[data-tab]");
    const panels = document.querySelectorAll(".db-panel");

    const sidebarThemeToggle = document.getElementById("sidebar-theme-toggle");
    const mobileThemeToggle = document.getElementById("mobile-theme-toggle");

    /* ===============================
       SIDEBAR
    =============================== */

    function openSidebar(){

        if(!sidebar) return;

        sidebar.classList.add("active");

        if(overlay){
            overlay.classList.add("active");
        }

        document.body.style.overflow="hidden";

    }

    function closeSidebar(){

        if(!sidebar) return;

        sidebar.classList.remove("active");

        if(overlay){
            overlay.classList.remove("active");
        }

        document.body.style.overflow="";

    }

    function toggleSidebar(){

        if(sidebar.classList.contains("active")){

            closeSidebar();

        }else{

            openSidebar();

        }

    }

    if(sidebarToggle){

        sidebarToggle.addEventListener("click",(e)=>{

            e.stopPropagation();

            toggleSidebar();

        });

    }

    if(overlay){

        overlay.addEventListener("click",closeSidebar);

    }

    /* ===============================
       CLOSE ON OUTSIDE CLICK
    =============================== */

    document.addEventListener("click",(e)=>{

        if(window.innerWidth>768) return;

        if(!sidebar.classList.contains("active")) return;

        if(
            !sidebar.contains(e.target) &&
            !sidebarToggle.contains(e.target)
        ){

            closeSidebar();

        }

    });

    /* ===============================
       ESC KEY
    =============================== */

    document.addEventListener("keydown",(e)=>{

        if(e.key==="Escape"){

            closeSidebar();

        }

    });

    /* ===============================
       WINDOW RESIZE
    =============================== */

    window.addEventListener("resize",()=>{

        if(window.innerWidth>768){

            closeSidebar();

        }

    });

    /* ===============================
       PANEL SWITCHING
    =============================== */

    navLinks.forEach(link=>{

        link.addEventListener("click",()=>{

            navLinks.forEach(item=>{

                item.classList.remove("active");

            });

            panels.forEach(panel=>{

                panel.classList.remove("active");

            });

            link.classList.add("active");

            const tab=link.dataset.tab;

            const panel=document.getElementById(`panel-${tab}`);

            if(panel){

                panel.classList.add("active");

            }

            if(window.innerWidth<=768){

                closeSidebar();

            }

        });

    });

    /* ===============================
       THEME
    =============================== */

    function setTheme(theme){

        document.documentElement.setAttribute("data-theme",theme);

        localStorage.setItem("theme",theme);

    }

    function toggleTheme(){

        const current=document.documentElement.getAttribute("data-theme") || "light";

        if(current==="light"){

            setTheme("dark");

        }else{

            setTheme("light");

        }

    }

    const savedTheme=localStorage.getItem("theme");

    if(savedTheme){

        setTheme(savedTheme);

    }

    if(sidebarThemeToggle){

        sidebarThemeToggle.addEventListener("click",toggleTheme);

    }

    if(mobileThemeToggle){

        mobileThemeToggle.addEventListener("click",toggleTheme);

    }

});
/* ==========================================
   USER DASHBOARD - PART 1
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       ELEMENTS
    =============================== */

    const sidebar = document.querySelector(".db-sidebar");
    const sidebarToggle = document.getElementById("sidebar-toggle");
    const overlay = document.getElementById("mobileOverlay");

    const navLinks = document.querySelectorAll(".db-nav-link[data-tab]");
    const panels = document.querySelectorAll(".db-panel");

    const sidebarThemeToggle = document.getElementById("sidebar-theme-toggle");
    const mobileThemeToggle = document.getElementById("mobile-theme-toggle");

    /* ===============================
       SIDEBAR
    =============================== */

    function openSidebar(){

        if(!sidebar) return;

        sidebar.classList.add("active");

        if(overlay){
            overlay.classList.add("active");
        }

        document.body.style.overflow="hidden";

    }

    function closeSidebar(){

        if(!sidebar) return;

        sidebar.classList.remove("active");

        if(overlay){
            overlay.classList.remove("active");
        }

        document.body.style.overflow="";

    }

    function toggleSidebar(){

        if(sidebar.classList.contains("active")){

            closeSidebar();

        }else{

            openSidebar();

        }

    }

    if(sidebarToggle){

        sidebarToggle.addEventListener("click",(e)=>{

            e.stopPropagation();

            toggleSidebar();

        });

    }

    if(overlay){

        overlay.addEventListener("click",closeSidebar);

    }

    /* ===============================
       CLOSE ON OUTSIDE CLICK
    =============================== */

    document.addEventListener("click",(e)=>{

        if(window.innerWidth>768) return;

        if(!sidebar.classList.contains("active")) return;

        if(
            !sidebar.contains(e.target) &&
            !sidebarToggle.contains(e.target)
        ){

            closeSidebar();

        }

    });

    /* ===============================
       ESC KEY
    =============================== */

    document.addEventListener("keydown",(e)=>{

        if(e.key==="Escape"){

            closeSidebar();

        }

    });

    /* ===============================
       WINDOW RESIZE
    =============================== */

    window.addEventListener("resize",()=>{

        if(window.innerWidth>768){

            closeSidebar();

        }

    });

    /* ===============================
       PANEL SWITCHING
    =============================== */

    navLinks.forEach(link=>{

        link.addEventListener("click",()=>{

            navLinks.forEach(item=>{

                item.classList.remove("active");

            });

            panels.forEach(panel=>{

                panel.classList.remove("active");

            });

            link.classList.add("active");

            const tab=link.dataset.tab;

            const panel=document.getElementById(`panel-${tab}`);

            if(panel){

                panel.classList.add("active");

            }

            if(window.innerWidth<=768){

                closeSidebar();

            }

        });

    });

    /* ===============================
       THEME
    =============================== */

    function setTheme(theme){

        document.documentElement.setAttribute("data-theme",theme);

        localStorage.setItem("theme",theme);

    }

    function toggleTheme(){

        const current=document.documentElement.getAttribute("data-theme") || "light";

        if(current==="light"){

            setTheme("dark");

        }else{

            setTheme("light");

        }

    }

    const savedTheme=localStorage.getItem("theme");

    if(savedTheme){

        setTheme(savedTheme);

    }

    if(sidebarThemeToggle){

        sidebarThemeToggle.addEventListener("click",toggleTheme);

    }

    if(mobileThemeToggle){

        mobileThemeToggle.addEventListener("click",toggleTheme);

    }

});
document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("sidebar-toggle");
    const sidebar = document.querySelector(".db-sidebar");
    const overlay = document.getElementById("mobileOverlay");

    menuBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        sidebar.classList.toggle("active");

        if (overlay) {
            overlay.classList.toggle("active");
        }

    });

    if (overlay) {

        overlay.addEventListener("click", function () {

            sidebar.classList.remove("active");
            overlay.classList.remove("active");

        });

    }

});