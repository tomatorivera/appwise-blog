const SidebarSection = ({ title, children }) => {
  return (
    <section className="flex flex-col gap-3">
      <p className="font-semibold">{title}</p>
      {children}
    </section>
  )
}

export default SidebarSection
