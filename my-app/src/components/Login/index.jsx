import Header from '../Header'
const Login = () => {
    const handleLogin = (e) => {
        e.preventDefault()  
    }
  return (
    <div className="login">
        <Header />
        <h2>Login</h2>
        <form onsubmit="handleLogin">
            <div className="form-group">
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" required />
            </div>
            <div className="form-group">    
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required />
            </div>  
            <button type="submit">Login</button>
        </form>
    </div>
  )
}
export default Login