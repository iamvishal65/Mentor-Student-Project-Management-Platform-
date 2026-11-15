
import React from "react";

const MyProjectStructure = ({ handleClick, githubConnected }) => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <section className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                My Projects
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                View and manage projects connected to your account.
              </p>
            </div>

            {/* Only show Connect GitHub when NOT connected */}
            {!githubConnected && (
              <button
                onClick={handleClick}
                className="rounded-md bg-gray-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-900"
              >
                Connect GitHub
              </button>
            )}
          </div>
        </section>

        {/* Main Content */}
        <section className="flex min-h-[60vh] items-center justify-center">
          {githubConnected ? (
            /* GitHub Connected */
            <div className="text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-semibold text-gray-800">
                GitHub Connected
              </h2>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                Your GitHub account is connected. Browse your repositories
                and import a project.
              </p>

              <a
                href="/repos"
                className="mt-6 inline-block rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Browse Repositories
              </a>
            </div>
          ) : (
            /* GitHub Not Connected */
            <div className="text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="h-8 w-8 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m0-8v2"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-semibold text-gray-800">
                Connect GitHub
              </h2>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                Connect your GitHub account to browse your repositories
                and import projects.
              </p>

              <button
                onClick={handleClick}
                className="mt-6 rounded-md bg-gray-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-900"
              >
                Connect GitHub
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default MyProjectStructure;



