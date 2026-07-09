"use client";

import { motion } from "framer-motion";
import { Card } from "@heroui/react";
import {
  Cube,
  Factory,
  Cubes3,
  Thunderbolt,
} from "@gravity-ui/icons";

export default function RecentApplications() {
  const applications = [
    {
      name: "Julianne Moore",
      role: "Senior Product Designer",
      date: "Oct 24, 2023",
      experience: "6 years",
      status: "Interviewing",
    },
    {
      name: "Robert Downey",
      role: "Backend Engineer",
      date: "Oct 23, 2023",
      experience: "4 years",
      status: "New",
    },
    {
      name: "Emma Stone",
      role: "Marketing Lead",
      date: "Oct 22, 2023",
      experience: "8 years",
      status: "Reviewing",
    },
    {
      name: "Chris Pratt",
      role: "Product Manager",
      date: "Oct 21, 2023",
      experience: "5 years",
      status: "Rejected",
    },
  ];

  const companies = [
    {
      name: "Google Inc.",
      type: "Technology",
      location: "Mountain View",
      jobs: 24,
      icon: <Cube />,
    },
    {
      name: "Meta Platforms",
      type: "Social Media",
      location: "Menlo Park",
      jobs: 18,
      icon: <Factory />,
    },
    {
      name: "Stripe",
      type: "Fintech",
      location: "San Francisco",
      jobs: 12,
      icon: <Cubes3 />,
    },
    {
      name: "Tesla",
      type: "Automotive",
      location: "Austin",
      jobs: 31,
      icon: <Thunderbolt />,
    },
  ];

  // ---------------- STATUS STYLE ----------------
  const statusStyle = {
    Interviewing: "bg-green-500/20 text-green-400",
    New: "bg-white/10 text-white",
    Reviewing: "bg-yellow-500/20 text-yellow-400",
    Rejected: "bg-red-500/20 text-red-400",
  };

  return (
    <section className="bg-[#111] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ================= APPLICATIONS ================= */}
          <div className="lg:col-span-2">

            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl sm:text-3xl font-semibold">
                Recent Applications
              </h2>
              <button className="text-gray-400 hover:text-white text-sm">
                View all
              </button>
            </div>

            <Card className="bg-[#191919] border border-white/10 rounded-2xl overflow-hidden">

              {/* HEADER (desktop only grid) */}
              <div className="hidden sm:grid grid-cols-5 px-4 sm:px-6 py-4 text-gray-400 text-sm">
                <div>Name</div>
                <div>Role</div>
                <div>Date</div>
                <div>Experience</div>
                <div>Status</div>
              </div>

              {/* ITEMS */}
              <div className="divide-y divide-white/10">

                {applications.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="
                      grid grid-cols-1 sm:grid-cols-5 
                      gap-2 sm:gap-0 
                      px-4 sm:px-6 py-5
                      items-start sm:items-center
                    "
                  >

                    {/* NAME */}
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10" />
                      <span className="font-medium text-sm sm:text-base">
                        {item.name}
                      </span>
                    </div>

                    {/* ROLE */}
                    <div className="text-gray-300 text-sm">
                      {item.role}
                    </div>

                    {/* DATE */}
                    <div className="text-gray-400 text-sm">
                      {item.date}
                    </div>

                    {/* EXPERIENCE */}
                    <div className="text-gray-400 text-sm">
                      {item.experience}
                    </div>

                    {/* STATUS */}
                    <div className="mt-2 sm:mt-0">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm ${
                          statusStyle[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                  </motion.div>
                ))}
              </div>
            </Card>
          </div>

          {/* ================= COMPANIES ================= */}
          <div>

            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl sm:text-3xl font-semibold">
                Top Companies
              </h2>
              <button className="text-gray-400 hover:text-white text-sm">
                View all
              </button>
            </div>

            <Card className="bg-[#191919] border border-white/10 rounded-2xl p-4 sm:p-6">

              <div className="space-y-6 sm:space-y-8">

                {companies.map((company, index) => (
                  <motion.div
                    key={company.name}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between"
                  >

                    <div className="flex items-center gap-3 sm:gap-4">

                      <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white/10 flex items-center justify-center text-purple-300">
                        {company.icon}
                      </div>

                      <div>
                        <h3 className="font-semibold text-sm sm:text-lg">
                          {company.name}
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm">
                          {company.type} • {company.location}
                        </p>
                      </div>

                    </div>

                    <div className="text-right">
                      <h3 className="font-semibold text-sm sm:text-lg">
                        {company.jobs}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-gray-400">
                        ACTIVE JOBS
                      </p>
                    </div>

                  </motion.div>
                ))}

              </div>

              <button className="mt-6 sm:mt-8 w-full border border-white/20 rounded-xl py-2 sm:py-3 text-gray-300 hover:bg-white/5 text-sm">
                View All Companies
              </button>

            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}