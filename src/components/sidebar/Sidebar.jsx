const Sidebar = ({ className = '', children }) => {
  // w - 62.5;
  return (
    <article className={`flex flex-col gap-6 ${className}`}>{children}</article>
  )
}

export default Sidebar
