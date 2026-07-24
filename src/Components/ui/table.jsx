import React from 'react';

export const Table = ({ children, className }) => (
  <div className="w-full overflow-auto">
    <table className={`w-full border-collapse ${className}`}>
      {children}
    </table>
  </div>
);

export const TableHeader = ({ children, className }) => (
  <thead className={`bg-muted border-b ${className}`}>
    {children}
  </thead>
);

export const TableBody = ({ children, className }) => (
  <tbody className={className}>
    {children}
  </tbody>
);

export const TableRow = ({ children, className }) => (
  <tr className={`border-b hover:bg-muted/50 transition-colors ${className}`}>
    {children}
  </tr>
);

export const TableHead = ({ children, className }) => (
  <th className={`px-4 py-3 text-left font-semibold text-sm text-foreground ${className}`}>
    {children}
  </th>
);

export const TableCell = ({ children, className }) => (
  <td className={`px-4 py-3 text-sm text-foreground ${className}`}>
    {children}
  </td>
);
