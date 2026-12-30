/** Mostra um dado do site e destaca os que ainda estão pendentes ([assim]). */
export function Value({ children, email = false }: { children: string; email?: boolean }) {
  if (children.startsWith("[")) {
    return <mark className="placeholder">{children}</mark>;
  }
  return email ? <a href={`mailto:${children}`}>{children}</a> : <>{children}</>;
}
