import { useState } from "react"
import { Link } from "react-router"
import { login } from "../service/AuthService"

function Login() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
	confirmPassword: "",
  })

  function handleUserData(event) {
    const { name, value } = event.target
    setUserData((currentUserData) => ({
      ...currentUserData,
      [name]: value,
    }))
  }

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
				const response = await login(userData);
                console.log("Login successful:", response);
        return response.data;
    } catch (error) {
        throw error;
    }
  }

	return (
		<main className="auth-page">
			<section className="auth-card auth-card-wide">
				<p className="auth-eyebrow">Spring Security</p>
				<h1>Login</h1>
				<p className="auth-text">Enter your credentials to continue.</p>

				<form className="auth-form" onSubmit={handleLogin}>
					<label className="auth-field">
						<span>Email</span>
						<input
							type="email"
							name="email"
							placeholder="you@example.com"
							value={userData.email}
							onChange={handleUserData}
						/>
					</label>

					<label className="auth-field">
						<span>Password</span>
						<input
							type="password"
							name="password"
							placeholder="Enter your password"
							value={userData.password}
							onChange={handleUserData}
						/>
					</label>

					<button className="auth-submit" type="submit">
						Login
					</button>
				</form>

				<p className="auth-switch">
					Don’t have an account? <Link to="/register">Register</Link>
				</p>
			</section>
		</main>
	)
}

export default Login
