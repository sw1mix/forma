export function AvatarFace({
  src,
  name,
  large,
}: {
  src?: string
  name: string
  large?: boolean
}) {
  const cls = large ? 'avatar avatar--lg' : 'avatar'
  if (src) return <img className={cls} src={src} alt="" />
  const letter = (name || '?').trim().slice(0, 1).toUpperCase()
  return <span className={`${cls} avatar--empty`}>{letter}</span>
}
