export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-8 dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-bold dark:text-white">About</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A modern blog built with Next.js, React, and Tailwind CSS.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-bold dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Home
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-blue-600 dark:hover:text-blue-400">
                  Blog
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold dark:text-white">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="text-2xl">
                🐦
              </a>
              <a href="#" className="text-2xl">
                💼
              </a>
              <a href="#" className="text-2xl">
                📧
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
          <p>&copy; 2024 MyBlog. All rights reserved. Built with ❤️ using Next.js</p>
        </div>
      </div>
    </footer>
  )
}
