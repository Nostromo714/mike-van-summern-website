
function Navigation() {
    return(
        <nav>
            <div className="flex">
                <div>
                <h1 className="text-3xl font-bold text-amber-400 p-12">Mike vanSummern</h1>
                </div>
                <div> 
                    {/* Navigation list item styles are defined in index.css */}
                    <ul className="flex text-3xl font-bold text-amber-400">
                        <li>Home</li>
                        <li>Roots</li>
                        <li>Music</li>
                        <li>Live</li>
                        <li>Media</li>
                        <li>Contact</li>
                    </ul>
                </div>
                
            </div>

        </nav>
    )
}

export default Navigation;