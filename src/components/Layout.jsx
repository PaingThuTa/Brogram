export default function Layout(props){
    const {children} = props
    const header = (<header> 
        <h1 className="text-gradient">BroGram</h1>
        <p><strong>The 30 Simple Workouts Program</strong></p>
    </header>

    )
    const footer = (<footer> 
        <p>Built by <a target="_blank" href="https://github.com/paingthuta">Paing Thu Ta</a></p>
        <p>Styled with <a target="_blank" href="https://fantacss.smoljames.com/">FantaCSS</a></p>
    </footer>

    )
    return (
        <>
        {header}
        {children}
        {footer}
        </>
    )
}