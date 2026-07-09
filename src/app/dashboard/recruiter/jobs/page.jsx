import JobTable from '@/components/JobsTable';
import { getCompanyJobs } from '@/lib/api/jobs';
import React from 'react';

const RecruiterJobs = async () => {
    const companyId = 'company01'; // todo
    const jobs = await getCompanyJobs(companyId);
    console.log(jobs)
    return (
        <div>
            <h2>Recruiter/company all jobs</h2>

            <JobTable jobs={jobs}/>
            
        </div>
    );
};

export default RecruiterJobs;