import React, { useState } from "react";
import { motion } from "framer-motion";
import AutoSlideGallery from "./AutoSlideGallery.jsx";
import ReactMarkdown from "react-markdown";

export default function Tabs({ data }) {
  const tabs = ["Culture", "Best Time", "Transportation","Slang Words"];
  const [active, setActive] = useState("Culture");

  const tabData = {
    Culture: data.culture,
    "Best Time": data.bestTime,
    Transportation: data.transport,
    "Slang Words": data.slangWords,
  };
  const current=tabData[active];

  return (
    <div className="mt-6 bg-white backdrop-blur-lg rounded-2xl shadow-lg p-6">
      <div className="flex gap-4 pb-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-2 px-3 font-semibold transition-all ${
              active === tab
                ? "border-b-2 border-green-600 text-green-700"
                : "text-gray-500 hover:text-green-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-col sm:overflow-x-auto gap-6 snap-x snap-mandatory"
      >
        <div className="shrink-0 w-full snap-start">
          <h3 className="text-2xl font-semibold text-green-800 mb-3">
            {current.title}
          </h3>
          {active === "Slang Words" ? (
            <ul className="list-disc pl-6 text-gray-700">
              {current.words?.map((word, i) => (
                <li key={i}>
                  <strong>{word.term}:</strong> {word.meaning}
                </li>
              ))}
            </ul>
          ) : (
            <ReactMarkdown>{current.desc}</ReactMarkdown>
          )}
        </div>

        {current.images && (
          <div className="flex flex-row gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
            <AutoSlideGallery images={current.images} />
          </div>
        )}
      </motion.div>
    </div>
  );
}