'use client'
import DashboardStats from '@/components/dashboard/DashboardStats';
import RecentApplications from '@/components/dashboard/RecentApplications';
import { useSession } from '@/lib/auth-client';
import { CircleCheck, FileText, Persons, Thunderbolt } from '@gravity-ui/icons';
import React from 'react';

const RecruiterDashboardPage = () => {

    const {data: session, isPending} = useSession();

    if (isPending) {
        return <div>Loading....</div>
    }

    const recruiterStats = [
  {
    iconName: FileText,
    title: "Total Job Posts",
    value: "48",
    iconColor: "text-blue-400"
  },
  {
    iconName: Persons,
    title: "Total Applicants",
    value: "1,284",
    iconColor: "text-violet-400"
  },
  {
    iconName: Thunderbolt,
    title: "Active Jobs",
    value: "18",
    iconColor: "text-emerald-400"
  },
  {
    iconName: CircleCheck,
    title: "Jobs Closed",
    value: "32",
    iconColor: "text-amber-400"
  },
];

    const user = session?.user;
    console.log('session data in RecruiterDashboardPage', session, )

    return (
        <div>
            <h1 className='text-3xl'> Welcome back, {user?.name}</h1>
            <DashboardStats stats={recruiterStats}/>
            <RecentApplications/>
        </div>
    );
};

export default RecruiterDashboardPage;