type InfoArticleBlockProps = {
  title: string;
  text?: string;
  eyebrow?: string;
};

export default function InfoArticleBlock({ title, text, eyebrow }: InfoArticleBlockProps) {
  if (!text) {
    return null;
  }

  return (
    <section className="panel p-5">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-1 text-2xl font-black">{title}</h2>
      <p className="mt-4 text-base leading-8 text-ink/75">{text}</p>
    </section>
  );
}
