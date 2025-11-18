const { DataTypes, Sequelize } = require("sequelize");

module.exports = (sequelize) => {
    const SkillModel = sequelize.define('skills', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }, {
        timestamps: true,
        tableName: 'skills', // You can specify the table name here
    });

    return SkillModel;
};