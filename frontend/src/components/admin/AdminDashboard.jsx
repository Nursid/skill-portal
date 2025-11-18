import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import QuestionsManager from './QuestionsManager';
import SkillsManager from './SkillsManager';
import AdminReports from './AdminReports';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('questions');
    
    return (
      <div className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="questions">Questions</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
  
          <TabsContent value="questions" className="mt-6">
            <QuestionsManager />
          </TabsContent>
  
          <TabsContent value="skills" className="mt-6">
            <SkillsManager />
          </TabsContent>
  
          <TabsContent value="reports" className="mt-6">
            <AdminReports />
          </TabsContent>
        </Tabs>
      </div>
    );
  };