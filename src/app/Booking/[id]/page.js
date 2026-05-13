import React from 'react';
import { ExperienceData } from '@/app/Data/ExperienceData';

const Booking = async ({ params }) => {

  const { id } = await params;

  const experience = ExperienceData.find(
    (item) => item.id == id
  );

  if (!experience) {
    return <div>Experience Not Found</div>;
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-4">
        Book {experience.title}
      </h1>

      <img
        src={experience.image}
        alt={experience.title}
        className="w-full h-72 object-cover rounded-xl"
      />

    </div>
  );
};

export default Booking;