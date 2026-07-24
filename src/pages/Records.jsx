// src/pages/Records.jsx
import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/Components/ui/table';
import { ArrowLeft, Calendar, Clock, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

const Records = () => {
  const { records } = useApp();
  const navigate = useNavigate();
  const totalRevenue = records.reduce((sum, r) => sum + r.totalCost, 0);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Session Records</h1>
              <p className="text-sm text-muted-foreground">View all past gaming sessions</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-2xl font-bold text-primary">{totalRevenue.toLocaleString()} PKR</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>All Sessions ({records.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {records.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No sessions recorded yet</p>
                <p className="text-sm">Start a table session to see records here</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Table</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead>End Time</TableHead>
                      <TableHead className="text-right">Duration</TableHead>
                      <TableHead className="text-right">Rate</TableHead>
                      <TableHead className="text-right">Total Cost</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {records.map(record => (
                      <TableRow key={record.id}>
                        <TableCell>Table {record.tableNumber}</TableCell>
                        <TableCell>{format(new Date(record.startTime), 'MMM dd, yyyy HH:mm:ss')}</TableCell>
                        <TableCell>{format(new Date(record.endTime), 'MMM dd, yyyy HH:mm:ss')}</TableCell>
                        <TableCell className="text-right">{record.duration.toFixed(2)} min</TableCell>
                        <TableCell className="text-right">{record.rate}</TableCell>
                        <TableCell className="text-right font-bold text-primary">
                          <DollarSign className="w-4 h-4 inline" /> {record.totalCost.toLocaleString()} PKR
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Records;
