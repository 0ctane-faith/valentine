
const noBtn = document.getElementById('no');
const yesBtn = document.getElementById('yes');
const music = document.getElementById('bg-music');

// Make the "No" button move randomly
noBtn.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);
  noBtn.style.position = 'absolute';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
});

// Play music and show love message on Yes click
yesBtn.addEventListener('click', () => {
  music.play();
  document.body.innerHTML = `
    <h1>I love you forever ❤️</h1>
    <p>You just made my world brighter ✨</p>
  `;
});
