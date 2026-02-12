// Array of your music data
const myMusic = [
  { id: 1, title: "Neon Nights", artist: "Nightwave", cover: "assets/images/albumb1.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "Cyber Pulse", artist: "Nightwave", cover: "assets/images/albumb2.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 3, title: "Synth Waves", artist: "Nightwave", cover: "assets/images/albumb3.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  
  { id: 4, title: "Cyber Pulse", artist: "Nightwave", cover: "assets/images/albumb4.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 5, title: "Synth Waves", artist: "Nightwave", cover: "assets/images/albumb5.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  
  { id: 6, title: "Cyber Pulse", artist: "Nightwave", cover: "assets/images/albumb6.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 7, title: "Synth Waves", artist: "Nightwave", cover: "assets/images/albumb7.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 8, title: "Neon Nights", artist: "Nightwave", cover: "assets/images/albumb8.jpg", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },

];

const track = document.querySelector('.album-track');


// Function to generate HTML for each card
function loadMusic() {
  // We double the array for the seamless "infinite" scroll effect
  const displayMusic = [...myMusic, ...myMusic]; 

  track.innerHTML = displayMusic.map(album => `
    <div class="album-card">
      <div class="image-container">
        <img src="${album.cover}" alt="${album.title}">
        <button class="play-btn" onclick="playAudio(this, '${album.audio}')">
          <span class="play-icon">▶</span>
        </button>
      </div>
      <div class="card-info">
        <h4>${album.title}</h4>
        <p>${album.artist}</p>
      </div>
    </div>
  `).join('');
}

// Global audio controller
let currentAudio = new Audio();

function playAudio(btn, audioSrc) {
  if (currentAudio.src.includes(audioSrc)) {
    if (currentAudio.paused) {
      currentAudio.play();
      btn.innerHTML = "⏸";
    } else {
      currentAudio.pause();
      btn.innerHTML = "▶";
    }
  } else {
    currentAudio.src = audioSrc;
    currentAudio.play();
    // Reset all other buttons to play icon (optional)
    document.querySelectorAll('.play-btn').forEach(b => b.innerHTML = "▶");
    btn.innerHTML = "⏸";
  }

  function switchPlaylist(genre) {
  const player = document.getElementById('spotify-player');
  const buttons = document.querySelectorAll('.genre-btn');
  
  // Remove active class from all buttons
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Add active class to the clicked button
  event.currentTarget.classList.add('active');

  // Define your playlist links here
  const playlists = {
    edm: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4JAvHpj5ZUI", // Change to your EDM link
    singing: "https://open.spotify.com/embed/playlist/37i9dQZF1DX1s9vY9rZ09z", // Change to your Vocal link
    lofi: "https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0Df7X" // Change to your Lofi link
  };

  // Switch the iframe source
  player.src = playlists[genre];
}
}

loadMusic();