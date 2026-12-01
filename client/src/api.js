// One small function used by every page to talk to the Express backend.
// Example: const data = await api("/StayNestHomes")
export async function api(url, options) {
    const response = await fetch("/api" + url, options)
    const type = response.headers.get("content-type") || ""

    // normal case: the backend sends JSON
    if (type.includes("application/json")) {
        return response.json()
    }

    // the backend sent a plain message or error page (example: "Home not found"),
    // so show it on the screen
    document.title = ""
    document.body.className = ""
    document.body.innerHTML = await response.text()
    window.onpopstate = () => window.location.reload()
    return {}
}
