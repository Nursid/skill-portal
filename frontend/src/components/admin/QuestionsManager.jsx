import { useState, useEffect } from 'react';
import { api } from '@/api/api';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle } from 'lucide-react';
import QuestionDialog from './QuestionDialog';

export default function QuestionsManager() {    
    const [questions, setQuestions] = useState([]);
    const [skills, setSkills] = useState([]);
    const [selectedSkill, setSelectedSkill] = useState('all');
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
  

    useEffect(() => {
      loadData();
    }, [selectedSkill]);
  
    const loadData = async () => {
      try {
        const [questionsData, skillsData] = await Promise.all([
          api.getQuestions(selectedSkill !== 'all' ? selectedSkill : null),
          api.getSkills(),
        ]);
        setQuestions(questionsData?.questions);
        setSkills(skillsData?.skills);
      } catch (err) {
        console.error('Failed to load data:', err);
      }
    };
  
    const handleDelete = async (id) => {
      if (confirm('Are you sure you want to delete this question?')) {
        try {
          await api.deleteQuestion(id);
          loadData();
        } catch (err) {
          console.error('Failed to delete:', err);
        }
      }
    };
  
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Select value={selectedSkill} onValueChange={setSelectedSkill}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Filter by skill" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Skills</SelectItem>
              {skills?.map((skill) => (
                <SelectItem key={skill.id} value={skill.id.toString()}>
                  {skill.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
  
          <Button onClick={() => { setEditingQuestion(null); setShowDialog(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Add Question
          </Button>
        </div>
  
        <div className="grid gap-4">
          {questions.map((question) => (
            <Card key={question.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{question.questionText}</CardTitle>
                    <CardDescription>
                      {skills?.find(s => s.id === question.skillId)?.name}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => { setEditingQuestion(question); setShowDialog(true); }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(question.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {question.options?.map((option, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded border ${
                        option.isCorrect ? 'bg-green-50 border-green-200' : ''
                      }`}
                    >
                      {option.optionText}
                      {option.isCorrect && (
                        <CheckCircle className="inline h-4 w-4 ml-2 text-green-600" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
  
        {showDialog && (
          <QuestionDialog
            question={editingQuestion}
            skills={skills}
            onClose={() => setShowDialog(false)}
            onSave={loadData}
          />
        )}
      </div>
    );
  };