import { useState, useEffect } from "react"
import { SignUpUser } from '../../model/SignUpUser'
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";

function SignUp() {

    const [onHover, setOnHover] = useState(false);
    const [signUpUser, setSignUpUser] = useState(SignUpUser);
    const [passwordCheck, setPasswordCheck] = useState("");
    const [loginOnHover, setLoginOnHover] = useState(false);
    const navigate = useNavigate();
    const auth = useAuth();

    useEffect = () => {
        // setSignUpUser();
    }

    const signUpStyles = {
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
            margin : "5% 5%"
        },
        signUpButton :{
            color: loginOnHover? "#f97316" : "black",
            cursor: "pointer",
            
        }
        
    }
    const passwordCheckFunction = (e) => {
        setPasswordCheck(e.target.value);
    }

    const formChange = (e) => {
        const {name,value} = e.target;
        
        setSignUpUser (prev => ({
            ...prev,
            [name] : value || ""
        }))
    }

    const submitForm = (e) =>{
        e.preventDefault();
        auth.signup(signUpUser);
        console.log(signUpUser);
    }

    const navigateToLogIn = () => {
        navigate("/login");
    }


    return (
        <div style={signUpStyles.body}>
            <div className="signUpCard" style={signUpStyles.loginCard}>
                <div style={signUpStyles.welcomeTitle}>    
                    <h3 >Join FUDIEE!</h3>
                </div>
                <div style={signUpStyles.welcomeTitle}>
                    <h5 >Experience the best food delivery in your city. </h5>
                </div>
                <br></br>
                <form onSubmit={submitForm}>
                    <div style={signUpStyles.fields}>
                        <div className="form-floating mb-3">
                            <input type="text" className="form-control" id="floatingFirstName" placeholder="First Name" 
                            onChange={formChange} name="firstName" value={signUpUser.firstName || ""}/>
                            <label htmlFor="floatingFirstName">First Name</label>
                        </div>
                        <div className="form-floating mb-3">
                            <input type="text" className="form-control" id="floatingLastName" placeholder="Last Name" 
                            onChange={formChange} name="lastName" value={signUpUser.lastName || ""}/>
                            <label htmlFor="floatingLastName">Last Name</label>
                        </div>
                        <div className="form-floating mb-3">
                            <input type="email" className="form-control" id="floatingEmail" placeholder="name@example.com" 
                            onChange={formChange} name="email" value={signUpUser.email || ""}/>
                            <label htmlFor="floatingEmail">Email address</label>
                        </div>
                        
                        <div className="form-floating mb-3">
                            <input type="password" className="form-control" id="floatingPassword" placeholder="Password" 
                            onChange={formChange} name="password" value={signUpUser.password || ""}/>
                            <label htmlFor="floatingPassword">Password</label>
                        </div>
                        <div className="form-floating mb-3">
                            <input type="password" className="form-control" id="floatingRePassword" placeholder="Password" 
                            onChange={e=>passwordCheckFunction(e)} name="passWordCheck" value={passwordCheck || ""}/>
                            <label htmlFor="floatingRePassword">Re-Enter Password</label>
                        </div>
                    </div>
                    <div className="col-12">
                        <button className="btn" type="submit" style ={signUpStyles.submit} 
                        onMouseEnter ={()=>setOnHover(true)} onMouseLeave = {()=>setOnHover(false)}><h6>Sign Up</h6></button>
                    </div>
                </form>
                <div className="signUp" style={signUpStyles.welcomeTitle}>
                    <span>Already have an Account? <a style={signUpStyles.signUpButton} 
                    onMouseEnter={() => setLoginOnHover(true)} onMouseLeave={() => setLoginOnHover(false)} 
                    onClick={navigateToLogIn}>Login</a> Here</span>
                </div>


            </div>
        </div>
    )
}

export default SignUp;