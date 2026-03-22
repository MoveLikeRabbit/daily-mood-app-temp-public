function SectionCard({ className = '', children }) {
  return <section className={`section-card ${className}`.trim()}>{children}</section>
}

export default SectionCard
