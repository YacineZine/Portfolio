const btn = document.querySelectorAll('.controls .control');
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

// Page navigation function
const pageReload = () => {
    for (let i = 0; i < btn.length; i++) {
        btn[i].onclick = function () {
            let curbnt = document.querySelectorAll('.active-btn');
            curbnt[0].classList.remove('active-btn');
            this.classList.add('active-btn');

            let id = btn[i].dataset.id;
            let cursect = document.querySelectorAll('.active');
            cursect[0].classList.remove('active');
            document.getElementById(id).classList.add('active');
        }
    }
}

// Theme toggle function
const toggleTheme = () => {
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// Initialize functions
pageReload();
themeToggle.addEventListener('click', toggleTheme);


