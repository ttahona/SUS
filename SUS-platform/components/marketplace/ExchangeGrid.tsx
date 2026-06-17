"use client";

import { ExchangeCard } from "./ExchangeCard";

interface ExchangeGridProps {
  exchanges: any[];
  isLoading: boolean;
}

export function ExchangeGrid({ exchanges, isLoading }: ExchangeGridProps) {
  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-6 justify-center w-full">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse w-[300px] h-[320px] rounded-[15px] bg-white shadow-sm" />
        ))}
      </div>
    );
  }

  if (exchanges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="text-4xl mb-4">🔍</div>
        <h3 className="text-[16px] font-bold text-[#222] mb-1">No Matches Found</h3>
        <p className="text-[13px] text-[#888] max-w-[280px]">
          Try adjusting your search terms or picking another category.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center w-full">
      {exchanges.map((user, i) => (
        <ExchangeCard key={user.id} user={user} index={i} />
      ))}
    </div>
  );
}
