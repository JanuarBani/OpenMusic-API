const routes = (handler) => [
  // ===== ALBUM ROUTES =====
  {
    method: 'POST',
    path: '/albums',
    handler: handler.postAlbumHandler, // postAlbumHandler hanya menerima dan menyimpan "satu" album
  },
  {
    method: 'GET',
    path: '/albums/{id}',
    handler: handler.getAlbumsByIdHandler, // getAlbumsByIdHandler mengembalikan "satu"
    // album berdasarkan id
  },
  {
    method: 'PUT',
    path: '/albums/{id}',
    handler: handler.putAlbumByIdHandler, // putAlbumByIdHandler mengubah "satu" album
    // berdasarkan id
  },
  {
    method: 'DELETE',
    path: '/albums/{id}',
    handler: handler.deleteAlbumByIdHandler, // deleteAlbumByIdHandler menghapus "satu"
    // album berdasarkan id
  },
];

module.exports = routes;
