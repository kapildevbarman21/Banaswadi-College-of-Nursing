import { TextRoll, TextRollHero } from "@/components/core/text-roll";

export function TextRollBasic() {
  return (
    <TextRoll className="text-4xl md:text-6xl text-white">
      Building Leaders.
    </TextRoll>
  );
}

export default function HeroDemo() {
  return <TextRollHero />;
}
