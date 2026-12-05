import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#141414] px-6 text-center text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(229,9,20,0.22),_transparent_60%)]"
      />
      <div className="relative">
        <p className="font-display text-sm tracking-[0.3em] text-red-600">ERROR 404</p>
        <h1 className="mt-4 font-display text-6xl leading-[0.95] tracking-wide text-balance sm:text-8xl">
          Title not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-gray-400 text-pretty">
          The title you are looking for is not in this catalogue.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded bg-red-600 px-6 py-2.5 font-semibold transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-red-700 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
