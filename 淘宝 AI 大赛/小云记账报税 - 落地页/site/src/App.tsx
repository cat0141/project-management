import React from 'react';
import {
  Header,
  Hero,
  RoleCards,
  FeatureGrid,
  SceneCards,
  StepsSection,
  Testimonials,
  GuaranteeGrid,
  CTAFooter,
} from './components';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* 顶部导航 */}
      <Header />

      {/* Hero 首屏 */}
      <Hero />

      {/* 角色定位 */}
      <RoleCards />

      {/* 8 大核心功能 */}
      <FeatureGrid />

      {/* 三大场景 */}
      <SceneCards />

      {/* 三步完成 */}
      <StepsSection />

      {/* 用户评价 */}
      <Testimonials />

      {/* 五大服务保障 */}
      <GuaranteeGrid />

      {/* CTA Footer */}
      <CTAFooter />

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">云</span>
              </div>
              <span className="text-xl font-bold">小云记账</span>
            </div>

            {/* 版权信息 */}
            <p className="text-gray-400 text-sm">
              © 2026 小云记账报税。All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
