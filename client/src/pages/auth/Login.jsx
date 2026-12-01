import { useState } from "react"
import { Link } from "react-router-dom"
import { api } from "../../api"
import Errors from "../../components/Errors"

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMessages, setErrorMessages] = useState([])

    async function handleSubmit(event) {
        event.preventDefault()

        const data = await api("/login", {
            method: "POST",
            body: new URLSearchParams({ email, password })
        })

        if (data.redirect) {
            // full reload so the navbar shows the logged in user
            window.location.href = data.redirect
            return
        }

        setErrorMessages(data.errorMessages)
        setPassword("")
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">

            <div className="w-full max-w-md rounded-2xl bg-white px-6 py-8 shadow-lg sm:px-8 sm:py-10">

                <h1 className="mb-6 text-center text-3xl font-bold text-rose-500">
                    Login
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <Errors errorMessages={errorMessages} />

                    <input
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        name="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3
                               focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-xl bg-rose-500 py-3
                               font-semibold text-white transition duration-200 hover:bg-rose-600">
                        Login
                    </button>

                </form>

                <p className="mt-5 text-center text-sm text-gray-500">
                    Don't have an account?{" "}
                    <Link to="/signup" className="font-semibold text-rose-500 hover:underline">
                        Sign Up
                    </Link>
                </p>

            </div>

        </div>
    )
}

export default Login
