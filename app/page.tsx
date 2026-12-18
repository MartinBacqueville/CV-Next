import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black mb-8">
      <h1 className="flex-1 items-center justify-center">Martin Bacqueville - CV</h1>

      <div className="mb-8 mt-8">
        <Link href="/skills">Mes Compétences</Link>
      </div>

      <div className="mb-8">
        <Link href="/formation">Ma formation</Link>
      </div>

      <div className="mb-8">
        <Link href="/projects">Mes projets</Link>
      </div>

      <div className="mb-8">
        <Link href="/informations">Mes informations complémentaires</Link>
      </div>

      <div className="mb-8">
        <Link href="/memoire">Mon memoire</Link>
      </div>
    </div>
  );
}
