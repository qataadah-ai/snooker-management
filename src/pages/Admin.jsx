// src/pages/Admin.jsx
import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { ArrowLeft, DollarSign, Key, AlertCircle, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const Admin = () => {
  const { settings, updateRate, updateLicense, isAppLocked } = useApp();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const [newRate, setNewRate] = useState(settings.currentRate);
  const [licenseKey, setLicenseKey] = useState('');

  if (!isAdmin) {
    navigate('/dashboard');
    return null;
  }

  const handleRateUpdate = () => { if (newRate > 0) updateRate(Number(newRate)); };
  const handleLicenseUpdate = () => { if (licenseKey.trim()) { updateLicense(licenseKey); setLicenseKey(''); } };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')}><ArrowLeft className="w-5 h-5" /></Button>
          <div > 
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">Manage rates and license</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
        {/* Rate */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><DollarSign className="w-5 h-5" /> Rate Management</CardTitle>
            <CardDescription>Update PKR per minute rate for new sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Input type="number" min="1" value={newRate} onChange={e => setNewRate(e.target.value)} />
              <Button onClick={handleRateUpdate}>Update Rate</Button>
            </div>
            <p className="text-xs text-muted-foreground">Changing rate affects only new sessions.</p>
          </CardContent>
        </Card>

        {/* License */}
        <Card className={isAppLocked ? 'border-destructive' : 'border-success'}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Key className="w-5 h-5" /> License Management</CardTitle>
            <CardDescription>Manage app subscription and license key</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={`flex items-center gap-3 p-4 rounded-lg ${isAppLocked ? 'bg-destructive/10' : 'bg-success/10'}`}>
              {isAppLocked ? <AlertCircle className="w-6 h-6 text-destructive" /> : <CheckCircle className="w-6 h-6 text-success" />}
              <div>
                <p className="font-semibold">{isAppLocked ? 'License Expired' : 'License Active'}</p>
                {settings.licenseExpiry && <p className="text-sm text-muted-foreground">Valid until: {format(new Date(settings.licenseExpiry),'MMM dd, yyyy')}</p>}
              </div>
            </div>
            <div className="flex gap-2">
              <Input type="text" value={licenseKey} onChange={e => setLicenseKey(e.target.value)} placeholder="Enter license key" />
              <Button onClick={handleLicenseUpdate} variant={isAppLocked ? 'default' : 'outline'}>Activate</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Admin;
