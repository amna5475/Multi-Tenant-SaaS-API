require('dotenv').config();

const env = process.env;

module.exports = {
    port: env.PORT || 3000,
    environment: env.NODE_ENV || '',
    jwt: {
        secret: env.JWT_SECRET || 'dev-secret-change-me',
        expiresIn: env.JWT_EXPIRES_IN || '2h'
    },
    security: {
        bcryptRounds: Number(env.BCRYPT_ROUNDS) || 10
    },
    database: {
        // Prefer a single connection string when provided
        url: env.DATABASE_URL || '',

        dbName: env.POSTGRES_DBNAME || 'saas_admin',
        username: env.POSTGRES_USERNAME || 'postgres',
        // Support both POSTGRES_PASS (current) and POSTGRES_PASSWORD (common)
        password: env.POSTGRES_PASS || env.POSTGRES_PASSWORD || 'postgres',
        host: env.POSTGRES_HOST || 'localhost',
        port: Number(env.POSTGRES_PORT) || 5432,

        settings: {
            dbConnections: {
                max: Number(env.MAX_DB_CONNECTIONS) || 100,
                min: Number(env.MIN_DB_CONNECTIONS) || 50
            },
            idleTime: Number(env.IDLE_DB_TIME) || 10000,
            aquireDB: Number(env.ACQUIRE_DB) || 60000,
            evictDB: Number(env.EVICT_DB) || 1000
        }
    }
};