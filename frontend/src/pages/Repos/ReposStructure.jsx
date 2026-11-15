
const ReposStructure = ({ repos, handleclick }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto w-full max-w-4xl">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Select a Repository
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Choose a GitHub repository to import.
          </p>
        </div>

        {/* Scrollable Repository Container */}
        <div className="h-[70vh] overflow-y-auto rounded-xl border border-gray-200 bg-white p-4">

          {repos?.length > 0 ? (
            <div className="space-y-3 pb-4">

              {repos.map((repo) => (
                <div
                  key={repo.fullName}
                  className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-blue-300"
                >
                  {/* Repository Info */}
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-gray-900">
                      {repo.name}
                    </h2>

                    <p className="mt-1 truncate text-sm text-gray-500">
                      {repo.fullName}
                    </p>

                    <span
                      className={`mt-2 inline-block rounded-full px-2 py-1 text-xs font-medium ${
                        repo.private
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {repo.private ? "Private" : "Public"}
                    </span>
                  </div>

                  {/* Import */}
                  <button
                    type="button"
                    onClick={() => handleclick(repo)}
                    className="shrink-0 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    Import
                  </button>
                </div>
              ))}

            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <h2 className="font-semibold text-gray-800">
                  No repositories found
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Connect your GitHub account to see your repositories.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ReposStructure;
