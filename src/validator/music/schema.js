const Joi = require('joi');

// === Album ===
const AlbumPayloadSchema = Joi.object({
  name: Joi.string().required(),
  year: Joi.number().integer().min(1900).max(3000)
    .required(),
});

// === Song ===
const SongPayloadSchema = Joi.object({
  title: Joi.string().required(),
  year: Joi.number().integer().min(1900).max(3000)
    .required(),
  genre: Joi.string().required(),
  performer: Joi.string().required(),
  duration: Joi.number().integer().optional(),
  albumId: Joi.string().optional().allow(null),
});

// Query schema untuk endpoint GET /songs
const SongQuerySchema = Joi.object({
  title: Joi.string().allow(''), // boleh string kosong
  performer: Joi.string().allow(''), // boleh string kosong
});

module.exports = { AlbumPayloadSchema, SongPayloadSchema, SongQuerySchema };
