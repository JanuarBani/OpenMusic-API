const Joi = require('joi');

// === Playlist ===
const playlistsPayloadSchema = Joi.object({
  name: Joi.string().required(),
});

module.exports = { playlistsPayloadSchema };
