const { DataTypes, Sequelize } = require("sequelize");

module.exports = (sequelize) => {
    const QuizAttemptModel = sequelize.define('quiz_attempts', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        totalScore: DataTypes.INTEGER
    }, {
        timestamps: true,
        tableName: 'quiz_attempts', // You can specify the table name here
    });

    return QuizAttemptModel;
};
