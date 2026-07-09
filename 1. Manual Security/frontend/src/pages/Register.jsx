import { useState } from "react"
import { Link } from "react-router"
import { register } from "../service/AuthService"

function Register() {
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

	const handleRegister = async (event) => {
		event.preventDefault()
        try {

            if (userData.password !== userData.confirmPassword) {
                alert("Passwords do not match!");
                return;
            }
            console.log(userData.name, userData.email, userData.password, userData.confirmPassword);
			const response = await register(userData);
            return response.data;
            
        } catch (error) {
            throw error;
        }
	}

	return (
		<main className="auth-page">
			<section className="auth-card auth-card-wide">
				<p className="auth-eyebrow">Spring Security</p>
				<h1>Register</h1>
				<p className="auth-text">Create your account with the details below.</p>

				<form className="auth-form" onSubmit={handleRegister}>
					<label className="auth-field">
						<span>Name</span>
						<input
							type="text"
							name="name"
							placeholder="Your name"
							value={userData.name}
							onChange={handleUserData}
						/>
					</label>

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
							placeholder="Create a password"
							value={userData.password}
							onChange={handleUserData}
						/>
					</label>

					<label className="auth-field">
						<span>Confirm Password</span>
						<input
							type="password"
							name="confirmPassword"
							placeholder="Confirm your password"
							value={userData.confirmPassword}
							onChange={handleUserData}
						/>
					</label>

					<button className="auth-submit" type="submit">
						Register
					</button>
				</form>

				<p className="auth-switch">
					Already have an account? <Link to="/login">Login</Link>
				</p>
			</section>
		</main>
	)
}

export default Register
