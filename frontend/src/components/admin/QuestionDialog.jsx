import { useState } from 'react';
import { api } from '@/api/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle, XCircle } from 'lucide-react';

export default function QuestionDialog({ question, skills, onClose, onSave }) {

  const [formData, setFormData] = useState({
    question: question?.question || "",
    skillId: question?.skillId || "",
    optionA: question?.optionA || "",
    optionB: question?.optionB || "",
    optionC: question?.optionC || "",
    optionD: question?.optionD || "",
    correctAnswer: question?.correctAnswer || "",
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (question) {
        await api.updateQuestion(question.id, formData);
      } else {
        await api.createQuestion(formData);
      }
      onSave();
      onClose();
    } catch (err) {
      console.error("Failed to save:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{question ? 'Edit Question' : 'Add New Question'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Skill */}
          <div className="space-y-2">
            <Label>Skill</Label>
            <Select
              value={formData.skillId.toString()}
              onValueChange={(value) =>
                setFormData({ ...formData, skillId: parseInt(value) })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select skill" />
              </SelectTrigger>
              <SelectContent>
                {skills?.map((skill) => (
                  <SelectItem key={skill.id} value={skill.id.toString()}>
                    {skill.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Question */}
          <div className="space-y-2">
            <Label>Question</Label>
            <Textarea
              value={formData.question}
              onChange={(e) =>
                setFormData({ ...formData, question: e.target.value })
              }
              placeholder="Enter your question"
              required
            />
          </div>

          {/* Options */}
          <div className="space-y-3">
            <Label>Options (Select Correct Answer)</Label>

            {["A", "B", "C", "D"].map((opt) => {
              const key = `option${opt}`;
              return (
                <div key={opt} className="flex gap-2 items-center">
                  <Input
                    value={formData[key]}
                    onChange={(e) =>
                      setFormData({ ...formData, [key]: e.target.value })
                    }
                    placeholder={`Option ${opt}`}
                    required
                  />

                  <Button
                    type="button"
                    variant={formData.correctAnswer === opt ? "default" : "outline"}
                    onClick={() =>
                      setFormData({ ...formData, correctAnswer: opt })
                    }
                    className="shrink-0"
                  >
                    {formData.correctAnswer === opt ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              );
            })}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Question"}
            </Button>
          </DialogFooter>

        </form>
      </DialogContent>
    </Dialog>
  );
}
