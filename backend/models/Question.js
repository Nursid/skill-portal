const { DataTypes, Sequelize } = require("sequelize");

module.exports = (sequelize) => {
    const Question = sequelize.define('Question', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        question: DataTypes.TEXT,
        optionA: DataTypes.STRING,
        optionB: DataTypes.STRING,
        optionC: DataTypes.STRING,
        optionD: DataTypes.STRING,
        correctAnswer: DataTypes.STRING,
        skillId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'skills',
                key: 'id'
            }
        }

    }, {
        timestamps: true,
        tableName: 'questions', 
    });

    return Question;
};

