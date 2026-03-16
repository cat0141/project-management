import React from 'react';
import { mockData } from '../data/mockData';

interface FeatureGridProps {}

export const FeatureGrid: React.FC<Readonly<FeatureGridProps>> = () => {
  const { features } = mockData;

  return (
    <section id="功能" className="py-16 md:py-24 bg-secondary-gray">
      <div className="container mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title">8 大核心功能</h2>
          <p className="section-subtitle">
            覆盖财税工作全流程，让自动化触达每个细节
          </p>
        </div>

        {/* 功能网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="card group hover:scale-105 transition-all duration-200">
              {/* 图标 */}
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-200">
                {feature.icon}
              </div>

              {/* 标题 */}
              <h3 className="text-lg font-semibold text-functional-text mb-2">
                {feature.title}
              </h3>

              {/* 描述 */}
              <p className="text-sm text-functional-textMuted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
