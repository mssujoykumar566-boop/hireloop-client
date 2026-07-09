"use client";

import { Card, Button, Tooltip } from "@heroui/react";

import { useRouter } from "next/navigation";
import {
  Eye,
  Pencil,
  TrashBin,
} from "@gravity-ui/icons";


export default function JobTable({ jobs = [] }) {

  const router = useRouter();

 const handleView = (job) => {
  alert(`
Title: ${job.title}
Type: ${job.type}
Status: ${job.status}
`);
};

 const handleEdit = (job) => {
    router.push(`/dashboard/recruiter/jobs/edit/${job._id}`);
  };
  
const handleDelete = (job) => {

  const confirmDelete = confirm(
    "Delete this job?"
  );

  if(!confirmDelete) return;


  console.log("Deleting:", job._id);

  // এখানে API call দিবে
};


  return (
    <Card className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden">

      <div className="hidden lg:grid grid-cols-10 gap-3 px-6 py-4 text-xs text-gray-400 border-b border-white/10">

        <div>Title</div>
        <div>Category</div>
        <div>Type</div>
        <div>Salary</div>
        <div>Location</div>
        <div>Remote</div>
        <div>Deadline</div>
        <div>Status</div>
        <div>Company</div>
        <div>Actions</div>

      </div>


      <div className="divide-y divide-white/10">

        {jobs.map((job) => (

          <div
            key={job._id}
            className="grid grid-cols-1 lg:grid-cols-10 gap-3 px-5 py-5 text-sm"
          >

            <div className="text-white">
              {job.title}
            </div>


            <div className="capitalize">
              {job.category}
            </div>


            <div className="capitalize">
              {job.type}
            </div>


            <div>
              {job.salary?.min} - {job.salary?.max}
            </div>


            <div>
              {job.location?.city || "Remote"}
            </div>


            <div>
              <span className="px-2 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
                {job.remote ? "Yes" : "No"}
              </span>
            </div>


            <div>
              {job.deadline}
            </div>


            <div>
              <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400">
                {job.status}
              </span>
            </div>


            <div>
              {job.companyId}
            </div>


            <div className="flex gap-2">

              <Tooltip content="View">
                <Button
                  isIconOnly
                  size="sm"
                  onClick={() => handleView(job)}
                >
                  <Eye />
                </Button>
              </Tooltip>


              <Tooltip content="Edit">
                <Button
                  isIconOnly
                  size="sm"
                  onClick={() => handleEdit(job)}
                >
                  <Pencil />
                </Button>
              </Tooltip>


              <Tooltip content="Delete">
                <Button
                  isIconOnly
                  size="sm"
                  color="danger"
                  onClick={() => handleDelete(job)}
                >
                  <TrashBin />
                </Button>
              </Tooltip>

            </div>

          </div>

        ))}

      </div>

    </Card>
  );
}