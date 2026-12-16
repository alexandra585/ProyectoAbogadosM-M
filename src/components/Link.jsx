// Enlace simple para HTML estático (reemplaza al Link de react-router).
export default function Link({ to, children, ...rest }) {
  return <a href={to} {...rest}>{children}</a>
}
