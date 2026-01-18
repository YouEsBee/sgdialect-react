export default (sequelize, Sequelize) => {
    const Dictionary = sequelize.define("dictionary", {
        dialect: {
            type: Sequelize.STRING,
        },
        title: {
            type: Sequelize.STRING,
        },
        en: {
            type: Sequelize.STRING,
        },
        cn: {
            type: Sequelize.STRING,
        },
        published: {
            type: Sequelize.BOOLEAN,
        }
    });
    return Dictionary;
};