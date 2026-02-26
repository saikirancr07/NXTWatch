
import {Component} from "react"
import {useParams} from "react-router-dom"

import { CircularProgress } from "react-loader-spinner"
import "./index.css"


class BlogItemDetails extends Component{
    state={isLoading : true,user:{}}

    

    componentDidMount(){
        this.fetchingTheData()
    }

    fetchingTheData=async ()=>{
        const {id} = this.props.params
        const response= await fetch(`https://apis.ccbp.in/blogs/${id}`)
        const result =await response.json()
        console.log(result)
        const filterResult={
            author : result.author,
            imageUrl : result.image_url,
            avatarUrl : result.avatar_url,
            content : result.content,
            topic : result.topic,
            title : result.title
        }
        this.setState({user : filterResult, isLoading:false})
    }

    renderTheComponent=()=>{
        const {user} = this.state
        const { author,imageUrl,avatarUrl,content,title} = user
        return(
            <div className="top-container">
                <p>{title}</p>
                <div>
                    <img src={avatarUrl} alt="failed" className="avatar"/>
                    <p>{author}</p>
                </div>
                <img src={imageUrl} alt="failed" className="image"/>
                <p>{content}</p>
            </div>

        )
    }

    render(){
        const {isLoading} = this.state
        const {id} = this.props.params
        console.log(id)
        return(
            <div className="bg-container">
                {isLoading ? (<CircularProgress />) : (this.renderTheComponent())}

            </div>

        )
    }
}

function BlogItemDetailsWrapper(){
    const params=useParams()
    return <BlogItemDetails params={params} />
}


export default BlogItemDetailsWrapper