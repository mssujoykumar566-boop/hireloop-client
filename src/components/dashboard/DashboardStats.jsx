'use client';

import React from 'react';
import { Card } from '@heroui/react';

const DashboardStats = ({ 
  title = "Overview", 
  stats = [] 
}) => {
  return (
    <div className="w-full">
      {title && (
        <h2 className="text-2xl font-semibold text-white mb-8">
          {title}
        </h2>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.iconName;

          return (
            <Card 
              key={index}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 p-6 transition-all group hover:scale-[1.02]"
            >
              <div className="flex flex-col h-full">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-zinc-800/80 flex items-center justify-center mb-6 group-hover:bg-zinc-700 transition-all">
                  {IconComponent && (
                    <IconComponent className={`w-7 h-7 ${stat.iconColor || 'text-blue-400'}`} />
                  )}
                </div>

                {/* Value */}
                <h3 className="text-5xl font-bold text-white tracking-tighter mb-3">
                  {stat.value}
                </h3>

                {/* Title */}
                <p className="text-zinc-400 text-[15px] font-medium">
                  {stat.title}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardStats;