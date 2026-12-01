import { useEffect } from "react"
import Navbar from "./Navbar"

// common part of every page: browser tab title + navbar + page content
function Page({ title, currentPage, user, children }) {
    useEffect(() => {
        document.title = title
    }, [title])

    return (
        <>
            <Navbar user={user} currentPage={currentPage} />
            {children}
        </>
    )
}

export default Page
