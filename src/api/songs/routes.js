const routes = (handler) => [
  // ===== SONG ROUTES =====
  {
    method: 'POST',
    path: '/songs',
    handler: handler.postSongHandler, // postSongHandler hanya menerima dan menyimpan
    // "satu" lagu
  },
  {
    method: 'GET',
    path: '/songs',
    handler: handler.getSongsSearchHandler, // getSongsSearchHandler mengembalikan "banyak" lagu
  },
  {
    method: 'GET',
    path: '/songs/{id}',
    handler: handler.getSongByIdHandler, // getSongByIdHandler mengembalikan "satu" lagu
    // berdasarkan id
  },
  {
    method: 'PUT',
    path: '/songs/{id}',
    handler: handler.putSongByIdHandler, // putSongByIdHandler mengubah "satu" lagu berdasarkan id
  },
  {
    method: 'DELETE',
    path: '/songs/{id}',
    handler: handler.deleteSongByIdHandler, // deleteSongByIdHandler menghapus "satu"
    // lagu berdasarkan id
  },
];

module.exports = routes;
