import React from "react";
import { assets } from "../assets/assets"; // optional: if you store logo or icons there

const Footer = () => {
  return (
    <footer className="bg-[#F6F9FC] text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="flex flex-wrap justify-between gap-12 md:gap-6">
        
        {/* ===== Brand / About Section ===== */}
        <div className="max-w-80">
          <img
            alt="logo"
            src={assets?.logo || "/assets/logo.svg"}
            className="mb-4 h-8 md:h-9 invert opacity-80"
          />
          <p className="text-sm">
            Discover the world's most extraordinary places to stay, from boutique hotels
            to luxury villas and private islands.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-4">
            <img
              alt="instagram-icon"
              className="w-6"
              src="data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14.875%201.75H6.125C3.70875%201.75%201.75%203.70875%201.75%206.125V14.875C1.75%2017.2912%203.70875%2019.25%206.125%2019.25H14.875C17.2912%2019.25%2019.25%2017.2912%2019.25%2014.875V6.125C19.25%203.70875%2017.2912%201.75%2014.875%201.75Z'%20stroke='%236B7280'%20stroke-opacity='0.76'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M15.3125%205.6875H15.3212M14%209.94875C14.108%2010.677%2013.9836%2011.4207%2013.6445%2012.0741C13.3055%2012.7276%2012.769%2013.2575%2012.1114%2013.5885C11.4538%2013.9194%2010.7086%2014.0346%209.9818%2013.9177C9.25497%2013.8007%208.58353%2013.4576%208.06297%2012.937C7.54242%2012.4165%207.19925%2011.745%207.0823%2011.0182C6.96534%2010.2914%207.08054%209.54616%207.41152%208.88858C7.7425%208.231%208.2724%207.69452%208.92585%207.35546C9.5793%207.0164%2010.323%206.89201%2011.0512%207C11.794%207.11015%2012.4817%207.45628%2013.0127%207.98727C13.5437%208.51826%2013.8898%209.20594%2014%209.94875Z'%20stroke='%236B7280'%20stroke-opacity='0.76'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
            />
            <img
              alt="facebook-icon"
              className="w-6"
              src="data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15.75%201.75H13.125C11.9647%201.75%2010.8519%202.21094%2010.0314%203.03141C9.21094%203.85188%208.75%204.96468%208.75%206.125V8.75H6.125V12.25H8.75V19.25H12.25V12.25H14.875L15.75%208.75H12.25V6.125C12.25%205.89294%2012.3422%205.67038%2012.5063%205.50628C12.6704%205.34219%2012.8929%205.25%2013.125%205.25H15.75V1.75Z'%20stroke='%236B7280'%20stroke-opacity='0.76'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
            />
            <img
              alt="twitter-icon"
              className="w-6"
              src="data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M19.25%203.49904C19.25%203.49904%2018.6375%205.33654%2017.5%206.47404C18.9%2015.224%209.275%2021.6115%201.75%2016.624C3.675%2016.7115%205.6%2016.099%207%2014.874C2.625%2013.5615%200.4375%208.39904%202.625%204.37404C4.55%206.64904%207.525%207.96154%2010.5%207.87404C9.7125%204.19904%2014%202.09904%2016.625%204.54904C17.5875%204.54904%2019.25%203.49904%2019.25%203.49904Z'%20stroke='%236B7280'%20stroke-opacity='0.76'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
            />
            <img
              alt="linkedin-icon"
              className="w-6"
              src="data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14%207C15.3924%207%2016.7277%207.55312%2017.7123%208.53769C18.6969%209.52226%2019.25%2010.8576%2019.25%2012.25V18.375H15.75V12.25C15.75%2011.7859%2015.5656%2011.3408%2015.2374%2011.0126C14.9092%2010.6844%2014.4641%2010.5%2014%2010.5C13.5359%2010.5%2013.0908%2010.6844%2012.7626%2011.0126C12.4344%2011.3408%2012.25%2011.7859%2012.25%2012.25V18.375H8.75V12.25C8.75%2010.8576%209.30312%209.52226%2010.2877%208.53769C11.2723%207.55312%2012.6076%207%2014%207ZM1.75%207.875H5.25V18.375H1.75V7.875Z'%20stroke='%236B7280'%20stroke-opacity='0.76'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M3.5%205.25C4.4665%205.25%205.25%204.4665%205.25%203.5C5.25%202.5335%204.4665%201.75%203.5%201.75C2.5335%201.75%201.75%202.5335%201.75%203.5C1.75%204.4665%202.5335%205.25%203.5%205.25Z'%20stroke='%236B7280'%20stroke-opacity='0.76'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
            />
          </div>
        </div>

        {/* ===== Company Links ===== */}
        <div>
          <p className="font-playfair text-lg text-gray-800">COMPANY</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Partners</a></li>
          </ul>
        </div>

        {/* ===== Support Links ===== */}
        <div>
          <p className="font-playfair text-lg text-gray-800">SUPPORT</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Safety Information</a></li>
            <li><a href="#">Cancellation Options</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>

        {/* ===== Newsletter Signup ===== */}
        <div className="max-w-80">
          <p className="font-playfair text-lg text-gray-800">STAY UPDATED</p>
          <p className="mt-3 text-sm">
            Subscribe to our newsletter for travel inspiration and special offers.
          </p>
          <div className="flex items-center mt-4">
            <input
              type="text"
              placeholder="Your email"
              className="bg-white rounded-l border border-gray-300 h-9 px-3 outline-none"
            />
            <button className="flex items-center justify-center bg-black h-9 w-9 aspect-square rounded-r">
              <img
                alt="arrow-icon"
                className="w-3.5 invert"
                src="data:image/svg+xml,%3csvg%20width='15'%20height='11'%20viewBox='0%200%2015%2011'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M0.999912%205.5L14.0908%205.5'%20stroke='%23fff'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M8.94796%201L14.0908%205.5L8.94796%2010'%20stroke='%23fff'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-300 mt-8" />

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5">
        <p>© 2025 QuickStay. All rights reserved.</p>
        <ul className="flex items-center gap-4">
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
          <li><a href="#">Sitemap</a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
