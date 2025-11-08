// Put your default images and captions here!
const imagePaths = [
  "image.png",
  "WhatsApp Image 2025-11-08 at 11.04.54 AM.jpeg",
  "WhatsApp Image 2025-11-08 at 11.07.47 AM.jpeg",
  "WhatsApp Image 2025-11-08 at 11.09.14 AM.jpeg",
  "WhatsApp Image 2025-11-08 at 11.01.45 AM.jpeg"
];
const captions = [
  "Our special moments together!",
  "Keep shining together,always!",
  "Cherished family time!",
  "Forever together!",
  "Endless smiles,endless love!"
];

document.getElementById("celebrateBtn").onclick = function() {
  popHearts();
  showAllPhotos();
  playMusicAuto();
};

// Heart pop animation
function popHearts() {
  const container = document.getElementById('hearts-container');
  for (let i = 0; i < 16; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random()*80 + 10 + '%';
    heart.style.top = Math.random()*30 + 55 + '%';
    heart.innerHTML = `<svg viewBox="0 0 32 32" width="36" height="36"><path fill="#ff4d88" d="M23.6,4.6c-2.4,0-4.7,1.1-6.1,3c-1.5-1.9-3.7-3-6.1-3C6,4.6,3,7.6,3,11.2c0,8.2,12.4,15.1,13,15.4 c0.3,0.2,0.7,0.2,1,0c0.5-0.3,13-7.2,13-15.4C29,7.6,26,4.6,23.6,4.6z"/></svg>`;
    container.appendChild(heart);
    setTimeout(()=>heart.remove(),2000);
  }
}

// Display ALL hardcoded photos as a grid with their captions
function showAllPhotos() {
  const displayDiv = document.getElementById('photoDisplay');
  displayDiv.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    if (imagePaths[i]) {
      const card = document.createElement('div');
      card.className = 'photo-card';
      const img = document.createElement('img');
      img.src = imagePaths[i];
      img.alt = captions[i];
      card.appendChild(img);
      const cap = document.createElement('div');
      cap.className = 'photo-caption';
      cap.textContent = captions[i];
      card.appendChild(cap);
      displayDiv.appendChild(card);
    }
  }
  displayDiv.style.display = "flex";
}

// Auto-play music hidden (no button shown)
function playMusicAuto() {
  const audio = document.getElementById('audioPlayer');
  audio.autoplay = true;
  audio.loop = true;
  audio.volume = 0.8;
  audio.play().catch(()=>{});
  audio.style.display = "none";
}
