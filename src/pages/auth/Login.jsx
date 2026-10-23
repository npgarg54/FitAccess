import "../../assets/styles/pages/login.css";
import loginBack from "../../assets/images/loginBack.png";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
    const [role, setRole] = useState("user");
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();
        console.log({ role, userName });
    }

    const roles = [
        { id: "user", label: "User" },
        { id: "partner", label: "Partner" },
        { id: "admin", label: "Admin" },
    ];

    const alternateRoles = roles.filter((r) => r.id !== role);

    return (
        <main className="loginPage" style={{backgroundImage: `url(${loginBack})`}}>
            <div className="loginOverlay">
                <form className="loginCard" onSubmit={handleLogin}>
                    <h1>Welcome!</h1>
                    <p className="subtitle">
                        Logging in as <strong className="activeRoleTag">{role.toUpperCase()}</strong>
                    </p>
                    <label htmlFor="username" className="formLabel">
                        Username
                    </label>
                    <input id="username" type="text" placeholder="Enter your username" value={userName} onChange={(e) => {setUserName(e.target.value)}} autoComplete="username" required />
                    <label htmlFor="password" className="formLabel">
                        Password
                    </label>
                    <input id="password" type="password" placeholder="Enter your Password" value={password} onChange={(e) => {setPassword(e.target.value)}} autoComplete="current-password" required />

                    <div className="formButtons">
                        <Link to="/forgot-password" className="fgtBtn">
                            Forgot Password?
                        </Link>
                        <button type="submit" className="submitBtn">
                            Sign In
                        </button>
                    </div>
                    
                    <div className="alternateLogins">
                        <span>Switch to: </span>
                        {alternateRoles.map((r) => (
                            <button key={r.id} type="button" className="altRoleBtn" onClick={() => setRole(r.id)}>
                                {r.label}
                            </button>
                        ))}
                    </div>

                    <div className="registerSection">
                        <span>New to FitAccess?</span>

                        <Link to="/register" className="registerLink">
                            Create an account
                        </Link>
                    </div>
                </form>
            </div>
            
        </main>
    )
}

