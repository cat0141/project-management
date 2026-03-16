import React from 'react';
import { mockData } from '../data/mockData';

interface StepsSectionProps {}

export const StepsSection: React.FC<Readonly<StepsSectionProps>> = () => {
  const { steps } = mockData;

  return (
    <section className="py-16 md:py-24 bg-secondary-gray">
      <div className="container mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title">三步完成记账报税</h2>
          <p className="section-subtitle">
            简单的流程，极致体验，从未如此轻松
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
          {/* 左侧：步骤列表 */}
          <div className="flex-1 w-full">
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  {/* 步骤编号 */}
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold text-lg shadow-button group-hover:scale-110 transition-transform duration-200">
                    {step.number}
                  </div>

                  {/* 步骤内容 */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-semibold text-functional-text mb-1">
                      {step.title}
                    </h3>
                    <p className="text-functional-textMuted">
                      {step.description}
                    </p>
                  </div>

                  {/* 箭头（最后一个不显示） */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute left-7 top-14 w-0.5 h-12 bg-primary/20"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 右侧：手机截图占位 */}
          <div className="flex-1 w-full max-w-sm">
            <div className="relative">
              {/* 手机外框 */}
              <div className="bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-white rounded-[2rem] overflow-hidden">
                  {/* 手机屏幕内容占位 */}
                  <div className="aspect-[9/19] bg-gradient-to-b from-secondary-light to-white flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">📱</div>
                      <p className="text-functional-textMuted text-sm">
                        APP 界面截图
                      </p>
                      <p className="text-functional-textMuted text-xs mt-2">
                        展示简洁的操作界面
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 装饰元素 */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary-light/10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
