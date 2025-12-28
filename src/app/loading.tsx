export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100 dark:from-purple-900 dark:via-pink-900 dark:to-indigo-900">
      <div className="container mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-2">✨ Task Tracker ✨</h1>
          <p className="text-gray-600 dark:text-gray-300">Loading your magical tasks...</p>
        </div>
        <div className="mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-pink-200 dark:border-purple-700">
            <div className="flex flex-wrap gap-4">
              <div className="grow h-12 bg-gradient-to-r from-pink-200 to-purple-200 dark:from-purple-700 dark:to-pink-700 rounded-xl animate-pulse"></div>
              <div className="w-32 h-12 bg-gradient-to-r from-pink-200 to-purple-200 dark:from-purple-700 dark:to-pink-700 rounded-xl animate-pulse"></div>
              <div className="w-32 h-12 bg-gradient-to-r from-pink-200 to-purple-200 dark:from-purple-700 dark:to-pink-700 rounded-xl animate-pulse"></div>
              <div className="w-24 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gradient-to-r from-pink-200 to-purple-300 dark:from-purple-800 dark:to-pink-800 p-1 rounded-2xl animate-pulse">
              <div className="bg-white/90 dark:bg-gray-800/90 p-4 rounded-xl h-20"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
