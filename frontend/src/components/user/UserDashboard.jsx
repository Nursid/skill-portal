import { useState, useEffect } from 'react';
import { api } from '@/api/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BookOpen, TrendingUp, Award, FileText } from 'lucide-react';
import QuizModal from './QuizModal';

export default function UserDashboard() {
  const [skills, setSkills] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [skillGaps, setSkillGaps] = useState([]);
  const [activeTab, setActiveTab] = useState('take-quiz');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModel, setIsModel] = useState(false)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [skillsData, perfData, gapsData] = await Promise.all([
        api.getSkills(),
        api.getUserPerformance(),
        api.getSkillGaps(),
      ]);
      setSkills(skillsData.skills);
      setPerformance(perfData);
      setSkillGaps(gapsData);
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleQuize = (data) =>{
    setSelectedSkill(data)
    setIsModel(true)
  }

  if (loading) {
    return <div className="flex items-center justify-center h-96">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-2 bg-gray-800 rounded-lg p-1">
        <TabsTrigger
          value="take-quiz"
          className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300"
        >
          Take Quiz
        </TabsTrigger>

        <TabsTrigger
          value="performance"
          className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300"
        >
          My Performance
        </TabsTrigger>
      </TabsList>

        
        <TabsContent value="take-quiz" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    {skill.name}
                  </CardTitle>
                  <CardDescription>{skill.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => handleQuize(skill)}
                  >
                    Start Quiz
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Quizzes</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performance.length}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {performance.reduce((sum, p) => sum + p.totalScore, 0)}%
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Skills Tested</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                {new Set(
                  performance.map(
                    a => a.QuizAnswers?.[0]?.Question?.skill?.name
                  )
                ).size}

                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Quiz Attempts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
              {performance.slice(0, 10).map((attempt, idx) => {
                const skillName =
                  attempt.QuizAnswers?.[0]?.Question?.skill?.name || "Unknown";

                return (
                  <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{skillName}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(attempt.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant={attempt.totalScore >= 70 ? 'default' : 'destructive'}>
                      {attempt.totalScore}%
                    </Badge>
                  </div>
                );
            })}

              </div>
            </CardContent>
          </Card>

          {skillGaps.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Skill Gaps Analysis</CardTitle>
                <CardDescription>Areas that need improvement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {skillGaps.map((gap, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{gap.skillName}</span>
                        <span className="font-medium">{gap.avgScore}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            gap.avgScore >= 70 ? 'bg-green-500' :
                            gap.avgScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${gap.avgScore}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {isModel && (
        <QuizModal
          skill={selectedSkill}
          onClose={() => setIsModel(false)}
          onComplete={loadData}
        />
      )}
    </div>
  );
};