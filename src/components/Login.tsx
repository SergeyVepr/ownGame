import {NavLink} from "react-router";

const Login = () => {
    return (
        <div>
            <label >Login
                <input type="text" placeholder={"Your name"}/>
            </label>
            <label >Password
                <input type="password" placeholder={"Your password"}/>
            </label>
            <NavLink to='/game'>Login
                <button>Sing In</button>
            </NavLink>

        </div>
    )
}

export default Login;