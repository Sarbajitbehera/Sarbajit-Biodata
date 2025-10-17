
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

navToggle.addEventListener('click', () => {
  const visible = navList.getAttribute('data-visible') === 'true';
  navList.setAttribute('data-visible', !visible);
});

