import { Link } from "react-router-dom";
import { socials } from "../data/socials";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-50 text-zinc-800">
      <div className="max-w-md w-full rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm space-y-4">
        <Logo />
        <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
        <p className="text-sm text-zinc-600">
          The page you are looking for doesn&apos;t exist or has been moved.
          Jump back into the schema studio or browse the sample templates.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/editor"
            className="px-4 py-2 rounded-lg bg-[#4F46E5] text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Open Editor
          </Link>
          <Link
            to="/templates"
            className="px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 text-sm font-medium hover:bg-zinc-100 transition-colors"
          >
            Templates
          </Link>
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 text-sm font-medium hover:bg-zinc-100 transition-colors"
          >
            GitHub
          </a>
        </div>
        <p className="text-xs text-zinc-500 pt-2 border-t border-zinc-100">
          Tip: To create a relationship on the canvas, drag from the connector
          dot on a column to the target column.
        </p>
      </div>
    </div>
  );
}
