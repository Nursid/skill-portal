const db = require("../models");
const QuestionModel = db.QuestionModel;

const createQuestion = async (req, res) => {
    try{
        const data = req.body
        const question = await QuestionModel.create(data);
        res.status(201).json({ message: "Question created successfully", question });
    }catch(error){
        return res.status(500).json({error: "internal server error"+error})
    }
};


const updateQuestion = async (req, res) => {
    try{
        const data = req.body
        const question = await QuestionModel.update(data,{
            where: {
                id: req.params.id
            }
        });
        res.status(201).json({ message: "Question updated successfully", question });
    }catch(error){
        return res.status(500).json({error: "internal server error"+error})
    }
};

const getQuestions = async (req, res) => {
    try{

        const questions = await QuestionModel.findAll();
        if(!questions){
           return res.status(200).json({ questions: [] });
        }
        return res.status(200).json({ questions });
    }catch(error){
        return res.status(500).json({error: "internal server error"+error})
    }
};

module.exports = { createQuestion, getQuestions, updateQuestion };