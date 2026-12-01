import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "../../api"
import Errors from "../../components/Errors"

const emptyForm = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "guest",
    terms: false
}

function Signup() {
    const navigate = useNavigate()
    const [form, setForm] = useState(emptyForm)
    const [errorMessages, setErrorMessages] = useState([])

    // one function updates whichever input was changed
    function handleChange(event) {
        const { name, value, type, checked } = event.target
        setForm({ ...form, [name]: type === "checkbox" ? checked : value })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        const data = await api("/signup", {
            method: "POST",
            body: new URLSearchParams(new FormData(event.target))
        })

        if (data.redirect) {
            navigate(data.redirect)
            return
        }

        // keep only the names, clear everything else
        setErrorMessages(data.errorMessages)
        setForm({
            ...emptyForm,
            firstName: data.oldInput?.firstName || "",
            lastName: data.oldInput?.lastName || ""
        })
        window.scrollTo(0, 0)
    }

    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">

            <div className="w-full max-w-md rounded-2xl bg-white px-6 py-8 shadow-lg sm:px-8 sm:py-10">

                <h1 className="mb-6 text-center text-3xl font-bold text-rose-500">
                    Sign Up
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <Errors errorMessages={errorMessages} />

                    <input
                        type="text" name="firstName" placeholder="Enter your first name"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="text"
                        name="lastName"
                        placeholder="Enter your last name"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />

                    <div className="pt-1">
                        <p className="mb-2 font-semibold text-gray-800">
                            User type
                        </p>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">

                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    name="userType"
                                    value="guest"
                                    checked={form.userType === "guest"}
                                    onChange={handleChange}
                                    className="h-4 w-4 accent-rose-500"
                                />
                                <span className="text-gray-700">Guest</span>
                            </label>

                            <label className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="radio"
                                    name="userType"
                                    value="host"
                                    checked={form.userType === "host"}
                                    onChange={handleChange}
                                    className="h-4 w-4 accent-rose-500"
                                />
                                <span className="text-gray-700">Host</span>
                            </label>

                        </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-2 pt-1">
                        <input type="checkbox" name="terms" id="terms" checked={form.terms} onChange={handleChange} required className="mt-0.5 accent-rose-500" />

                        <span className="text-sm text-gray-700">
                            I agree to the terms and conditions.
                        </span>
                    </label>

                    <button type="submit" className="w-full cursor-pointer rounded-xl bg-rose-500 py-3
                           font-semibold text-white transition duration-200 hover:bg-rose-600">
                        Sign Up
                    </button>

                </form>

                <p className="mt-5 text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-rose-500 hover:underline">
                        Login
                    </Link>
                </p>

            </div>

        </div>
    )
}

export default Signup
