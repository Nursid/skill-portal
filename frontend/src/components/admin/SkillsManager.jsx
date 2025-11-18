import { useState, useEffect } from 'react';
import { api } from '@/api/api';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2 } from 'lucide-react';
import SkillDialog from './SkillDialog';

export default function SkillsManager() {   
    const [skills, setSkills] = useState([]);
    const [editingSkill, setEditingSkill] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
  
    useEffect(() => {
      loadSkills();
    }, []);
  
    const loadSkills = async () => {
      try {
        const data = await api.getSkills();
        setSkills(data.skills);
      } catch (err) {
        console.error('Failed to load skills:', err);
      }
    };
  
    const handleDelete = async (id) => {
      if (confirm('Are you sure? This will delete all associated questions.')) {
        try {
          await api.deleteSkill(id);
          loadSkills();
        } catch (err) {
          console.error('Failed to delete:', err);
        }
      }
    };
  
    return (
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button onClick={() => { setEditingSkill(null); setShowDialog(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Add Skill
          </Button>
        </div>
  
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <Card key={skill.id}>
              <CardHeader>
                <CardTitle>{skill.name}</CardTitle>
                <CardDescription>{skill.description}</CardDescription>
              </CardHeader>
              <CardFooter className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => { setEditingSkill(skill); setShowDialog(true); }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(skill.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
  
        {showDialog && (
          <SkillDialog
            skill={editingSkill}
            onClose={() => setShowDialog(false)}
            onSave={loadSkills}
          />
        )}
      </div>
    );
  };