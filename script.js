const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const closebtn = document.getElementById('close-btn');
menuToggle.addEventListener('click', () => {
  sidebar.style.display = 'flex';
});

closebtn.addEventListener('click', () => {
    sidebar.style.display = 'none';
})

