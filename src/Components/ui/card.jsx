import React from 'react';

export const Card = ({ children, className }) => (
  <div className={`bg-success/10 border border-success/30 rounded-xl shadow-md p-6 ${className || ''}`}>
    {children}
  </div>
);

export const CardHeader = ({ children }) => (
  <div className="mb-6 space-y-1">
    {children}
  </div>
);

export const CardTitle = ({ children, className }) => (
  <h2 className={`text-2xl font-bold text-foreground ${className}`}>
    {children}
  </h2>
);

export const CardDescription = ({ children }) => (
  <p className="text-sm text-muted-foreground">
    {children}
  </p>
);

export const CardContent = ({ children, className }) => (
  <div className={`text-foreground ${className}`}>
    {children}
  </div>
);
