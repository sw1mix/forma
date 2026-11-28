export function AvatarFace({
  src,
  name,
  large,
  small,
}: {
  src?: string
  name: string
  large?: boolean
  small?: boolean
}) {
  const cls = large ? 'avatar avatar--lg' : small ? 'avatar avatar--sm' : 'avatar'
  if (src) return <img className={cls} src={src} alt="" />
  const letter = (name || '?').trim().slice(0, 1).toUpperCase()
  return <span className={`${cls} avatar--empty`}>{letter}</span>
}
