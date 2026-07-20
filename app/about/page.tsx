export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold text-gray-900 dark:text-white">About Me</h1>

        <div className="prose prose-sm max-w-none dark:prose-invert sm:prose-base">
          <div className="space-y-6 text-gray-700 dark:text-gray-300">
            <p>
              Welcome to my blog! I'm a passionate developer and writer who loves sharing knowledge and
              insights about technology, web development, and software engineering best practices.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Journey</h2>
            <p>
              I started this blog to document my learning journey and share valuable insights with the
              community. Whether you're a beginner or an experienced developer, I hope you'll find
              something useful here.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What I Write About</h2>
            <ul className="list-inside list-disc space-y-2">
              <li>Next.js and React development</li>
              <li>Web design and UI/UX principles</li>
              <li>TypeScript and JavaScript tips</li>
              <li>Tailwind CSS and modern styling</li>
              <li>Software development best practices</li>
              <li>Technology news and updates</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Tech Stack</h2>
            <p>This blog is built with modern, cutting-edge technologies:</p>
            <ul className="list-inside list-disc space-y-2">
              <li>
                <strong>Next.js</strong> - A React framework for production
              </li>
              <li>
                <strong>React</strong> - A JavaScript library for building UIs
              </li>
              <li>
                <strong>TypeScript</strong> - Typed superset of JavaScript
              </li>
              <li>
                <strong>Tailwind CSS</strong> - Utility-first CSS framework
              </li>
              <li>
                <strong>Markdown</strong> - For writing and formatting posts
              </li>
              <li>
                <strong>Zustand</strong> - Lightweight state management
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Get In Touch</h2>
            <p>
              I'd love to hear from you! Feel free to reach out through social media or email me directly
              at contact@example.com. I'm always open to feedback, suggestions, and collaboration
              opportunities.
            </p>

            <p>
              Thanks for visiting my blog. I hope you enjoy reading and learning as much as I enjoy
              writing and sharing!
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-lg bg-blue-50 p-6 dark:bg-blue-900/20">
          <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Connect With Me</h3>
          <div className="flex gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:scale-110 transition-transform"
            >
              🐦
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:scale-110 transition-transform"
            >
              💼
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:scale-110 transition-transform"
            >
              🐙
            </a>
            <a
              href="mailto:contact@example.com"
              className="text-2xl hover:scale-110 transition-transform"
            >
              📧
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
