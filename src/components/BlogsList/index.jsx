import {Component} from "react"
import { CircularProgress } from "react-loader-spinner"
import BlogData from "../BlogData"
import Cookie from "js-cookie"
import {Navigate} from "react-router-dom"
import withRouter from "../WithRouter"

class BlogsList extends Component{
    state={isLoading : true, userDetails:[]}

    componentDidMount(){
        this.getTheDate()
    }

    getTheDate= async ()=>{
        const response= await fetch('https://apis.ccbp.in/blogs')
        const result = await response.json()
        const filterData = result.map(eachItem => (
            {
                id : eachItem.id,
                author : eachItem.author,
                avatarUrl : eachItem.avatar_url,
                imageUrl : eachItem.image_url,
                title : eachItem.title,
                topic : eachItem.topic

            }
        ))
        this.setState({userDetails: filterData, isLoading : false})
    }

    removeTheCookie = () => {
        Cookie.remove("token")
        this.props.navigate("/login")
    }

    render(){

        const {isLoading , userDetails} = this.state
        console.log(userDetails)
        const token = Cookie .get("token")
        if (token === undefined){
            return <Navigate to="/login" />
        }
        return(
            <div style={{display:"flex",justifyContent:"center",width:"100vw"}}>
                {isLoading ? <CircularProgress /> : (
                    <div style={{display:"flex",flexDirection:"column",alignItems:"center", width : "100vw", padding:"20px"}}>
                        {userDetails.map(eachItem => (
                            <BlogData user={eachItem} key={eachItem.id} />
                        ))}
                    </div>
                )}
                <button onClick={this.removeTheCookie}>Logout</button>
            </div>

        )
    }

}

export default withRouter(BlogsList)