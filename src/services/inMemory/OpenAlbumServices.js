const { nanoid } = require('nanoid');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');

class OpenAlbumServices {
  constructor() {
    this.albums = [];
  }

  addAlbum({ name, year }) {
    const id = `album-${nanoid(16)}`;
    const newAlbum = { id, name, year };

    this.albums.push(newAlbum);

    const isSuccess = this.albums.some((album) => album.id === id);
    if (!isSuccess) throw new InvariantError('Album gagal ditambahkan');

    return id;
  }

  getAlbumsById(id) {
    const album = this.albums.find((a) => a.id === id);
    if (!album) throw new NotFoundError('Album tidak ditemukan');
    return album;
  }

  editAlbumById(id, { name, year }) {
    const index = this.albums.findIndex((album) => album.id === id);
    if (index === -1) throw new NotFoundError('Gagal memperbarui album. Id tidak ditemukan');
    this.albums[index] = { ...this.albums[index], name, year };
  }

  deleteAlbumById(id) {
    const index = this.albums.findIndex((album) => album.id === id);
    if (index === -1) throw new NotFoundError('Album gagal dihapus. Id tidak ditemukan');
    this.albums.splice(index, 1);
  }
}

module.exports = OpenAlbumServices;
