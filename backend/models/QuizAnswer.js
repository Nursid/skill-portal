
const { DataTypes, Sequelize } = require("sequelize");

module.exports = (sequelize) => {
    const QuizAnswer = sequelize.define('QuizAnswer', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        
        attemptId: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'quiz_attempts',
            key: 'id'
          }
        },
    
        questionId: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: 'questions',
            key: 'id'
          }
        },
    
        selectedOption: DataTypes.STRING,
        isCorrect: DataTypes.BOOLEAN
    }, {
        timestamps: true,
        tableName: 'quiz_answer'
    });    

    return QuizAnswer;
};

