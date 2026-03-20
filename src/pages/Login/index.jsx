import {useState} from "react"
import {useNavigate} from "react-router-dom"
import "./index.css"

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(false)

  const navigate = useNavigate()

  const submitForm = (e) => {
    e.preventDefault()

    if (username === "admin" && password === "admin") {
      navigate("/home")
    } else {
      setError(true)
    }
  }

  return (
    <div className="login-bg">

      <form className="login-card" onSubmit={submitForm}>

        <h2 className="logo">NxtMart</h2>

        <label>Username</label>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <label>Password</label>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <div className="checkbox">

          <input
            type="checkbox"
            onChange={()=>setShowPassword(!showPassword)}
          />

          <span>Show Password</span>

        </div>

        <button type="submit">Login</button>

        {error && (
          <p className="error">
            Invalid username or password
          </p>
        )}

      </form>

    </div>
  )
}

export default Login