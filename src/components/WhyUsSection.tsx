
import React from 'react';

import sampleVideo from "/videos/store_video.mp4";



const WhyUsSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
            ¿Por Qué Nosotros?
          </h2>
        </div>
        
        <div className="text-center">
          <p className="text-lg text-gray-600 leading-relaxed">
            Con años de experiencia en el sector automotriz, Color Explosión puede diferenciarse por su profundo conocimiento del mercado, su atención personalizada y su capacidad para adaptarse a las necesidades cambiantes de sus clientes y del sector en general.
          </p>
        </div>
        <div className="px-10 img-cont">
                {/* <video data-aos="zoom-in" width="500" height="340" controls style="border-radius:15px;">
                    <source src="/videos/store_video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>  */}

                  <video
                    src={sampleVideo}
                    autoPlay
                    muted
                    loop
                    controls
                    className="w-full h-auto mt-5"
                  />
            </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
