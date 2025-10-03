const { nanoid } = require('nanoid');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');

class OpenSongServices {
  constructor() {
    this.songs = [];
  }

  addSong({
    title, year, performer, genre, duration, albumId,
  }) {
    const id = `song-${nanoid(16)}`;
    const newSong = {
      id,
      title,
      year,
      performer,
      genre,
      duration,
      albumId: albumId || null, // <= default null
    };

    this.songs.push(newSong);
    const isSuccess = this.songs.some((song) => song.id === id);
    if (!isSuccess) throw new InvariantError('Lagu gagal ditambahkan');

    return id;
  }

  getSongs() { return this.songs; }

  getSongById(id) {
    const song = this.songs.find((s) => s.id === id);
    if (!song) throw new NotFoundError('Lagu tidak ditemukan');
    return song;
  }

  editSongById(id, {
    title, year, performer, genre, duration, albumId,
  }) {
    const index = this.songs.findIndex((song) => song.id === id);
    if (index === -1) throw new NotFoundError('Gagal memperbarui Lagu. Id tidak ditemukan');
    this.songs[index] = {
      ...this.songs[index], title, year, performer, genre, duration, albumId,
    };
  }

  deleteSongById(id) {
    const index = this.songs.findIndex((song) => song.id === id);
    if (index === -1) throw new NotFoundError('Lagu gagal dihapus. Id tidak ditemukan');
    this.songs.splice(index, 1);
  }
}

module.exports = OpenSongServices;
