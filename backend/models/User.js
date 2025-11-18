const { DataTypes, Sequelize } = require("sequelize");

module.exports = (sequelize) => {
    const UserModel = sequelize.define('users', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        role: {
            type: DataTypes.ENUM("admin", "user"),
            allowNull: true,
        }
    }, {
        timestamps: true,
        tableName: 'users', // You can specify the table name here
    });

    return UserModel;
};