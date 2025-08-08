
export default function Portfolio() {
  return (
    <div className="p-6 space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold">Hruthik Reddy CH</h1>
        <p className="text-xl text-gray-600">Backend Software Engineer | Scala, Java, Microservices</p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold mb-2">About Me</h2>
        <p>
          I'm a backend engineer with a passion for clean architecture, distributed systems, and scalable APIs.
          With 5+ years of experience in Java, Scala, SQL, Kafka, and Kubernetes, I've contributed to robust
          services in high-volume financial applications. Currently deepening my knowledge of functional
          programming and AI-enhanced backend automation.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Projects</h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold">Data Aggregation Microservice</h3>
            <p className="text-gray-700">Java, RabbitMQ, SQL, Docker, Kubernetes</p>
            <p>
              Designed a resilient microservice that aggregated financial data from multiple APIs. Reduced
              latency by 40% through optimized SQL schema and caching.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Kafka-Driven Notification System</h3>
            <p className="text-gray-700">Scala, Kafka, MongoDB, Kubernetes</p>
            <p>
              Built a real-time messaging system using Kafka, supporting over 200k daily transactions with
              consumer group scaling and zero downtime deployments.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">CI/CD Automation Pipeline</h3>
            <p className="text-gray-700">GitHub Actions, Jenkins, Docker, Kubernetes</p>
            <p>
              Developed a reusable CI/CD pipeline with automated rollback, health checks, and multi-stage
              testing for backend services.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 list-disc list-inside">
          <li>Scala</li>
          <li>Java</li>
          <li>TypeScript</li>
          <li>SQL</li>
          <li>Kafka</li>
          <li>RabbitMQ</li>
          <li>Microservices</li>
          <li>Kubernetes</li>
          <li>Docker</li>
          <li>API Design</li>
          <li>CI/CD (GitHub Actions, Jenkins)</li>
          <li>Agile/Scrum</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <p>Email: <a href="mailto:hruthikreddyc@gmail.com" className="text-blue-600">hruthikreddyc@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/hruthikreddy" className="text-blue-600">github.com/hruthikreddy</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/hruthikreddy" className="text-blue-600">linkedin.com/in/hruthikreddy</a></p>
      </section>
    </div>
  )
}
