export const IconButton = ({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode
  onClick?: () => void
  label?: string
}) => {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex cursor-pointer items-center justify-center px-1 md:px-3 py-1 md:py-2 bg-[#b8914a] text-black hover:bg-[#b59043] transition"
    >
      {children}
    </button>
  )
}