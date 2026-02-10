export default function Footer({ inline = false, className = '' }: { inline?: boolean; className?: string }) {
  if (inline) {
    return (
      <div className={`footer-text ${className}`}>
        Prototype by Krishna
      </div>
    );
  }
  return (
    <div className={`footer-fixed ${className}`}>
      Prototype by Krishna
    </div>
  );
}
