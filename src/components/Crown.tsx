export function Crown({ size = 16 }: { size?: number }) {
  return (
    <svg className="crown" width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M3.2 17.2h17.6v2.4H3.2v-2.4Zm1.1-1.6 2.2-6.4 3.9 3.2L12 4.4l1.6 8 3.9-3.2 2.2 6.4H4.3Z"
      />
    </svg>
  )
}
