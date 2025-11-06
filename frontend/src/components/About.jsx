import React from "react";
export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-center items-center text-white">
      <div className="absolute inset-0 bg-linear-to-b from-black/60 to-transparent"/>
      <h2 className="relative text-4xl font-bold mb-4">About Our Mission</h2>
      <p className="relative max-w-3xl text-center text-lg leading-relaxed">
        H2H is an eco-friendly smart tourism platform designed to promote sustainable and responsible travel. The platform provides real-time chat and feedback features, helping tourists connect with locals and access important information about customs, tribes, food habits, and local behavior. It also guides users to nearby dustbins and encourages the use of biodegradable souvenirs instead of plastic products. 

H2H rewards locals who discover new trekking routes and act as verified guides, ensuring both exploration and safety. Additionally, it highlights popular events, must-visit places, and local cuisines while offering a warning system for water scarcity, forest conditions, and environmental incidents. Overall, H2H aims to create a smart, green, and culturally aware tourism experience.
      </p>
    </section>
  );
}
