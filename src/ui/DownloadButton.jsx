import Button from "./Button";

const RESUME_URL = "/resume/ZiyiXuResume.pdf";

export default function DownloadButton({ type = "primary-slate-800", addClass }) {
  return (
    <Button
      type={type}
      href={RESUME_URL}
      download="Resume-Ziyi-Xu.pdf"
      addClass={addClass}
    >
      <span className="flex items-center justify-center gap-1">
        <span className="material-symbols-outlined">download</span>
        <span>Download CV</span>
      </span>
    </Button>
  );
}
