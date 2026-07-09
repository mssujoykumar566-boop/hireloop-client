'use client';

import React from 'react';
import { Button, Input, Card } from '@heroui/react';
import { BriefcaseFill, Magnifier, MapPin } from '@gravity-ui/icons';

export default function Banner() {
  return (
    <div className="min-h-[85vh] bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden">

      {/* Background subtle particles */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_0.8px,transparent_1px)] bg-[length:20px_20px]"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2.5 bg-zinc-900/80 border border-zinc-700 rounded-full px-6 py-2.5 mb-10 backdrop-blur-md">
          <BriefcaseFill className="text-amber-400" />
          <p className="text-sm font-medium text-white tracking-wide">
            50,000+ NEW JOBS THIS MONTH
          </p>
        </div>

        {/* Headline */}
        <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tighter mb-6">
          Find Your Dream Job Today
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-xl text-zinc-400 mb-12">
          HireLoop connects top talent with world-class companies. Browse thousands of
          curated opportunities and land your next role — faster.
        </p>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-2 flex flex-col md:flex-row gap-2">

            <div className="flex-1 flex items-center gap-3 px-5 py-4">
              <Magnifier className="w-7 h-7 text-zinc-500" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="bg-transparent outline-none flex-1 text-white placeholder:text-zinc-500 text-[17px]"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-5 py-4 ">
                <span className="h-7 w-px bg-white/20 "></span>
              <MapPin className="w-7 h-7 text-zinc-500" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="bg-transparent outline-none flex-1 text-white placeholder:text-zinc-500 text-[17px]"
              />
            </div>

            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 font-semibold rounded-xl text-base h-[58px]"
            >
              <Magnifier className="w-7 h-7"/>
            </Button>
          </div>
        </div>

        {/* Trending Positions */}
        <div>

          <div className="flex justify-center items-center gap-3">
          <p className="text-zinc-500 text-sm mb- tracking-widest">
            TRENDING POSITIONS
          </p>

            {['Product Designer', 'AI Engineering', 'Dev-ops Engineer'].map((role, idx) => (
              <div
                key={idx}
                className="bg-zinc-900/70 border border-zinc-700 hover:border-zinc-600 hover:bg-zinc-900 transition-all px-6 py-2.5 cursor-pointer rounded-full group"
                onClick={() => console.log(role)}
              >
                <p className="text-white group-hover:text-blue-400 transition-colors">
                  {role}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>

    </div>
  );
}