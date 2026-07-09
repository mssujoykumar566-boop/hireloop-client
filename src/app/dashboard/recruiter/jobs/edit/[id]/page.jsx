"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  Form,
  Fieldset,
  TextField,
  TextArea,
  Select,
  ListBox,
  Label,
  Input,
  FieldError,
  Button,
} from "@heroui/react";

import {
  BriefcaseFill,
  Calendar,
  ArrowUpFromSquare,
} from "@gravity-ui/icons";

export default function EditJob() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [remote, setRemote] = useState(false);
  const [attachment, setAttachment] = useState(null);

  const [company] = useState({
    name: "Google Inc",
    plan: "Growth",
    posted: 3,
    limit: 10,
  });

  const [job, setJob] = useState({
    title: "",
    category: "",
    type: "",
    min: "",
    max: "",
    currency: "",
    city: "",
    country: "",
    deadline: "",
    responsibilities: "",
    requirements: "",
    benefits: "",
  });

  useEffect(() => {
    const getJob = async () => {
      try {
        const res = await fetch(`/api/jobs/${id}`);
        const data = await res.json();

        setJob({
          title: data.title || "",
          category: data.category || "",
          type: data.type || "",
          min: data.salary?.min || "",
          max: data.salary?.max || "",
          currency: data.salary?.currency || "",
          city: data.location?.city || "",
          country: data.location?.country || "",
          deadline: data.deadline?.slice(0, 10) || "",
          responsibilities: data.responsibilities || "",
          requirements: data.requirements || "",
          benefits: data.benefits || "",
        });

        setRemote(data.remote || false);
      } catch (error) {
        console.log(error);
      }
    };

    getJob();
  }, [id]);

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const fileChange = (e) => {
    setAttachment(e.target.files[0]);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const payload = {
        title: job.title,
        category: job.category,
        type: job.type,
        salary: {
          min: Number(job.min),
          max: Number(job.max),
          currency: job.currency,
        },
        location: {
          city: job.city,
          country: job.country,
        },
        deadline: job.deadline,
        responsibilities: job.responsibilities,
        requirements: job.requirements,
        benefits: job.benefits,
        remote,
      };

      const res = await fetch(`/api/jobs/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Update failed");
        return;
      }

      alert("Job Updated Successfully");

      router.push("/dashboard/recruiter/jobs");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <div className="max-w-6xl mx-auto">

        <div className="mb-10">

          <h1 className="text-4xl font-semibold">
            Edit Job
          </h1>

          <p className="text-gray-400 mt-2">
            Update your posted job
          </p>

        </div>

        <Form
          onSubmit={submitHandler}
          className="space-y-8 mt-10"
        >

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

      <Input
        name="title"
        value={job.title}
        onChange={handleChange}
        placeholder="Senior Frontend Developer"
      />

      <FieldError />

    </TextField>

   <Select
  className="w-full"
  selectedKeys={job.category ? [job.category] : []}
  onSelectionChange={(keys) =>
    setJob({
      ...job,
      category: Array.from(keys)[0],
    })
  }
>
  <Label>Job Category</Label>

  <Select.Trigger>
    <Select.Value />
    <Select.Indicator />
  </Select.Trigger>

  <Select.Popover>
    <ListBox>
      <ListBox.Item id="technology">Technology</ListBox.Item>
      <ListBox.Item id="design">Design</ListBox.Item>
      <ListBox.Item id="marketing">Marketing</ListBox.Item>
    </ListBox>
  </Select.Popover>
</Select>

    <Select
  className="w-full"
  selectedKeys={job.type ? [job.type] : []}
  onSelectionChange={(keys) =>
    setJob({
      ...job,
      type: Array.from(keys)[0],
    })
  }
>
  <Label>Job Type</Label>

  <Select.Trigger>
    <Select.Value />
    <Select.Indicator />
  </Select.Trigger>

  <Select.Popover>
    <ListBox>
      <ListBox.Item id="full">Full-time</ListBox.Item>
      <ListBox.Item id="part">Part-time</ListBox.Item>
      <ListBox.Item id="contract">Contract</ListBox.Item>
      <ListBox.Item id="internship">Internship</ListBox.Item>
    </ListBox>
  </Select.Popover>
</Select>

    <TextField>

      <Label>Min Salary</Label>

      <Input
        name="min"
        type="number"
        value={job.min}
        onChange={handleChange}
      />

    </TextField>

    <TextField>

      <Label>Max Salary</Label>

      <Input
        name="max"
        type="number"
        value={job.max}
        onChange={handleChange}
      />

    </TextField>

   <Select
  className="w-full"
  selectedKeys={job.currency ? [job.currency] : []}
  onSelectionChange={(keys) =>
    setJob({
      ...job,
      currency: Array.from(keys)[0],
    })
  }
>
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

      <Input
        name="city"
        value={job.city}
        onChange={handleChange}
        disabled={remote}
        placeholder="Dhaka"
      />

    </TextField>

    <TextField>

      <Label>Country</Label>

      <Input
        name="country"
        value={job.country}
        onChange={handleChange}
        disabled={remote}
        placeholder="Bangladesh"
      />

    </TextField>

    <label className="flex items-center gap-3 mt-2">

      <input
        type="checkbox"
        checked={remote}
        onChange={() => setRemote(!remote)}
      />

      <span>Remote Job</span>

    </label>

    <TextField className="md:col-span-2">

      <Label>Application Deadline</Label>

      <Input
        name="deadline"
        type="date"
        value={job.deadline}
        onChange={handleChange}
      />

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
      value={job.responsibilities}
      onChange={handleChange}
      placeholder="Describe responsibilities"
    />

  </TextField>

  <TextField isRequired className="mt-5">

    <Label>Requirements</Label>

    <TextArea
      name="requirements"
      value={job.requirements}
      onChange={handleChange}
      placeholder="Required skills and experience"
    />

  </TextField>

  <TextField className="mt-5">

    <Label>Benefits</Label>

    <TextArea
      name="benefits"
      value={job.benefits}
      onChange={handleChange}
      placeholder="Company benefits"
    />

  </TextField>

</Fieldset>

<Fieldset className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

  <Fieldset.Legend className="flex items-center gap-3 text-xl font-semibold mb-6">

    <ArrowUpFromSquare />

    Job Attachment

  </Fieldset.Legend>

  <div className="border border-dashed border-zinc-700 rounded-2xl p-10 text-center hover:border-zinc-500 transition">

    <input
      id="jobFile"
      type="file"
      hidden
      accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
      onChange={fileChange}
    />

    <label
      htmlFor="jobFile"
      className="cursor-pointer flex flex-col items-center"
    >

      <ArrowUpFromSquare className="w-10 h-10 text-zinc-500 mb-4" />

      <p className="font-medium">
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

<div className="flex gap-4">

  <Button
    type="button"
    className="flex-1 bg-zinc-800 text-white"
    onPress={() => router.back()}
  >
    Cancel
  </Button>

  <Button
    type="submit"
    isDisabled={loading}
    className="flex-1 bg-white text-black"
  >
    {loading ? "Updating..." : "Update Job"}
  </Button>

</div>

</Form>

</div>

</div>

);
}