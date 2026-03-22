interface SectionLabelProps {
  text: string;
}

export default function SectionLabel({ text }: SectionLabelProps) {
  return (
    <span className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold font-semibold">
      {text}
    </span>
  );
}
