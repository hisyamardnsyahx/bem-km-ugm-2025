type IconProps = {
    className?: string
    size?: number
    strokeWidth?: number
    title?: string
}

export function ChevronLeft({ className, size = 20, strokeWidth = 2, title = "Sebelumnya" }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden={title ? undefined : true}
            role="img"
        >
            {title ? <title>{title}</title> : null}
            <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function ChevronRight({ className, size = 20, strokeWidth = 2, title = "Berikutnya" }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden={title ? undefined : true}
            role="img"
        >
            {title ? <title>{title}</title> : null}
            <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function ChevronDown({ className, size = 18, strokeWidth = 2, title = "Buka" }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden={title ? undefined : true}
            role="img"
        >
            {title ? <title>{title}</title> : null}
            <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function ArrowRight({ className, size = 18, strokeWidth = 2, title = "Detail" }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden={title ? undefined : true}
            role="img"
        >
            {title ? <title>{title}</title> : null}
            <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function CalendarIcon({ className, size = 16, strokeWidth = 2, title = "Kalender" }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden={title ? undefined : true}
            role="img"
        >
            {title ? <title>{title}</title> : null}
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth={strokeWidth} />
            <path d="M16 3v4M8 3v4M3 11h18" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
    )
}

export const NotFoundIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={167}
    height={166}
    fill="none"
    {...props}
  >
    <path
      fill="#D8B993"
      d="m127.039 40.615 10.919-12.034a3.88 3.88 0 0 0 1.237-2.865 3.875 3.875 0 0 0-1.28-2.846 3.87 3.87 0 0 0-5.684.551l-10.919 11.983a60.624 60.624 0 0 0-81.351 89.49l-10.919 12.035a3.868 3.868 0 0 0 3.123 6.192 3.87 3.87 0 0 0 2.604-1.033l10.919-12.009a60.624 60.624 0 0 0 81.351-89.464Zm-96.423 42.14a52.84 52.84 0 0 1 85.472-41.605l-70.903 77.998a52.69 52.69 0 0 1-14.57-36.393ZM83.5 135.639a52.607 52.607 0 0 1-32.588-11.28l70.903-77.998A52.847 52.847 0 0 1 83.5 135.64Z"
    />
  </svg>
)
