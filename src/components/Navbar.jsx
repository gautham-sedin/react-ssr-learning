import React from "react";

function Navbar() {
    console.log('Navbar rendered');

    return (
        <nav className="navbar">
            <h1>Course Explorer</h1>
            <button>Login</button>
        </nav>
    );
}

export default Navbar;