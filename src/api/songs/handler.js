class SongsHandler {
  constructor(songService, albumService, validator) {
    this.songService = songService;
    this.albumService = albumService;
    this.validator = validator;

    this.postSongHandler = this.postSongHandler.bind(this);
    // this.getSongsHandler = this.getSongsHandler.bind(this);
    this.getSongByIdHandler = this.getSongByIdHandler.bind(this);
    this.putSongByIdHandler = this.putSongByIdHandler.bind(this);
    this.deleteSongByIdHandler = this.deleteSongByIdHandler.bind(this);
    this.getSongsSearchHandler = this.getSongsSearchHandler.bind(this);
  }

  async postSongHandler(request, h) {
    this.validator.validateSongPayload(request.payload);

    const {
      title, year, performer, genre, duration, albumId,
    } = request.payload;

    // --- validasi albumId hanya kalau dikirim ---
    let finalAlbumId = null;
    if (albumId !== undefined && albumId !== null) {
      if (typeof albumId !== 'string' || albumId.trim() === '') {
        throw new Error('albumId tidak valid');
      }
      // cek keberadaan album di DB → harus pakai await
      await this.albumService.getAlbumsById(albumId);
      finalAlbumId = albumId;
    }

    // --- simpan lagu lengkap ---
    const songId = await this.songService.addSong({
      title,
      year,
      performer,
      genre,
      duration,
      albumId: finalAlbumId, // selalu tersimpan walau null
    });

    // debug: ambil kembali song dari DB
    // const savedSong = await this.songService.getSongById(songId);
    // console.log(savedSong);

    const response = h.response({
      status: 'success',
      message: 'Lagu berhasil ditambahkan',
      data: { songId },
    });
    response.code(201);
    return response;
  }

  async getSongsSearchHandler(request) {
  // Validasi query
    const query = this.validator.validateQuery(request.query);

    let songs;

    if (query.title || query.performer) {
    // Ada query → search
      songs = await this.songService.getSongsSearch(query);
    } else {
    // Tidak ada query → ambil semua
      songs = await this.songService.getSongs();
    }

    // Format hasil: hanya ambil id, title, performer
    const formattedSongs = songs.map(({ id, title, performer }) => ({
      id,
      title,
      performer,
    }));

    // Return hasil
    return {
      status: 'success',
      data: {
        songs: formattedSongs, // <- gunakan nama 'songs' di response
      },
    };
  }

  async getSongByIdHandler(request) {
    const { id } = request.params;
    const song = await this.songService.getSongById(id); // sudah lengkap
    console.log(song);
    return {
      status: 'success',
      data: { song },
    };
  }

  async putSongByIdHandler(request) {
    this.validator.validateSongPayload(request.payload);
    const { id } = request.params;
    const {
      title, year, genre, performer, duration, albumId,
    } = request.payload;

    const songData = {
      title, year, genre, performer, duration,
    };

    if (albumId !== undefined) {
      if (typeof albumId !== 'string' || albumId.trim() === '') {
        throw new Error('albumId tidak valid');
      }

      // Pastikan album benar-benar ada
      await this.albumService.getAlbumsById(albumId);
      songData.albumId = albumId;
    }

    await this.songService.editSongById(id, songData);

    return {
      status: 'success',
      message: 'Lagu berhasil diperbarui',
    };
  }

  async deleteSongByIdHandler(request) {
    const { id } = request.params;
    await this.songService.deleteSongById(id);

    return {
      status: 'success',
      message: 'Lagu berhasil dihapus',
    };
  }
}

module.exports = SongsHandler;
