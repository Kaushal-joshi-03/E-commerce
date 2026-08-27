import React from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '../../utils/cn';

export const Table = ({ children, className }) => {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <table className={cn('w-full text-left border-collapse text-sm', className)}>
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className }) => {
  return (
    <thead className={cn('bg-slate-50/80 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider', className)}>
      {children}
    </thead>
  );
};

export const TableBody = ({ children, className }) => {
  return <tbody className={cn('divide-y divide-slate-100 text-slate-700 font-medium', className)}>{children}</tbody>;
};

export const TableRow = ({ children, className, onClick }) => {
  return (
    <tr
      onClick={onClick}
      className={cn(
        'transition-colors hover:bg-slate-50/60',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </tr>
  );
};

export const TableHead = ({ children, className }) => {
  return (
    <th className={cn('py-3.5 px-4 sm:px-6 font-semibold select-none', className)}>
      {children}
    </th>
  );
};

export const TableCell = ({ children, className }) => {
  return (
    <td className={cn('py-4 px-4 sm:px-6 align-middle', className)}>
      {children}
    </td>
  );
};

export const TableEmpty = ({
  icon = <Inbox className="w-10 h-10 text-slate-300" />,
  title = 'No records found',
  description = 'Try adjusting your search query or filter criteria.',
  colSpan = 5,
}) => {
  return (
    <tr>
      <td colSpan={colSpan} className="py-12 px-6 text-center">
        <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
          <div className="p-3 bg-slate-50 rounded-2xl mb-3 border border-slate-100">{icon}</div>
          <h4 className="text-sm font-bold text-slate-900">{title}</h4>
          <p className="text-xs text-slate-500 mt-1">{description}</p>
        </div>
      </td>
    </tr>
  );
};

export default Table;
