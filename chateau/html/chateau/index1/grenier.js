window.addEventListener('load', function() {
     var lien = document.getElementById('lienInter');
     var maxWidth = window.innerWidth - lien.offsetWidth;
     var maxHeight = window.innerHeight - lien.offsetHeight;
     lien.style.position = 'absolute';
     lien.style.left = Math.floor(Math.random() * maxWidth) + 'px';
     lien.style.top = Math.floor(Math.random() * maxHeight) + 'px';
 });

