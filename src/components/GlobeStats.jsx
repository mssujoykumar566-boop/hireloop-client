'use client';

import React from 'react';
import { Card } from '@heroui/react';
import { 
  BriefcaseFill, 
  Factory, 
  PersonMagnifier, 
  Star 
} from '@gravity-ui/icons';
import { motion } from "motion/react"

export default function GlobeStats() {
  const stats = [
    {
      icon: <BriefcaseFill className="w-8 h-8 text-blue-400" />,
      value: "50K",
      label: "Active Jobs"
    },
    {
      icon: <Factory className="w-8 h-8 text-emerald-400" />,
      value: "12K",
      label: "Companies"
    },
    {
      icon: <PersonMagnifier className="w-8 h-8 text-violet-400" />,
      value: "2M",
      label: "Job Seekers"
    },
    {
      icon: <Star className="w-8 h-8 text-amber-400" />,
      value: "97%",
      label: "Satisfaction Rate"
    },
  ];

  return (
    <div className="relative py-24 overflow-hidden bg-[#0a0a0a]">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
    style={{
      backgroundImage: "url('/images/globe.png')",
    }}
  />

  {/* Dark overlay (lightened) */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Content */}
  <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <p className="text-3xl md:text-4xl font-medium text-white leading-tight max-w-3xl mx-auto">
          Assisting over <span className="text-blue-400">15,000</span> job seekers<br />
          find their dream positions.
        </p>
          <motion.p animate={{ rotate: 360 }}>Remote job</motion.p>
        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="bg-zinc-900/80 border border-zinc-700/50 backdrop-blur-xl p-8 hover:border-blue-500/30 hover:bg-zinc-900/90 transition-all group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 p-4 bg-zinc-800/50 rounded-2xl group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                
                <h3 className="text-5xl font-bold text-white tracking-tighter mb-2">
                  {stat.value}
                </h3>
                
                <p className="text-zinc-400 text-lg">
                  {stat.label}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </div>
  );
}