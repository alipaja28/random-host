// file main.js - tangani tombol Open di index.html
document.addEventListener('DOMContentLoaded', function() {
  var openBtn = document.getElementById('openBtn');
  if (!openBtn) return;

  openBtn.addEventListener('click', function() {
    // efek kecil: tombol nge-fade sebelum pindah
    openBtn.style.transition = 'transform .25s ease, opacity .25s ease';
    openBtn.style.transform = 'scale(0.96)';
    openBtn.style.opacity = '0.6';

    // delay 600ms lalu redirect ke gallery
    setTimeout(function() {
      window.location.href = 'gallery.html';
    }, 600);
  });
});
