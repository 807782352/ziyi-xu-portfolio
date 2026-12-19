import Button from "../../ui/Button";
import Tag from "../../ui/Tag";

export default function Card({ slide }) {
  const { title, imgUrl, repoUrl, demoUrl, description, techs } = slide;

  return (
    <div className="rounded-3xl bg-slate-800 px-10 py-8">
      <div className="card-image flex justify-center">
        <img
          src={imgUrl}
          alt={title}
          loading="lazy"
          className="rounded-2xl transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </div>
      <div className="card-info my-6 flex flex-col gap-4 text-white">
        <h2 className="text-3xl font-semibold uppercase tracking-wider">
          {title}
        </h2>
        <p className="text-slate-300">{description}</p>
        <div>
          <span className="text-xl font-bold">Tech Stack:</span>
          <ul className="mt-2 flex flex-wrap items-center justify-start gap-2">
            {techs.map((tech) => (
              <Tag word={tech} key={tech} />
            ))}
          </ul>
        </div>
      </div>
      <div className="card-link-buttons mt-6 flex justify-between">
        <Button type="primary-slate-800" href={repoUrl} newTab>
          Code
        </Button>
        <Button type="horrow-slate-800" href={demoUrl} newTab>
          Demo
        </Button>
      </div>
    </div>
  );
}
