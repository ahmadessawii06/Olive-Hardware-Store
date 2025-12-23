import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Github,
  Cpu,
  Monitor,
  HardDrive,
  Gamepad2,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#6b7d4f] text-white">
      <div className="px-6 py-12 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 mb-8 md:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full">
                <span className="text-[#6b7d4f] font-bold text-xl">O</span>
              </div>
              <span className="text-2xl font-bold">OLIVE</span>
            </div>
            <p className="text-[#e8ebe0] text-sm">
              Premium gaming hardware and PC components for gamers
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-9 h-9 bg-[#556238] rounded-full flex items-center justify-center hover:bg-[#7d9256] transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#556238] rounded-full flex items-center justify-center hover:bg-[#7d9256] transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-[#556238] rounded-full flex items-center justify-center hover:bg-[#7d9256] transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                target="_blank"
                href="https://github.com/molamhack/olive_hardware_store"
                className="w-9 h-9 bg-[#556238] rounded-full flex items-center justify-center hover:bg-[#7d9256] transition"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Products</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-[#e8ebe0] hover:text-white transition cursor-pointer">
                <Cpu className="w-4 h-4" />
                <span className="text-sm">Processors</span>
              </li>
              <li className="flex items-center space-x-2 text-[#e8ebe0] hover:text-white transition cursor-pointer">
                <Monitor className="w-4 h-4" />
                <span className="text-sm">Graphics Cards</span>
              </li>
              <li className="flex items-center space-x-2 text-[#e8ebe0] hover:text-white transition cursor-pointer">
                <HardDrive className="w-4 h-4" />
                <span className="text-sm">Storage</span>
              </li>
              <li className="flex items-center space-x-2 text-[#e8ebe0] hover:text-white transition cursor-pointer">
                <Gamepad2 className="w-4 h-4" />
                <span className="text-sm">Accessories</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Company</h3>
            <ul className="space-y-2 text-[#e8ebe0]">
              <li className="text-sm transition cursor-pointer hover:text-white">
                About Us
              </li>
              <li className="text-sm transition cursor-pointer hover:text-white">
                Careers
              </li>
              <li className="text-sm transition cursor-pointer hover:text-white">
                Privacy Policy
              </li>
              <li className="text-sm transition cursor-pointer hover:text-white">
                Terms
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#7d9256] text-center">
          <p className="text-[#e8ebe0] text-sm">
            © 2025 OLIVE. Made by Olive hardware devlopers team
          </p>
        </div>
      </div>
    </footer>
  );
}
