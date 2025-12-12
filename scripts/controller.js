import { songService } from './service.js'
import { createSongCard } from './view.js'

let currentAudio = null

const main = document.querySelector('#main')
const userinput = document.querySelector('#userInput')
const search = document.querySelector('#search')
const loader = document.querySelector('#loader')
search.addEventListener('click', userInput)
const listBtn = document.querySelector('#playlist')

listBtn.addEventListener('click', printPlaylist)

function userInput () {
  const user = userinput.value
  console.log(user)
  displaySongs(user)
}

function handleAudioElements () {
  const allAudios = main.querySelectorAll('audio')
  allAudios.forEach(audio => {
    audio.addEventListener('play', () => {
      if (currentAudio && currentAudio !== audio) {
        currentAudio.pause()
      }
      currentAudio = audio
    })
  })
}

async function displaySongs (user) {
  main.innerHTML = ''
  loader.classList.remove('hidden')
  try {
    const songs = await songService.fetchSongs(user)

    if (songs.length === 0) {
      loader.classList.add('hidden')
      main.innerHTML = '<p>No songs found. Try another search.</p>'
      return
    }

    for (let song of songs) {
      const mainHTML = createSongCard(song)
      main.insertAdjacentHTML('beforeend', mainHTML)
      // console.log(song)
    }
    loader.classList.add('hidden')
    handleAudioElements()
  } catch (error) {
    console.log('Error', error)
    main.innerHTML = '<p>No songs found. Try another search.</p>'
    loader.classList.add('hidden')
  }

  // console.log(songs);
}

displaySongs()

document.getElementById('main').addEventListener('click', function (e) {
  const heart = e.target.closest('.icon-heart')
  if (heart) {
    const parent = heart.parentElement
    handleHeartClick(parent)
    return
  }
  const enlarge = e.target.closest('.icon-enlarge')
  if (enlarge) {
    const card = enlarge.parentElement
    showEnlargeModal(card)
    return
  }
})

function showEnlargeModal (card) {
  const artistName = card.querySelector('.price')?.textContent
  const trackName = card.querySelector('.product-title')?.textContent
  const artworkUrl100 = card.querySelector('img')?.src
  const previewUrl = card.querySelector('audio')?.src
  const trackId = card.getAttribute('data-trackid')
  let modal = document.getElementById('enlarge-modal')
  if (!modal) {
    modal = document.createElement('div')
    modal.id = 'enlarge-modal'
    modal.innerHTML = `
      <div class="enlarge-modal-bg"></div>
      <div class="enlarge-modal-content">
        <span class="enlarge-modal-close">&times;</span>
        <div class="enlarge-modal-img"><img src="${artworkUrl100}" /></div>
        <h3 class="enlarge-modal-title">${trackName}</h3>
        <div class="enlarge-modal-artist">${artistName}</div>
        <div id="audio-gif-container" style="display:none;text-align:center;margin:10px 0;">
          <img id="audio-gif" src="audio-8777.gif" alt="Audio Playing" style="height:48px;" />
        </div>
        <audio id="enlarge-audio" src="${previewUrl}" controls style="width:100%;margin-top:10px;"></audio>
      </div>
    `
    document.body.appendChild(modal)
  } else {
    modal.querySelector('.enlarge-modal-img img').src = artworkUrl100
    modal.querySelector('.enlarge-modal-title').textContent = trackName
    modal.querySelector('.enlarge-modal-artist').textContent = artistName
    modal.querySelector('#enlarge-audio').src = previewUrl
    modal.querySelector('#audio-gif-container').style.display = 'none'
  }
  modal.style.display = 'flex'
  document.body.style.overflow = 'hidden'
  modal.querySelector('.enlarge-modal-close').onclick = function () {
    modal.style.display = 'none'
    document.body.style.overflow = ''
    modal.querySelector('#enlarge-audio').pause()
    modal.querySelector('#audio-gif-container').style.display = 'none'
  }
  modal.querySelector('.enlarge-modal-bg').onclick = function () {
    modal.style.display = 'none'
    document.body.style.overflow = ''
    modal.querySelector('#enlarge-audio').pause()
    modal.querySelector('#audio-gif-container').style.display = 'none'
  }
  const audio = modal.querySelector('#enlarge-audio')
  const gif = modal.querySelector('#audio-gif-container')
  audio.onplay = () => {
    gif.style.display = 'block'
  }
  audio.onpause = () => {
    gif.style.display = 'none'
  }
  audio.onended = () => {
    gif.style.display = 'none'
  }
}

function handleHeartClick (card) {
  const artistName = card.querySelector('.price')?.textContent
  const trackName = card.querySelector('.product-title')?.textContent
  const artworkUrl100 = card.querySelector('img')?.src
  const previewUrl = card.querySelector('audio')?.src
  const trackId = card.getAttribute('data-trackid')
  // console.log(artistName);
  // console.log(trackName);
  // console.log(artworkUrl100);
  // console.log(previewUrl);
  const song = { artistName, trackName, trackId, previewUrl, artworkUrl100 }
  const heart = card.querySelector('.icon-heart')
  if (heart && heart.classList.contains('filled')) {
    // Remove from favorites
    songService.removeSong(song.trackId)
    heart.classList.remove('filled')
    const svg = heart.querySelector('svg path')
    if (svg) svg.setAttribute('fill', 'none')
  } else {
    // Add to favorites
    songService.saveSongs(song)
    if (heart) {
      heart.classList.add('filled')
      const svg = heart.querySelector('svg path')
      if (svg) svg.setAttribute('fill', '#e74c3c')
    }
  }
}

function printPlaylist () {
  const playlist = songService.getPlaylist()
  main.innerHTML = ''
  loader.classList.remove('hidden')
  for (let song of playlist) {
    const mainHTML = createSongCard(song)
    main.insertAdjacentHTML('beforeend', mainHTML)
    loader.classList.add('hidden')
    console.log(song)
  }
  console.log(playlist)
}
