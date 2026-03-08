import { useState } from "react";

const database = {
    email: "test@gmail.com",
    password: "12345",
};

function Demo1() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (email !== database.email) {
            alert("Email not found");
            return;
        }

        if (password !== database.password) {
            alert("Incorrect Password");
            return;
        }

        setIsLoggedIn(true);
    };

    return (
        <>
            {isLoggedIn ? (
                <div className="login">
                    <h2>Login Successful</h2>
                </div>
            ) : (
                <div className="login">
                    <h1>Login</h1>

                    <form onSubmit={handleSubmit}>
                        <label>Login ID</label>
                        <input
                            type="email"
                            placeholder="Enter Your Mail ID"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter Your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit">Login</button>
                    </form>
                </div>
            )}

            <div className="signup">
                New User <a href="/signup">Signup</a>
            </div>
        </>
    );
}

export default Demo1;
