// src/pages/Dashboard.jsx
import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import TableCard from '@/Components/TableCard';
import { Card, CardTitle, CardDescription } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { LogOut, Settings, FileText, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { tables, settings, startTable, stopTable, isAppLocked } = useApp();
  const { records } = useApp();
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen page-bg">
      {/* Header */}
<header className="glass-header sticky top-0 z-20 shadow-md border-b border-white/30">
        <div className="app-container py-4 ">
<div className="flex items-center justify-between py-2">
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">Snooker Club Manager</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, <span className="font-semibold text-foreground">{user?.username}</span>
                {' '}({user?.role})
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right mr-4">
                <p className="text-sm text-muted-foreground">Current Rate</p>
                <p className="text-lg font-bold text-primary">{settings.currentRate} PKR/min</p>
              </div>

              <Button
                variant="outline"
                onClick={() => navigate('/records')}
                className="shadow-sm"
              >
                <FileText className="w-4 h-4 mr-2" />
                Records
              </Button>

              {isAdmin && (
                <Button
                  variant="outline"
                  onClick={() => navigate('/admin')}
                  className="shadow-sm"
                >
                  <Settings className=" w-4 h-4 mr-2" />
                  Admin
                </Button>
              )}

              <Button
                variant="outline"
                onClick={handleLogout}
                className="shadow-sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Lock Warning */}
      {/* Quick Stats */}
      <div className="app-container mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        

         
        </div>
      </div>
      {isAppLocked && (
        <div className="bg-destructive text-destructive-foreground py-3 px-4">
          <div className="container mx-auto flex items-center justify-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <p className="font-semibold">
              Subscription expired. Please contact admin to renew license.
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tables.map((table) => (
            <TableCard
              key={table.id}
              table={table}
              onStart={() => startTable(table.id)}
              onStop={() => stopTable(table.id)}
              isLocked={isAppLocked}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
