import { Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
    const title = "FUDIee   ";
    const navigate = useNavigate();
    const [isLoggedIn,setIsLoggedIn] = useState(false);
    const style = {
        
        navBar : {
            color: 'black',
            fontWeight: 'bold',
            fontFamily: 'Georgia',
            backgroundColor: '#f97316',
            width : "100vw",
            height : "10vh",
        },
        nav : {
            paddingLeft: "5%",
            paddingRight: "5%"
        },
        menu : {
            cursor: 'pointer',
            display: "flex",
            justifyContent: "end",
            alignItems: "start",
            width : "100vw",
            gap: "5%"
        }


    }

    const searchClick =()=> {
        navigate("/search");
    }

    function cartClick () {

    }

    function loginClick () {
        navigate("/login");
    }


    return (
        <>
            <div className="navBar" style={style.navBar}>
                <div className="nav" style={style.nav}>
                        <h2>{title}</h2>
                        <div style={style.menu}>
                            <span onClick={searchClick}>Search</span>
                            <span onClick={cartClick}>Cart</span>
                            <span onClick={loginClick}>Login</span>
                            {isLoggedIn && (<span style={style.image}><img src="" alt="proflePicture"/></span>)}
                        </div>
                </div>
                
            </div>
        </>
    )

}

export default Navbar;