import { useState, useEffect } from 'react';
import { api } from '@/api/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, BarChart3, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function AdminReports() {
    const [users, setUsers] = useState([]);
    const [allPerformance, setAllPerformance] = useState([]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      loadData();
    }, []);
  
    const loadData = async () => {
      try {
        const [usersData, perfData] = await Promise.all([
          api.getUsers(),
          api.getAllUsersPerformance(),
        ]);
        setUsers(usersData.user);
        setAllPerformance(perfData);
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    };
  
    if (loading) {
      return <div className="flex items-center justify-center h-96">Loading reports...</div>;
    }
  
    // Calculate stats
    const totalQuizzes = allPerformance.length;
    const avgScore = totalQuizzes > 0
      ? Math.round(allPerformance.reduce((sum, p) => sum + p.score, 0) / totalQuizzes)
      : 0;

      // const userAttempts = allPerformance.filter(p => p.userId === user.id);
      // const userAvg = userAttempts.length > 0
      //   ? Math.round(userAttempts.reduce((sum, p) => sum + p.score, 0) / userAttempts.length)
      //   : 0;

  
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.length}</div>
            </CardContent>
          </Card>
  
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Quizzes</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalQuizzes}</div>
            </CardContent>
          </Card>
  
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgScore}%</div>
            </CardContent>
          </Card>
  
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(allPerformance.map(p => p.userId)).size}
              </div>
            </CardContent>
          </Card>
        </div>
  
        <Card>
          <CardHeader>
            <CardTitle>User Performance Overview</CardTitle>
            <CardDescription>Performance breakdown by user</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => {
                const userAttempts = allPerformance.filter(p => p.userId === user.id);
                const userAvg = userAttempts.length > 0
                  ? Math.round(userAttempts.reduce((sum, p) => sum + p.score, 0) / userAttempts.length)
                  : 0;
  
                return (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Quizzes: {userAttempts.length}</p>
                        <p className="font-medium">Avg: {userAvg}%</p>
                      </div>
                      <Badge variant={userAvg >= 70 ? 'default' : userAvg >= 50 ? 'secondary' : 'destructive'}>
                        {userAvg >= 70 ? 'Excellent' : userAvg >= 50 ? 'Good' : 'Needs Improvement'}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
  
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
            {allPerformance.slice(0, 15).map((attempt, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">{attempt.name}</p>
                <p className="text-sm text-gray-500">{attempt.skillName}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">
                  {new Date(attempt.completedAt).toLocaleDateString()}
                </span>
                <Badge variant={attempt.score >= 70 ? 'default' : 'destructive'}>
                  {attempt.score}%
                </Badge>
              </div>
            </div>
          ))}

            </div>
          </CardContent>
        </Card>
      </div>
    );
  };