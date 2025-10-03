// mapping album dari DB ke model API
const mapAlbumDBToModel = ({ id, name, year }) => ({
  id,
  name,
  year,
});

// mapping song dari DB ke model API
const mapSongDBToModel = ({
  id,
  title,
  year,
  performer,
  genre,
  duration,
  // eslint-disable-next-line camelcase
  album_id,
}) => ({
  id,
  title,
  year,
  performer,
  genre,
  duration,
  // eslint-disable-next-line camelcase
  albumId: album_id, // ubah snake_case -> camelCase
});

module.exports = { mapAlbumDBToModel, mapSongDBToModel };
