import React from 'react';
import { mockData } from '../data/mockData';

interface GuaranteeGridProps {}

export const GuaranteeGrid: React.FC<Readonly<GuaranteeGridProps>> = () => {
  const { guarantees } = mockData;

  return (
    <section className="py-16 md:py-24 bg-secondary-gray">
      <div className="container mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title">五大服务保障</h2>
          <p className="section-subtitle">
            专业、安全、可靠，让您使用无忧
          </p>
        </div>

        {/* 保障网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {guarantees.map((guarantee, index) => (
            <div key={index} className="card flex items-start gap-4 group hover:scale-105 transition-all duration-200">
              {/* 图标 */}
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-200">
                {guarantee.icon}
              </div>

              {/* 内容 */}
              <div className="flex-1">
                <h3 className="font-semibold text-functional-text mb-1">
                  {guarantee.title}
                </h3>
                <p className="text-sm text-functional-textMuted">
                  {guarantee.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
