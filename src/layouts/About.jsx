//src/layouts/About.jsx

import AboutSection from '../components/features/about/AboutSection';

export default function About({ data }) {
  const sections = data?.Sections ?? [];

  return (
    <div className="border-1 border-blue-00 p-4">

      <p>{data?.TextEN}</p>
      <p>{data?.TextHY}</p>



      {sections.map((section) => {
        const firstParagraph = section?.Chapo?.[0];
        const chapo = firstParagraph?.children?.map((child) => child.text).join(' ') ?? null;

        return (
          <AboutSection
            key={section.id}
            title={section.Title}
            chapo={chapo}
            paragraphs={section?.Paragraphs ?? []}
            images={section?.Images ?? []}
          />
        );
      })}
    </div>
  );
}