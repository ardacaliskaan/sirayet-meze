const SectionTitle = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-display font-bold text-white section-title">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
