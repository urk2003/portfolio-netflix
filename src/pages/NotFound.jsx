import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#141414] px-6 text-center text-white">
      <h1 className="font-display text-5xl tracking-wide sm:text-7xl">Title not found</h1>
      <p className="mt-4 max-w-md text-gray-400">
        The title you are looking for is not in this catalogue.
      </p>
      <Link
        to="/"
        className="mt-8 rounded bg-red-600 px-6 py-2 font-semibold hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Go home
      </Link>
    </div>
  );
}

export default NotFound;
