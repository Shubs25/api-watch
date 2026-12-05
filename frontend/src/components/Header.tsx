type HeaderProps = {
    onAddEndpoint: () => void
}

function Header({ onAddEndpoint }: HeaderProps) {
    return (
        <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8">
            <div>
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">
                        API<span className="text-emerald-400">Watch</span>
                    </h1>
                </div>
            </div>

            <button
                onClick={onAddEndpoint}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium px-4 py-2 rounded-lg transition-colors"
            >
                + Add Endpoint
            </button>
        </header>
    )
}

export default Header