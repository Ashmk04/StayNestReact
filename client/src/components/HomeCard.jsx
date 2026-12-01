// one home card. The buttons are passed in as "children"
// because every page shows different buttons.
function HomeCard({ home, children }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <img src={home.image} alt={home.houseName} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow">
                    ⭐ {home.rating}
                </span>
            </div>

            <div className="flex flex-1 flex-col gap-1.5 p-4">
                <h2 className="truncate text-lg font-bold text-gray-900">
                    {home.houseName}
                </h2>
                <p className="truncate text-sm text-gray-500">
                    📍 {home.location}
                </p>
                <p className="truncate text-sm text-gray-500">
                    ☎️ {home.contact}
                </p>

                <p className="mt-1 text-lg font-bold text-gray-900">
                    🏷️ {home.price} <span className="text-sm font-normal text-gray-500">/ night</span>
                </p>

                <div className="mt-3 flex items-center gap-2">
                    {children}
                </div>
            </div>

        </article>
    )
}

export default HomeCard
