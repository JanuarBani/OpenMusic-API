const PlaylistSongHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'playlistssongs',
  version: '1.0.0',
  register: async (server, { playlistSongService, validator }) => {
    const playlistsongHandler = new PlaylistSongHandler(playlistSongService, validator);
    server.route(routes(playlistsongHandler));
  },
};
