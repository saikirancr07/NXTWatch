
import {Component} from "react"
import withRouter from "../WithRouter"
import Cookie from "js-cookie"
import {Navigate} from "react-router-dom"


class Login extends Component{
    state={username : "", password : ""}

    onSubmitSuccess=(token)=>{
        console.log(token)
        Cookie.set("token",token,{expires : 30})
        this.props.navigate("/")
    }

    submitTheForm= async (event) =>{
        event.preventDefault()
        const {username,password} = this.state
        const userDetails={username,password}
        const options={
            method : "POST",
            body : JSON.stringify(userDetails)
        }

        const response = await fetch('https://apis.ccbp.in/login', options)
        const data = await response.json()

        if (response.ok===true){
            this.onSubmitSuccess(data.jwt_token)
        }else{
            console.log(data.error_msg)
        }

    }

    changeTheName=(event)=>{
        this.setState({username:event.target.value})
    }

    changeThePassword=(event)=>{
        this.setState({password:event.target.value})
    }

    render(){
        const {username,password} = this.state
        const token = Cookie.get("token")
        if (token !== undefined){
            return <Navigate to="/" />
        }
        return(
            <form onSubmit={this.submitTheForm}>
                <label htmlFor="username">name</label>
                <br/>
                <input type="text" id="username" value={username} onChange={this.changeTheName} />
                <br/>
                <label htmlFor="password">password</label>
                <br/>
                <input type="password" id="password" value={password} onChange={this.changeThePassword} />
                <br/>
                <button type="submit">login</button>
            </form>    

        )
    }
}

export default withRouter(Login)