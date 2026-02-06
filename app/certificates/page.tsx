"use client";

import Image from "next/image";
import { useState } from "react";

const certificates = [
  { id: 1, src: "/cert1.jpg", title: "IoT Security Certificate" },
  { id: 2, src: "/cert2.jpg", title: "Cybersecurity Workshop" },
  { id: 2, src: "/cert3.jpg", title: "Dark Web " },
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div 
    className="min-h-screen bg-black text-white px-6 py-20 relative">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
        My Certificates
      </h1>
<a
  href="/"
  className="absolute top-6 left-6 text-gray-400 hover:text-blue-400 transition"
>
  ← Back
</a>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            onClick={() => setSelectedImage(cert.src)}
            className="cursor-pointer bg-[#111] border border-gray-700 rounded-xl overflow-hidden hover:scale-105 hover:border-blue-500 transition duration-300 shadow-lg"
          >
            <Image
              src={cert.src}
              alt={cert.title}
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-center">
                {cert.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <Image
            src={selectedImage}
            alt="Certificate Preview"
            width={1000}
            height={700}
            className="rounded-lg max-h-[90vh] object-contain"
          />
        </div>
      )}
    </div>
  );
}
