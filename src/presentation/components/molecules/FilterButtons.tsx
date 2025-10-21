'use client';

import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/presentation/components/atoms/tabs';

type FilterType = 'all' | 'active' | 'completed';

interface FilterButtonsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export const FilterButtons: React.FC<FilterButtonsProps> = ({
  currentFilter,
  onFilterChange,
}) => {
  return (
    <Tabs value={currentFilter} onValueChange={(value) => onFilterChange(value as FilterType)}>
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="all">すべて</TabsTrigger>
        <TabsTrigger value="active">未完了</TabsTrigger>
        <TabsTrigger value="completed">完了済み</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
