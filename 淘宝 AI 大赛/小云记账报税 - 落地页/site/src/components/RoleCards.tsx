import React from 'react';
import { mockData } from '../data/mockData';

interface RoleCardsProps {}

export const RoleCards: React.FC<Readonly<RoleCardsProps>> = () => {
  const { roles } = mockData;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title">为不同角色量身定制</h2>
          <p className="section-subtitle">
            无论您是老板、会计还是税务负责人，都能找到适合的功能
          </p>
        </div>

        {/* 角色卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {roles.map((role, index) => (
            <div key={index} className="card text-center group">
              {/* 图标 */}
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-200">
                {role.icon}
              </div>

              {/* 标题 */}
              <h3 className="text-xl font-semibold text-functional-text mb-3">
                {role.title}
              </h3>

              {/* 描述 */}
              <p className="text-functional-textMuted leading-relaxed">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
