import {Link} from "react-router-dom"

import "./index.css"

const BlogData = (props) =>{
    const {user} = props
    const {imageUrl,topic,title,avatarUrl,author,id}= user
    return(
        <div className="container">
            <Link to={`/user/${id}`} className="link-container">
                <img src={imageUrl} className="image" alt="image"/>
                <div className="right-container">
                    <p>{topic}</p>
                    <p>{title}</p>
                    <div className="author-container">
                        <img src={avatarUrl} className="avatar" alt="avatar"/>
                        <p>{author}</p>
                    </div>
                </div>
            </Link>
        </div>

    )
}

export default BlogData