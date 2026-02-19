import React from "react";

import ImageConfigurator from "@/components/image-configurator/ImageConfigurator";

const Homepage = async ({ domain }: { domain: string }) => {
  return (
    <div className="min-h-screen py-12">
      <ImageConfigurator />
    </div>
  );
};

export default Homepage;
