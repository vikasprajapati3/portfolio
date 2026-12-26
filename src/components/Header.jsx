export default function Header({ theme, onToggleTheme }) {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-xl transition-colors">
            <div className="max-w-container mx-auto px-6 h-20 flex items-center justify-between">

                <a
                    href="/#top"
                    className="text-xl md:text-2xl tracking-[-0.035em] hover:opacity-65 transition underline underline-offset-8"
                >
                    Vikas Prajapati
                </a>

                <nav className="hidden md:flex items-center gap-6">
                    <a
                        href="/#projects"
                        className="text-base text-ink relative after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-ink after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left"
                    >
                        Projects
                    </a>

                    <a
                        href="/resume.pdf"
                        className="text-base text-ink relative after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-ink after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left"
                    >
                        Resume
                    </a>

                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                        className="w-9 h-9 rounded-full border border-line text-ink hover:bg-ink hover:text-bg transition-colors"
                    >
                        <span aria-hidden="true">
                            {theme === 'dark' ? '☼' : '◐'}
                        </span>
                    </button>
                </nav>

            </div>
        </header>
    )
}
