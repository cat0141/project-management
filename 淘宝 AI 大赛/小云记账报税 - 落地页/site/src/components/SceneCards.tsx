import React from 'react';
import { mockData } from '../data/mockData';

interface SceneCardsProps {}

export const SceneCards: React.FC<Readonly<SceneCardsProps>> = () => {
  const { scenes } = mockData;

  return (
    <section id="场景" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title">三大应用场景</h2>
          <p className="section-subtitle">
            无论什么行业、什么规模，都能找到适合的解决方案
          </p>
        </div>

        {/* 场景卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {scenes.map((scene, index) => (
            <div key={index} className="card-lg text-center group hover:shadow-lg transition-all duration-200">
              {/* 图标容器 */}
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-200">
                <span className="text-3xl">{scene.icon}</span>
              </div>

              {/* 标题 */}
              <h3 className="text-xl font-semibold text-functional-text mb-3">
                {scene.title}
              </h3>

              {/* 描述 */}
              <p className="text-functional-textMuted leading-relaxed">
                {scene.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
