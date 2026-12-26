export default function FstSectionTitle({ title, subtitle, center }) {
  return (
    <div className={`mb-10 ${center ? 'text-center mx-auto max-w-2xl' : ''}`}>
      <h2 className="font-display text-3xl md:text-4xl font-extrabold text-edvanta-deep leading-tight">{title}</h2>
      {subtitle && <p className="text-base text-edvanta-muted mt-3 leading-relaxed">{subtitle}</p>}
    </div>
  );
}
