import React from 'react';
import { mockData } from '../data/mockData';

interface HeaderProps {
  onNavClick?: (section: string) => void;
}

export const Header: React.FC<Readonly<HeaderProps>> = ({ onNavClick }) => {
  const { logo, links } = mockData.navigation;

  const handleNavClick = (section: string) => {
    if (onNavClick) {
      onNavClick(section);
    } else {
      // 平滑滚动到对应区块
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">云</span>
            </div>
            <span className="text-xl font-bold text-functional-text">{logo}</span>
          </div>

          {/* 导航链接 */}
          <nav className="hidden md:flex items-center space-x-8">
            {links.map((link, index) => (
              <button
                key={index}
                onClick={() => handleNavClick(link)}
                className="text-functional-textMuted hover:text-primary transition-colors duration-200"
              >
                {link}
              </button>
            ))}
          </nav>

          {/* 移动端菜单按钮 */}
          <button className="md:hidden p-2 text-functional-textMuted">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
