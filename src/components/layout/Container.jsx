export default function Container({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`container-shell ${className}`}>{children}</Tag>;
}
