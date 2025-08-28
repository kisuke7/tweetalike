import React from "react";

const Footer = () => {
  return (
    <div
      className="fixed bottom-0 left-0 w-full flex flex-row items-center justify-between p-6 bg-white shadow-md"
      style={{ fontFamily: "var(--font-funnel)" }}
    >
      <div className="text-xl font-medium text-gray-800">
        tanmay.lol
      </div>

      <div className="flex items-center gap-6">
        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
        >
          twitter
        </a>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
        >
          gitHub
        </a>
        <a
          href="https://linkedin.com/in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
        >
          linkedin
        </a>
      </div>
    </div>
  );
};

export default Footer;
