import { useState } from 'react';
import { api } from '@/api/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function SkillDialog({ skill, onClose, onSave }) {   
    const [formData, setFormData] = useState({
      name: skill?.name || '',
      description: skill?.description || '',
    });
    const [saving, setSaving] = useState(false);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setSaving(true);
      try {
        if (skill) {
          await api.updateSkill(skill.id, formData);
        } else {
          await api.createSkill(formData);
        }
        onSave();
        onClose();
      } catch (err) {
        console.error('Failed to save:', err);
      } finally {
        setSaving(false);
      }
    };
  
    return (
      <Dialog open onOpenChange={onClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{skill ? 'Edit Skill' : 'Add New Skill'}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Skill Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., JavaScript Fundamentals"
                required
              />
            </div>
  
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description of the skill"
                required
              />
            </div>
  
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Skill'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  };