// src/components/TableCard.jsx
import React, { useState, useEffect } from 'react';
import { Card } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Play, Square, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const TableCard = ({ table, onStart, onStop, isLocked }) => {
  const [elapsedTime, setElapsedTime] = useState('00:00:00');

  useEffect(() => {
    if (table.status === 'active' && table.startTime) {
      const interval = setInterval(() => {
        const diff = Date.now() - table.startTime;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setElapsedTime(
          `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`
        );
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setElapsedTime('00:00:00');
    }
  }, [table.status, table.startTime]);

  const isFree = table.status === 'free';
  const isActive = table.status === 'active';

  return (
    <Card className={cn('p-6 transition-all border-2 transform-gpu duration-200 card-hover:lift shadow-sm bg-green-300', 
        isActive && 'border-active bg-active/5', 
        isFree && 'border-success/30 bg-success/5', 
        isLocked && 'opacity-50'
      )}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">{`Table ${table.id}`}</h3>
          <div className={cn('px-3 py-1 rounded-full text-sm font-semibold shadow-sm',
              isActive && 'bg-active text-active-foreground',
              isFree && 'bg-success text-success-foreground'
          )}>
            {isActive ? 'Active' : 'Free'}
          </div>
        </div>

        <div className="flex items-center justify-center py-6 rounded-lg bg-gradient-to-r from-muted/40 to-background">
          <Clock className="w-6 h-6 mr-3 text-muted-foreground" />
          <span className="text-4xl font-mono font-bold">{elapsedTime}</span>
        </div>

        {isActive && table.rateAtStart && (
          <div className="text-center text-sm text-muted-foreground">
            Rate: <span className="font-semibold text-foreground">{table.rateAtStart} PKR/min</span>
          </div>
        )}

        <div>
          {isFree ? (
            <Button onClick={onStart} disabled={isLocked} className="w-full bg-success hover:bg-success/90 text-success-foreground bg-green-200" size="lg">
              <Play className="w-5 h-5 mr-2" /> Start Session
            </Button>
          ) : (
            <Button onClick={onStop} className="w-full bg-active hover:bg-active/90 text-active-foreground bg-red-300 " size="lg">
              <Square className="w-5 h-5 mr-2" /> Stop & Calculate
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default TableCard;
