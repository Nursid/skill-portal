const dbConfig = require("../config/db");
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operationsAliases: false,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  },
});
sequelize
  .authenticate()
  .then(() => {
    console.log("connected ....");
  })
  .catch((error) => {
    console.log("Error" + error);
  });

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.QuestionModel = require("./Question")(sequelize, DataTypes);
db.QuiztionAnsawerModel = require("./QuizAnswer")(sequelize, DataTypes);
db.QuizAttemptModel = require("./QuizAttempt")(sequelize, DataTypes);
db.UserModel = require("./User")(sequelize, DataTypes);
db.Skills = require("./Skills")(sequelize, DataTypes);

db.Skills.hasMany(db.QuestionModel, {
  foreignKey: "skillId",
});
db.QuestionModel.belongsTo(db.Skills, {
  foreignKey: "skillId",
});

db.UserModel.hasMany(db.QuizAttemptModel, {
  foreignKey: "userId",
});
db.QuizAttemptModel.belongsTo(db.UserModel, {
  foreignKey: "userId",
});

db.QuizAttemptModel.hasMany(db.QuiztionAnsawerModel, {
  foreignKey: "attemptId",
});
db.QuiztionAnsawerModel.belongsTo(db.QuizAttemptModel, {
  foreignKey: "attemptId",
});

db.QuestionModel.hasMany(db.QuiztionAnsawerModel, {
  foreignKey: "questionId",
});
db.QuiztionAnsawerModel.belongsTo(db.QuestionModel, {
  foreignKey: "questionId",
});

// QuizAttemptModel.hasMany(QuiztionAnsawerModel, { foreignKey: "attemptId" });
// QuiztionAnsawerModel.belongsTo(QuizAttemptModel, { foreignKey: "attemptId" });



db.sequelize.sync({ force: false, alter: true }).then(() => {
  console.log("re-sync done!");
});

module.exports = db;