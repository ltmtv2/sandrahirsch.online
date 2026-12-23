import React from 'react';

const WideImageBanner: React.FC = () => {
   return (
      <section className="w-full">
         <img loading="lazy"   
            src="/images/68cfa52b3c198_202403melayasandrahirsch-dsc00153-extendedmorewide-facebook-header-sacred-web-B1IQ4Yg3.jpg" 
            alt="Sandra Hirsch Banner" 
            width={1500}
            height={500}
            className="w-full h-auto block"
         />
      </section>
   );
};

export default WideImageBanner;
