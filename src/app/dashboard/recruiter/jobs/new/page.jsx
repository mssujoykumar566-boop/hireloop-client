"use client";

import { useState } from "react";

import {
  Form,
  Fieldset,
  TextField,
  TextArea,
  Label,
  Input,
  Select,
  ListBox,
  Button,
  FieldError,
  toast,
} from "@heroui/react";

import {
  Calendar,
  ArrowUpFromSquare,

  BriefcaseFill,
} from "@gravity-ui/icons";
import { createJob } from "@/lib/actions/jobs";
import { redirect } from "next/navigation";

export default function PostJobPage() {
  const [remote, setRemote] = useState(false);
  const [loading, setLoading] = useState(false);
  const [attachment, setAttachment] = useState(null);

  const company = {
    id: "company01",
    name: "Google Inc",
    approved: true,
    plan: "Growth",
    limit: 10,
    posted: 3,
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!company.approved) {
      alert("Company not approved");

      return;
    }

    if (company.posted >= company.limit) {
      alert("Plan limit reached");

      return;
    }

    setLoading(true);

    const form = new FormData(e.currentTarget);

    const job = {
      title: form.get("title"),

      category: form.get("category"),

      type: form.get("type"),

      salary: {
        min: form.get("min"),
        max: form.get("max"),
        currency: form.get("currency"),
      },

      location: {
        city: remote ? null : form.get("city"),
        country: remote ? null : form.get("country"),
      },

      remote,

      deadline: form.get("deadline"),

      description: {
        responsibilities: form.get("responsibilities"),

        requirements: form.get("requirements"),

        benefits: form.get("benefits"),
      },

      companyId: company.id,

      status: "active",
    };

    console.log(job);
    
    setLoading(false);
    
    // alert("Job Posted");
    
    
    const res = await createJob(job);
    if (res.insertedId) {
      toast.success('Job Posted Successfully');
      e.target.reset();
      redirect('/dashboard/recruiter/jobs');
    }
  };


  const fileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Max 5MB allowed");

      return;
    }

    setAttachment(file);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-semibold">Post a New Job</h1>

        <p className="text-zinc-400 mt-2">
          Create job opportunity for candidates
        </p>

        <Form onSubmit={submitHandler} className="space-y-8 mt-10">
          <Fieldset className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <Fieldset.Legend className="flex items-center gap-3 text-xl font-semibold mb-6">
              <BriefcaseFill />
              Company
            </Fieldset.Legend>

            <div className="flex justify-between bg-zinc-950 rounded-2xl p-5">
              <div>
                <p>{company.name}</p>

                <p className="text-green-400 text-sm">
                  Approved • {company.plan}
                </p>
              </div>

              <p>
                {company.posted}/{company.limit}
              </p>
            </div>
          </Fieldset>

          <Fieldset className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <Fieldset.Legend className="flex items-center gap-3 text-xl font-semibold mb-6">
              <BriefcaseFill />
              Job Information
            </Fieldset.Legend>

            <div className="grid md:grid-cols-2 gap-5">
              <TextField isRequired className="md:col-span-2">
                <Label>Job Title</Label>

                <Input name="title" placeholder="Senior Developer" />

                <FieldError />
              </TextField>

              <Select
                name="category"
                className="w-full"
                placeholder="Select category"
              >
                <Label>Job Category</Label>

                <Select.Trigger>
                  <Select.Value />

                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="technology" textValue="Technology">
                      Technology
                    </ListBox.Item>

                    <ListBox.Item id="design" textValue="Design">
                      Design
                    </ListBox.Item>

                    <ListBox.Item id="marketing" textValue="Marketing">
                      Marketing
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>

              <Select name="type" className="w-full" placeholder="Select type">
                <Label>Job Type</Label>

                <Select.Trigger>
                  <Select.Value />

                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="full" textValue="Full-time">
                      Full-time
                    </ListBox.Item>

                    <ListBox.Item id="part" textValue="Part-time">
                      Part-time
                    </ListBox.Item>

                    <ListBox.Item id="contract" textValue="Contract">
                      Contract
                    </ListBox.Item>

                    <ListBox.Item id="internship" textValue="Internship">
                      Internship
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>

              <TextField>
                <Label>Min Salary</Label>

                <Input name="min" type="number" />
              </TextField>

              <TextField>
                <Label>Max Salary</Label>

                <Input name="max" type="number" />
              </TextField>

              <Select name="currency" className="w-full" placeholder="Currency">
                <Label>Currency</Label>

                <Select.Trigger>
                  <Select.Value />

                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="USD">USD</ListBox.Item>

                    <ListBox.Item id="EUR">EUR</ListBox.Item>

                    <ListBox.Item id="BDT">BDT</ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>

              <TextField>
                <Label>City</Label>

                <Input name="city" disabled={remote} />
              </TextField>

              <TextField>
                <Label>Country</Label>

                <Input name="country" disabled={remote} />
              </TextField>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={remote}
                  onChange={() => setRemote(!remote)}
                />
                Remote Job
              </label>

              <TextField className="md:col-span-2">
                <Label>Application Deadline</Label>

                <Input name="deadline" type="date" />
              </TextField>
            </div>
          </Fieldset>

          <Fieldset className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <Fieldset.Legend className="flex items-center gap-3 text-xl font-semibold mb-6">
              <Calendar />
              Job Description
            </Fieldset.Legend>

            <TextField isRequired>
              <Label>Responsibilities</Label>

              <TextArea
                name="responsibilities"
                placeholder="Describe responsibilities"
              />
            </TextField>

            <TextField isRequired>
              <Label>Requirements</Label>

              <TextArea name="requirements" placeholder="Required skills" />
            </TextField>

            <TextField>
              <Label>Benefits</Label>

              <TextArea name="benefits" placeholder="Add benefits" />
            </TextField>
          </Fieldset>

          <Fieldset className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <Fieldset.Legend className="flex items-center gap-3 text-xl font-semibold mb-6">
              <ArrowUpFromSquare />
              Job Attachment
            </Fieldset.Legend>

            <div className="border border-dashed border-zinc-700 rounded-2xl p-10 text-center hover:border-zinc-500 transition">
              <input
                type="file"
                id="jobFile"
                onChange={fileChange}
                className="hidden"
                accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
              />

              <label
                htmlFor="jobFile"
                className="cursor-pointer flex flex-col items-center"
              >
                <ArrowUpFromSquare className="w-10 h-10 text-zinc-500 mb-4" />

                <p className="font-medium text-white">
                  Upload image / document
                </p>

                <p className="text-sm text-zinc-500 mt-2">
                  PNG, JPG, PDF, DOCX (Max 5MB)
                </p>

                {attachment && (
                  <p className="text-green-400 mt-4 text-sm">
                    Selected: {attachment.name}
                  </p>
                )}
              </label>
            </div>
          </Fieldset>

          <Button
            type="submit"
            isDisabled={loading}
            className="w-full bg-white text-black rounded-xl h-12"
          >
            {loading ? "Posting..." : "Post Job"}
          </Button>
        </Form>
      </div>
    </div>
  );
}
