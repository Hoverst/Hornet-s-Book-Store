const toggleblack = document.getElementById('siteToggle');
toggleblack.addEventListener('change', () => {
  document.body.classList.toggle('toggled', toggleblack.checked);
});


const toggle = document.getElementById('siteToggle');
const links = document.querySelectorAll('.dynamic-link');
const specialBtns = document.querySelectorAll('.special-btn');


toggle.addEventListener('change', () => {
  if (toggle.checked) {
    links.forEach(link => {
      link.dataset.original = link.href;
      link.href = "https://hoverst.github.io/Last-Wish-Opt/Hornetl/html/index.html";
    });
  } else {
    links.forEach(link => {
      if (link.dataset.original) {
        link.href = link.dataset.original;
      }
    });
  }
});

specialBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    toggle.checked = false; 
    toggle.dispatchEvent(new Event('change')); 
  });
});
