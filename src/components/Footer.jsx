import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-6 text-center text-sm">
      <p>
        © {new Date().getFullYear()} Mt. Mika Adventure | Built by the Community
      </p>
    </footer>
  );
};

export default Footer;
