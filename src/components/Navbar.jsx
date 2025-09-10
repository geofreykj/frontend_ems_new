export default function Navbar(){
    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className = "container-fluid">
                {/* leftside website title */}
                <a className="navbar-brand" href="#">EMS Website</a>
                {/* rightside website title */}
                <div>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-items">
                            <a className="nav-link active" href="#">Home</a>
                        </li>
                    </ul>
                </div>
            </div>

        </nav>
    );
}