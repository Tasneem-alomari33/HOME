import React from 'react';
import { ExperienceData } from '@/app/Data/ExperienceData';
//👉 Dynamic Route
//من وين جاب params أصلاً
//يعني اسم المجلد [id] هو السر 🔥
const Experience = async ({ params }) => {

  const { id } = await params;

  const experience = ExperienceData.find((item) =>
     item.id == id  //id الاخيرة اسم الملف
  );

  if (!experience) {
    return <div>Not Found</div>;
  }

  return (
    <div className="p-10 max-w-4xl mx-auto">

      <img
        src={experience.image}
        className="w-full h-80 object-cover rounded-xl"
        alt={experience.title}
      />

      <h1 className="text-3xl font-bold mt-4">
        {experience.title}
      </h1>

      <p className="text-gray-500 mt-2">
        📍 {experience.location}
      </p>

      <p className="mt-4 text-gray-700">
        {experience.description}
      </p>

      <div className="mt-6 space-y-2 text-lg">
        <p>⏱ Duration: {experience.duration}</p>
        <p>👥 Max People: {experience.maxPeople}</p>

        <p className="font-semibold text-xl">
          💲 Price per person: ${experience.price}
        </p>
      </div>

      <button className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-lg">
        Book Now
      </button>

    </div>
  );
};

export default Experience;