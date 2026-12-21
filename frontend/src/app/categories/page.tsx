'use client';

import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CATEGORIES } from '@/types';
import { ArrowRight } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Browse Categories
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Browse AI papers and technical articles by research area to discover topics that interest you
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.value}
                href={`/category/${category.value}`}
                className="group bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 hover:shadow-lg hover:border-primary-300 transition-all"
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 transition-colors">
                  {category.label}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Explore the latest research and advances in {category.label}
                </p>
                <div className="flex items-center text-primary-600 text-sm font-medium">
                  View Content
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Info Section */}
          <div className="mt-16 bg-white dark:bg-slate-800 rounded-xl border p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              About the Categories
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-gray-600 dark:text-gray-400">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  🤖 Machine Learning & Deep Learning
                </h3>
                <p className="text-sm">
                  Core machine learning research covering neural architectures, optimization algorithms, and training techniques
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  💬 Natural Language Processing
                </h3>
                <p className="text-sm">
                  Advances in NLP, including large language models, text generation, machine translation, and question answering
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  👁️ Computer Vision
                </h3>
                <p className="text-sm">
                  Research on image recognition, object detection, segmentation, and vision Transformers
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  ✨ Generative AI
                </h3>
                <p className="text-sm">
                  Generative technologies including GANs, diffusion models, and text-to-image generation
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
