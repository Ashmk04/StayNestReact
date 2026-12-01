import { Link } from "react-router-dom"

function NotFound() {
    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">

            <div className="text-center">

                <h1 className="text-7xl font-bold text-rose-500 sm:text-8xl">
                    404
                </h1>

                <h2 className="mt-4 text-2xl font-bold text-gray-800 sm:text-3xl">
                    Page not found
                </h2>

                <p className="mb-8 mt-3 text-gray-500">
                    Sorry, we couldn't find the page you're looking for.
                </p>

                <Link
                    to="/"
                    className="inline-block rounded-xl bg-rose-500 px-6 py-3
                           font-semibold text-white shadow-md transition duration-200 hover:bg-rose-600"
                >
                    Go back home
                </Link>

            </div>

        </div>
    )
}

export default NotFound
