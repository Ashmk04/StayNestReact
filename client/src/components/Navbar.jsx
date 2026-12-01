import { Link } from "react-router-dom"
import { api } from "../api"

const guestLinks = [
    { to: "/StayNestHomes", page: "Homes", text: "Explore Homes" },
    { to: "/my-bookings", page: "Bookings", text: "My Bookings" },
    { to: "/favHomes", page: "Favourite", text: "Favourites" }
]

const hostLinks = [
    { to: "/add-home", page: "add-home", text: "List Your Home" },
    { to: "/listedHomes", page: "listedHomes", text: "My Listings" }
]

const loggedOutLinks = [
    { to: "/signup", page: "signup", text: "SignUp" },
    { to: "/login", page: "login", text: "Login" }
]

function Navbar({ user, currentPage }) {
    let links = loggedOutLinks
    if (user) {
        links = user.userType === "guest" ? guestLinks : hostLinks
    }

    async function handleLogout(event) {
        event.preventDefault()
        const data = await api("/logout", { method: "POST" })
        if (data.redirect) {
            // full reload so the whole app forgets the old user
            window.location.href = data.redirect
        }
    }

    // highlight the link of the current page
    function activeClass(page) {
        return currentPage === page ? "bg-white text-rose-600" : "text-white/90 hover:bg-white/10 hover:text-white"
    }

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-rose-500 shadow-md">
            <input type="checkbox" id="nav-toggle" className="peer hidden" />

            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">

                <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
                    StayNest
                </Link>

                {/* desktop menu */}
                <ul className="hidden items-center gap-1 md:flex">
                    {links.map((link) => (
                        <li key={link.to}>
                            <Link to={link.to} className={`block rounded-full px-3 py-1.5 text-sm font-semibold transition ${activeClass(link.page)}`}>
                                {link.text}
                            </Link>
                        </li>
                    ))}

                    {user && (
                        <li>
                            <form onSubmit={handleLogout}>
                                <button type="submit" className="cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-white">
                                    Logout
                                </button>
                            </form>
                        </li>
                    )}
                </ul>

                <label htmlFor="nav-toggle" className="cursor-pointer rounded-md p-2 text-white md:hidden" aria-label="Toggle menu">
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </label>

            </div>

            {/* mobile menu */}
            <ul className="hidden flex-col gap-1 bg-rose-500 px-4 pb-4 peer-checked:flex md:hidden">
                {links.map((link) => (
                    <li key={link.to}>
                        <Link to={link.to} className={`block rounded-lg px-3 py-2 text-sm font-semibold transition ${activeClass(link.page)}`}>
                            {link.text}
                        </Link>
                    </li>
                ))}

                {user && (
                    <li>
                        <form onSubmit={handleLogout}>
                            <button type="submit" className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-white">
                                Logout
                            </button>
                        </form>
                    </li>
                )}
            </ul>

        </header>
    )
}

export default Navbar
