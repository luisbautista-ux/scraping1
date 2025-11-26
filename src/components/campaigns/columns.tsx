'use client';

import type { ColumnDef } from '@tanstack/react-table';
import type { Campaign } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '../ui/progress';

export const columns: ColumnDef<Campaign>[] = [
  {
    accessorKey: 'name',
    header: 'Campaign Name',
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue('name')}</div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge
          variant="outline"
          className={cn(
            status === 'Active' && 'text-green-600 border-green-600/50 bg-green-500/10',
            status === 'Completed' && 'text-blue-600 border-blue-600/50 bg-blue-500/10',
            status === 'Draft' && 'text-gray-600 border-gray-600/50 bg-gray-500/10'
          )}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    header: 'Performance',
    cell: ({ row }) => {
      const clickRate = row.original.clickRate;
      const reportRate = row.original.reportRate;

      return (
        <div className="flex flex-col gap-2 w-48">
            <div className='flex items-center gap-2'>
                <span className='w-20 text-xs text-muted-foreground'>Click Rate</span>
                <Progress value={clickRate} className="h-2" />
                <span className='w-10 text-xs font-medium text-right'>{clickRate}%</span>
            </div>
            <div className='flex items-center gap-2'>
                <span className='w-20 text-xs text-muted-foreground'>Report Rate</span>
                <Progress value={reportRate} className="h-2" />
                <span className='w-10 text-xs font-medium text-right'>{reportRate}%</span>
            </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'startDate',
    header: 'Start Date',
  },
  {
    accessorKey: 'endDate',
    header: 'End Date',
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const campaign = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>View Results</DropdownMenuItem>
            <DropdownMenuItem>Edit Campaign</DropdownMenuItem>
            <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
