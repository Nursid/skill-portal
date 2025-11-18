import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Award, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold">Skill Assessment Portal</h1>
                <p className="text-sm text-gray-500">
                  {user?.role === 'admin' ? 'Admin Dashboard' : 'User Dashboard'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
              <Button variant="outline" onClick={logout} className="text-white">
                <LogOut className="h-4 w-4 mr-2 text-white" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto">
        {children}
      </main>

      <footer className="bg-white border-t">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
          © 2025 Skill Assessment Portal. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;  