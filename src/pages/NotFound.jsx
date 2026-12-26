import { useEffect, useState } from "react";
import { Link, useNavigate, Navigate } from "react-router";

function NotFound() {
  const [ isLogin, setIsLogin]  = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/home");
    }, 10000);
  }, []);
  const goToHome = () => {
    navigate("/home", { replace: true });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-12 text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-indigo-400/20 bg-indigo-500/10 shadow-lg shadow-indigo-500/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-10 w-10 text-indigo-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.451.999-1.451 1.826v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
            />
          </svg>
        </div>

        {/* Error Code */}
        <h1 className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-8xl font-black tracking-tighter text-transparent sm:text-9xl">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Oops! Page not found
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
          The page you're looking for seems to have taken a wrong turn. It may
          have been moved, deleted, or never existed.
        </p>

        {/* Action Button */}
        <Link
          to="/home"
          className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-indigo-500/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m2.25 12 8.954-8.955c.44-.44 1.152-.44 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125h4.125v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"
            />
          </svg>
          Back to Homepage
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
        <button
          type="button"
          className="border border-amber-300 rounded-4xl p-2.5 ml-5  cursor-pointer"
          onClick={goToHome}
        >
          بازگشت
        </button>
        {!isLogin && <Navigate to={"/home"} />}
        {/* Footer */}
        <p className="mt-12 text-xs text-slate-600">
          Don't worry, let's get you back on track.
        </p>
      </div>
    </main>
  );
}

export default NotFound;
