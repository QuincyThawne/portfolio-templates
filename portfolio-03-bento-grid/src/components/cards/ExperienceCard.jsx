const ExperienceCard = () => {
  const experiences = [
    { company: 'Nexus Tech', role: 'Senior Frontend', period: '2023-Present' },
    { company: 'Cipher Labs', role: 'Full-Stack Dev', period: '2021-2023' },
  ]

  return (
    <div className="bento-card h-full p-6 flex flex-col justify-center">
      <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
        Experience
      </h3>
      <div className="space-y-3">
        {experiences.map((exp, i) => (
          <div key={i} className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm">
                {exp.company}
              </p>
              <p className="text-xs text-gray-500">{exp.role}</p>
            </div>
            <span className="text-xs text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
              {exp.period}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExperienceCard
