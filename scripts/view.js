export function createSongCard(song){
    return (
        `
        <div class="product-card" data-trackid="${song.trackId}">
            <span class="icon-enlarge" title="Enlarge">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>
            </span>
            <span class="icon-heart${isSongFavourite(song.trackId) ? ' filled' : ''}" title="Add to Favourites">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="${isSongFavourite(song.trackId) ? '#e74c3c' : 'none'}" stroke="#e74c3c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </span>
            <div class="image-container">
                <img src="${song.artworkUrl100}" >
            </div>
            <h3 class="product-title">${song.trackName}</h3>
            <div class="card-footer">
                <div class="price">${song.artistName}</div>
            </div>
            <div class="category-tag"><audio src="${song.previewUrl}" controls></audio></div>
        </div>
        `
    )
}

export function isSongFavourite(trackId) {
    try {
        const favs = JSON.parse(localStorage.getItem('favoriteSongs') || '[]');
        return favs.some(s => String(s.trackId) === String(trackId));
    } catch {
        return false;
    }
}