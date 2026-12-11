import { useState } from "react";
import { Link } from "react-router-dom";

export const Header = () => {
    const [theme, setTheme] = useState("light");

    const mode = () => {
        document.body.classList.toggle("dark-mode");
        if (theme == "light") {

            setTheme("dark")
        }
        else {
            setTheme("light")
        }
    };

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid d-flex align-items-center">

                {/* Logo - START */}
                <div className="logo d-flex align-items-center">
                    <i className="fa-solid fa-bag-shopping brand"></i>
                    <h2 className="mb-0">Shopcart</h2>
                </div>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">


                    {/* Nav - CENTER */}
                    <ul className="list d-flex align-items-center gap-4 mb-0 mx-auto navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <i className="fa-regular fa-house"></i>
                            <br />
                            Home
                        </li>

                        <li className="nav-item">
                            <i className="fa-solid fa-circle-info"></i>
                            <br />
                            About us
                        </li>

                        <li className="nav-item ">
                           <Link className="text-decoration-none text-black" to="/contact" > <i className="fa-solid fa-circle-user"></i>
                            <br />
                            contact us</Link>
                        </li>
                    </ul>

                    {/* Form / Buttons - RIGHT */}
                    <div className="action d-flex align-items-center gap-2">
                        <button className="navbtn">
                            Sign up
                        </button>

                        <button id="mode" onClick={mode}>
                            {theme === "light" ? (
                                <i className="fa-regular fa-moon"></i>
                            ) : (
                                <i className="fa-regular fa-sun"></i>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>



    );
};
