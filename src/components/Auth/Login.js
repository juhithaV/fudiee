import { useState, useEffect } from "react"
import { LoginUser } from '../../model/LoginUser'
import { useNavigate } from "react-router-dom";
import { useAuth } from '../../context/AuthProvider'

function Login() {

    const [onHover, setOnHover] = useState(false);
    const [loginUser, setLoginUser] = useState(LoginUser);
    const [signUpOnHover, setSignUpOnHover] = useState(false);
    const [isFormValid,setIsFormValid] = useState(false);
    const auth = useAuth();

    useEffect = () => {
        //setLoginUser("","");
    }

    const navigate = useNavigate();

    const loginStyles = {
        body: {
            height: "100vh",
            backgroundColor: "#f9fafb",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"

            
        },
        loginCard : {
            width : "35rem",
            height: "auto",
            padding: "50px 15px 15px 10px",
            borderRadius: "10px",
            boxShadow: "2px 2px 10px 5px rgba(0, 0, 0, 0.2)",
            // border: "1px solid black"
        },
        welcomeTitle:{
            display: "flex",
            justifyContent: "center",
            color: "black",
        },
        fields : {
            
            paddingLeft: "20px",
            paddingRight: "20px",

        },
        submit :{   
            transform : onHover? "scale(1.01)" : "scale(1)",
            backgroundColor: "#f97316",
            width: "31vw",
            height: "8vh",
            margin : "5% 5%",
            // fontFamily: "Verdana",
        },
        signUpButton :{
            color: signUpOnHover? "#f97316" : "black",
            cursor: "pointer",
            
        }
        
    }

    const formChange = (e) => {
        const {name,value} = e.target;
        
        setLoginUser (prev => ({
            ...prev,
            [name] : value || ""
        }))
        if(loginUser.email && loginUser.password.length > 6) {
            setIsFormValid(true);
        }
    }

    const submitForm = (e) =>{
        e.preventDefault();
        auth.loginAction(loginUser);
        console.log(loginUser);
    }

    const navigateToSignUp = () => {
        navigate("/signup")
    }

    return (
        <div style={loginStyles.body}>
            <div className="loginCard" style={loginStyles.loginCard}>
                <div style={loginStyles.welcomeTitle}>    
                    <h3 >Welcome Back!</h3>
                </div>
                <div style={loginStyles.welcomeTitle}>
                    <h5 >Please enter your details to sign in.</h5>
                </div>
                <br></br>
                <form onSubmit={submitForm}>
                    <div style={loginStyles.fields}>
                        <div className="form-floating mb-3">
                            <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" 
                            onChange={formChange} name="email" value={loginUser.email || ""}/>
                            <label htmlFor="floatingInput">Email address</label>
                        </div>
                        <div className="form-floating">
                            <input type="password" className="form-control" id="floatingPassword" placeholder="Password" 
                            onChange={formChange} name="password" value={loginUser.password || ""}/>
                            <label htmlFor="floatingPassword">Password</label>
                        </div>
                    </div>
                    <div className="col-12">
                        <button className="btn" type="submit" style ={loginStyles.submit} 
                        disabled = {!isFormValid}
                        onMouseEnter ={()=>setOnHover(true)} onMouseLeave = {()=>setOnHover(false)}><h5>Submit</h5></button>
                    </div>
                </form>
                <div className="signUp" style={loginStyles.welcomeTitle}>
                    <span>Don't have an Account? <a style={loginStyles.signUpButton} 
                    onMouseEnter={() => setSignUpOnHover(true)} onMouseLeave={() => setSignUpOnHover(false)} 
                    onClick={navigateToSignUp}>SignUp</a> Here</span>
                </div>


            </div>
        </div>
    )
}

export default Login;