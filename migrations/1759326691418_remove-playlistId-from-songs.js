/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  // Hapus kolom playlistId di tabel songs
  pgm.dropColumn('songs', 'playlistId');
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  // Kalau rollback, tambahkan lagi kolom playlistId
  pgm.addColumn('songs', {
    playlistId: {
      type: 'VARCHAR(50)',
    },
  });
};
