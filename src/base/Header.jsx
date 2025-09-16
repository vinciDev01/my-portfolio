const Header = ()=>{
    return (
        <div className="container" id="mainHeader">
            <header>
                <a href="index.html">
                    <img className="logo" src="/src/assets/images/svg/logo.svg" alt="logo"/>
                </a>
                <div className="aryaBtn-toggle-main mt-0">
                    <a href="#contact" className="aryaBtn hire-me-btn">
                        Hire Me <img src="/src/assets/images/svg/hireMe-svg.svg" alt="hireMe-svg"/>
                    </a>
                    <button id="menu-toggle" className="menu-toggle-button">
                        <span className="hamburger" id="hamburger-1">
                            <span className="line"></span>
                            <span className="line"></span>
                            <span className="line"></span>
                        </span>
                    </button>
                </div>
            </header>
        </div>
    );
}

export default Header;