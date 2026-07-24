import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';

const AppContext = createContext();

// Initialize default tables (6 tables)
const initializeTables = () =>
  Array.from({ length: 7 }, (_, i) => ({
    id: i + 1,
    status: 'free',
    startTime: null,
    rateAtStart: null
  }));

const DEFAULT_SETTINGS = {
  currentRate: 50, // PKR/min
  licenseKey: 'DEMO-LICENSE-2025',
  licenseExpiry: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
  isLocked: false
};

export const AppProvider = ({ children }) => {
  const [tables, setTables] = useState([]);
  const [records, setRecords] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    const savedTablesRaw = localStorage.getItem('snooker_tables');
    const savedRecords = localStorage.getItem('snooker_records');
    const savedSettings = localStorage.getItem('snooker_settings');

    // Try to parse saved tables and fall back to defaults when missing/invalid/empty
    try {
      const parsed = savedTablesRaw ? JSON.parse(savedTablesRaw) : null;
      if (Array.isArray(parsed) && parsed.length > 0) {
        setTables(parsed);
      } else {
        const initialTables = initializeTables();
        setTables(initialTables);
        localStorage.setItem('snooker_tables', JSON.stringify(initialTables));
      }
    } catch (e) {
      const initialTables = initializeTables();
      setTables(initialTables);
      localStorage.setItem('snooker_tables', JSON.stringify(initialTables));
    }

    if (savedRecords) setRecords(JSON.parse(savedRecords));

    if (savedSettings) {
      const loadedSettings = JSON.parse(savedSettings);
      if (loadedSettings.licenseExpiry && Date.now() > loadedSettings.licenseExpiry) {
        loadedSettings.isLocked = true;
      }
      setSettings(loadedSettings);
    } else {
      localStorage.setItem('snooker_settings', JSON.stringify(DEFAULT_SETTINGS));
    }
  }, []);

  useEffect(() => localStorage.setItem('snooker_tables', JSON.stringify(tables)), [tables]);
  useEffect(() => localStorage.setItem('snooker_records', JSON.stringify(records)), [records]);
  useEffect(() => localStorage.setItem('snooker_settings', JSON.stringify(settings)), [settings]);

  const isAppLocked = settings.isLocked || (settings.licenseExpiry ? Date.now() > settings.licenseExpiry : false);

  const startTable = (tableId) => {
    if (isAppLocked) {
      toast({ title: 'App Locked', description: 'Subscription expired. Contact admin.' });
      return;
    }
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId ? { ...t, status: 'active', startTime: Date.now(), rateAtStart: settings.currentRate } : t
      )
    );
    toast({ title: 'Table Started', description: `Table ${tableId} timer started at ${settings.currentRate} PKR/min` });
  };

  const stopTable = (tableId) => {
    const table = tables.find((t) => t.id === tableId);
    if (!table || !table.startTime || !table.rateAtStart) return;

    const endTime = Date.now();
    const durationMinutes = (endTime - table.startTime) / (1000 * 60);
    const totalCost = Math.round(durationMinutes * table.rateAtStart);

    const newRecord = {
      id: `${tableId}-${table.startTime}`,
      tableNumber: tableId,
      startTime: table.startTime,
      endTime,
      duration: durationMinutes,
      rate: table.rateAtStart,
      totalCost
    };

    setRecords((prev) => [newRecord, ...prev]);
    setTables((prev) =>
      prev.map((t) => (t.id === tableId ? { ...t, status: 'free', startTime: null, rateAtStart: null } : t))
    );

    toast({
      title: 'Session Complete',
      description: `Table ${tableId}: ${durationMinutes.toFixed(2)} min × ${table.rateAtStart} PKR = ${totalCost} PKR`
    });
  };

  const updateRate = (newRate) => {
    setSettings((prev) => ({ ...prev, currentRate: newRate }));
    toast({ title: 'Rate Updated', description: `New rate: ${newRate} PKR per minute` });
  };

  const updateLicense = (key) => {
    if (key && key.length > 5) {
      const newExpiry = Date.now() + 30 * 24 * 60 * 60 * 1000; // 30 days
      setSettings((prev) => ({ ...prev, licenseKey: key, licenseExpiry: newExpiry, isLocked: false }));
      toast({ title: 'License Activated', description: 'App unlocked for 30 days' });
    } else {
      toast({ title: 'Invalid License', description: 'Please enter a valid license key' });
    }
  };

  return (
    <AppContext.Provider
      value={{ tables, records, settings, startTable, stopTable, updateRate, updateLicense, isAppLocked }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
