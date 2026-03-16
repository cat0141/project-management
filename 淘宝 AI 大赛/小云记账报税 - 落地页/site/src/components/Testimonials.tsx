import React from 'react';
import { mockData } from '../data/mockData';

interface TestimonialsProps {}

export const Testimonials: React.FC<Readonly<TestimonialsProps>> = () => {
  const { testimonials } = mockData;

  return (
    <section id="评价" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title">用户都说好</h2>
          <p className="section-subtitle">
            听听已经使用小云记账报税的企业怎么说
          </p>
        </div>

        {/* 评价网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card hover:shadow-lg transition-all duration-200">
              {/* 用户信息 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-semibold text-functional-text">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-functional-textMuted">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              {/* 评价内容 */}
              <p className="text-functional-textMuted leading-relaxed mb-4">
                "{testimonial.content}"
              </p>

              {/* 时间标签 */}
              <div className="flex items-center text-xs text-functional-textMuted">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                {testimonial.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
