const pgp = require("pg-promise")(/* options */);
const connection = pgp("postgres://blutzerz:11111111@localhost:5432/postgres");

module.exports = connection;
