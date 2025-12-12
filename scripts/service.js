 
import songModel from './model.js'

export const songService = {
  async fetchSongs (artist = 'shawn mendes') {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${artist}&entity=song`
    )
    if (!response.ok) {
      throw new Error('Http error')
    }
    const data = await response.json()
    const songs = data.results.map(
      song =>
        new songModel(
          song.artistName,
          song.trackName,
          song.trackId,
          song.previewUrl,
          song.artworkUrl100
        )
    )
    return songs
  },

  saveSongs (song) {
    let fav = JSON.parse(localStorage.getItem('favoriteSongs') || '[]')
    // Avoid duplicates by trackId
    if (!fav.some(s => s.trackId === song.trackId)) {
      fav.push(song)
      localStorage.setItem('favoriteSongs', JSON.stringify(fav))
    }
    console.log(song)
    return fav
  },

  getPlaylist () {
    return JSON.parse(localStorage.getItem('favoriteSongs') || '[]')
  },

   removeSong (trackId) {
    let fav = JSON.parse(localStorage.getItem('favoriteSongs') || '[]');
    fav = fav.filter(s => String(s.trackId) !== String(trackId));
    localStorage.setItem('favoriteSongs', JSON.stringify(fav));
    return fav;
  }
}
