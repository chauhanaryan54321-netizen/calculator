const songs = [
{
    title: "aar_music-bollywood",
    artist: "Artist A",
    src: "music_Player\songs\aar_music-bollywood-punjabi-music-bhangra-beat-319889.mp3"
},
{
    title: "kontraa-dooriyan",
    artist: "Artist B",
    src: "songs/song2.mp3"
},
{
    title: "rahulsapkal-trending",
    artist: "Artist C",
    src: "songs/song3.mp3"
}
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");

let currentSong = 0;

function loadSong(index){
    audio.src = songs[index].src;
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
}

loadSong(currentSong);

playBtn.addEventListener("click", () => {

    if(audio.paused){
        audio.play();
        playBtn.textContent = "⏸";
    }else{
        audio.pause();
        playBtn.textContent = "▶";
    }

});

nextBtn.addEventListener("click", () => {
    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
});

prevBtn.addEventListener("click", () => {
    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
});

audio.addEventListener("timeupdate", () => {

    progress.value = (audio.currentTime / audio.duration) * 100 || 0;

    currentTime.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
}); 

progress.addEventListener("input", () => {

    audio.currentTime = (progress.value / 100) * audio.duration;

});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

function formatTime(time){

    let minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    return `${minutes}:${seconds}`;
}

audio.addEventListener("ended", () => {

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    audio.play();

});

songs.forEach((song,index)=>{

    let li = document.createElement("li");

    li.textContent = `${song.title} - ${song.artist}`;

    li.addEventListener("click",()=>{

        currentSong = index;

        loadSong(currentSong);

        audio.play();

        playBtn.textContent = "⏸";
    });

    playlist.appendChild(li);

});

document.getElementById("fileInput").addEventListener("change", function(e) {

    const file = e.target.files[0];

    if(file){
        audio.src = URL.createObjectURL(file);
        title.textContent = file.name;
        artist.textContent = "Local File";
    }
});
const audio = new Audio();
let currentSong = 0;
function loadSong(index) {
    audio.src = songs[index].src;

    document.getElementById("tittle").textContent = songs[index].tittle;
    document.getElementById("artist").textContent = songs[index].artist;

}
loadSong(currentSong);
