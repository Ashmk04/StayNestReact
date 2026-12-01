// red error box shown above forms
function Errors({ errorMessages }) {
    if (!errorMessages || errorMessages.length === 0) {
        return null
    }

    return (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <ul className="list-inside list-disc space-y-1 text-sm font-medium text-red-600">
                {errorMessages.map((error, index) => (
                    <li key={index}>{error}</li>
                ))}
            </ul>
        </div>
    )
}

export default Errors
