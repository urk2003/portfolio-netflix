import { Link, useParams } from "react-router-dom";

function CaseStudy() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-[#141414] px-6 py-24 text-white">
      <h1 className="font-display text-4xl tracking-wide">Case study: {id}</h1>
      <Link
        to="/"
        className="mt-6 inline-block text-red-500 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Back to home
      </Link>
    </div>
  );
}

export default CaseStudy;
