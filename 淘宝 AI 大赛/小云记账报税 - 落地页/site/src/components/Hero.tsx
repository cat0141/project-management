import React from 'react';
import { mockData } from '../data/mockData';

interface HeroProps {
  onCtaClick?: () => void;
}

export const Hero: React.FC<Readonly<HeroProps>> = ({ onCtaClick }) => {
  const { title, subtitle, ctaPrimary, ctaSecondary, trustBadge } = mockData.hero;

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      console.log('CTA clicked - 跳转到注册/试用页面');
    }
  };

  return (
    <section className="relative overflow-hidden gradient-hero pt-32 pb-20 md:pt-40 md:pb-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* 左侧内容 */}
          <div className="flex-1 text-center md:text-left">
            {/* 主标题 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-functional-text leading-tight mb-6">
              {title}
            </h1>

            {/* 副标题 */}
            <p className="text-lg md:text-xl text-functional-textMuted mb-8 max-w-xl mx-auto md:mx-0">
              {subtitle}
            </p>

            {/* CTA 按钮组 */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
              <button onClick={handleCtaClick} className="btn-primary">
                {ctaPrimary}
              </button>
              <button className="btn-secondary">
                {ctaSecondary}
              </button>
            </div>

            {/* 信任标识 */}
            <div className="flex items-center justify-center md:justify-start space-x-4 text-sm text-functional-textMuted">
              <span className="flex items-center">
                <svg className="w-5 h-5 text-functional-success mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {trustBadge}
              </span>
            </div>
          </div>

          {/* 右侧插图 */}
          <div className="flex-1 relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* 3D 人物插图占位 */}
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary-light/10 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">👨‍💼</div>
                  <p className="text-functional-textMuted text-sm">3D 商务人物插图</p>
                </div>
              </div>

              {/* 装饰元素 */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-light/10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
