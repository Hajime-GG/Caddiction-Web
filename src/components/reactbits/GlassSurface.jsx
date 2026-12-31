export default function GlassSurface({ children, className = "", as: Tag = "div" }) {
  return <Tag className={`glass-surface ${className}`}>{children}</Tag>;
}
