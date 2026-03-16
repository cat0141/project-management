import React from 'react';
import { mockData } from '../data/mockData';

interface CTAFooterProps {
  onCtaClick?: () => void;
}

export const CTAFooter: React.FC<Readonly<CTAFooterProps>> = ({ onCtaClick }) => {
  const { title, subtitle, ctaText, noCreditCard } = mockData.ctaFooter;

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      console.log('CTA clicked - 跳转到注册页面');
    }
  };

  return (
    <section className="py-16 md:py-24 gradient-footer">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* 主标题 */}
          <h2 className="text-3xl md:text-4xl font-bold text-functional-text mb-4">
            {title}
          </h2>

          {/* 副标题 */}
          <p className="text-lg text-functional-textMuted mb-8">
            {subtitle}
          </p>

          {/* CTA 按钮 */}
          <button onClick={handleCtaClick} className="btn-primary text-lg px-12 py-4 mb-4">
            {ctaText}
          </button>

          {/* 无需信用卡提示 */}
          <p className="text-sm text-functional-textMuted">
            {noCreditCard}
          </p>

          {/* 信任标识 */}
          <div className="flex items-center justify-center gap-6 mt-8 text-functional-textMuted">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-functional-success" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">安全认证</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-functional-success" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">数据加密</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-functional-success" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">PICC 承保</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
