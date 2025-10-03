// const SongsHandler = require('./handler');
// const routes = require('./routes');

// module.exports = {
//   name: 'songs',
//   version: '1.0.0',
//   register: async (server, { service }) => {
//     const songsHandler = new SongsHandler(service);
//     server.route(routes(songsHandler));
//   },
// };

const SongsHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'songs',
  version: '1.0.0',
  register: async (server, { songService, albumService, validator }) => {
    const songsHandler = new SongsHandler(songService, albumService, validator);
    server.route(routes(songsHandler));
  },
};
