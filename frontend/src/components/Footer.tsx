import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-links">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Contact Us</a>
        </div>
        <div className="footer-copyright">
          &copy; 2025 School Management System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;