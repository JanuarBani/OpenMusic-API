const Joi = require('joi');

// === Playlist ===
const playlistSongPayloadSchema = Joi.object({
  songId: Joi.string().required(),
});

module.exports = { playlistSongPayloadSchema };
