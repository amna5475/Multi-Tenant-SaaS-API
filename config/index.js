require('dotenv').config();

const PG_HOST = process.env.POSTGRES_HOST || 'localhost';
const PG_PORT = Number(process.env.POSTGRES_PORT || 5432);
const PG_DB = process.env.POSTGRES_DBNAME || 'myapp';
const PG_USER = process.env.POSTGRES_USERNAME || 'postgres';
const PG_PASS = process.env.POSTGRES_PASS || process.env.POSTGRES_PASSWORD || 'postgres';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';
const BCRYPT_ROUNDS = Number(process.env.BCRYPT_ROUNDS || 10);
const DATABASE_URL =
  process.env.DATABASE_URL || `postgres://${PG_USER}:${PG_PASS}@${PG_HOST}:${PG_PORT}/${PG_DB}`;
const PG_SSL = process.env.PG_SSL === 'true';

module.exports = {
  JWT_SECRET,
  JWT_EXPIRES_IN,
  BCRYPT_ROUNDS,
  DATABASE_URL,
  PG_SSL,
};

