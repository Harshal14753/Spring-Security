import { Link } from "react-router"

function Home() {
	return (
		<main className="home-page">
			<section className="home-card">
				<p className="home-eyebrow">Spring Security</p>
				<h1>Welcome</h1>
				<p className="home-text">
					Choose an option below to continue.
				</p>

				<div className="home-actions">
					<Link className="home-button home-button-primary" to="/login">
						Login
					</Link>
					<Link className="home-button home-button-secondary" to="/register">
						Register
					</Link>
				</div>
			</section>
		</main>
	)
}

export default Home
