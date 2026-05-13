"use client";

import React, { useState } from "react";
import { ExperienceData } from "@/app/Data/ExperienceData";

const Admin = () => {

  const [experiences, setExperiences] = useState(ExperienceData);

  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
  });

  // handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // add new experience
  const handleAdd = (e) => {
    e.preventDefault();

    const newExp = {
      id: Date.now(),
      title: form.title,
      price: form.price,
      location: form.location,
    };

    setExperiences([...experiences, newExp]);

    setForm({
      title: "",
      price: "",
      location: "",
    });
  };

  return (
    <div className="p-10 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleAdd}
        className="bg-gray-100 p-4 rounded mb-6 space-y-3"
      >

        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full p-2 border rounded"
        />

        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full p-2 border rounded"
        />

        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Experience
        </button>

      </form>

      {/* TABLE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {experiences.map((exp) => (
          <div key={exp.id} className="border p-4 rounded">

            <h2 className="font-bold">{exp.title}</h2>
            <p>${exp.price}</p>
            <p>{exp.location}</p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Admin;