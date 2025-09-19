'use client';

import { useRouter } from 'next/navigation';
import { FileText, Edit, Download, Settings } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Eleventy Blog Creator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create beautiful blog articles with a drag-and-drop editor and export them as a static Eleventy blog ready for hosting.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-blue-600 mb-3">
              <Edit size={32} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Drag & Drop Editor</h3>
            <p className="text-gray-600 text-sm">
              Build articles with components like titles, paragraphs, images, tables, and custom HTML.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-green-600 mb-3">
              <FileText size={32} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Multiple Posts</h3>
            <p className="text-gray-600 text-sm">
              Create and manage multiple blog posts with tags, dates, and excerpts.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-purple-600 mb-3">
              <Download size={32} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Eleventy Export</h3>
            <p className="text-gray-600 text-sm">
              Export your blog as a complete Eleventy project with search functionality.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-orange-600 mb-3">
              <Settings size={32} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">PHP Integration</h3>
            <p className="text-gray-600 text-sm">
              Add custom PHP header and footer files that will be included on every page.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => router.push('/editor')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-lg"
          >
            <Edit size={20} />
            Start Creating Your Blog
          </button>
        </div>

        {/* How it Works */}
        <div className="mt-16 bg-white rounded-lg p-8 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold mb-2">Create Articles</h3>
              <p className="text-gray-600 text-sm">
                Use the drag-and-drop editor to build your blog posts with various components.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold mb-2">Configure Settings</h3>
              <p className="text-gray-600 text-sm">
                Set your blog title, description, author, and add custom PHP includes.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold mb-2">Export & Deploy</h3>
              <p className="text-gray-600 text-sm">
                Download your complete Eleventy blog and deploy it to any static hosting service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
