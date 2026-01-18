export default {
    HOST: "localhost",
    USER: "postgres",
    PASSWORD: "sgdialect26",
    DB: "dictionary",
    dialect: "postgres",
    PORT: 5432,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
};