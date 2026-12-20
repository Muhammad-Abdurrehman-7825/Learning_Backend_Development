import React from 'react'
import { useState, useEffect } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';



const FeedPage = () => {

    const navigate = useNavigate();

    const [posts, setPosts] = useState([{
        _id: '23',
        image: "https://ik.imagekit.io/manisImageKitID/default-image.jpg?updatedAt=1797263584627",
        caption: 'This is a sample caption.',
        createdAt: '2023-10-01T12:00:00Z',
        updatedAt: '2023-10-01T12:00:00Z'
    }]);

    useEffect(() => {
        const fetchPosts = async () => {
            axios.get('http://localhost:3000/posts')
                .then((res) => {
                    // console.log(res.data);
                    var FetchedPosts = res.data.posts

                    // console.log("FetchedPosts:", FetchedPosts);
                    setPosts(FetchedPosts);
                })
        }

        fetchPosts();

    }, []);


    return (
        <section className="feed-section">
            

            <div className="feed-posts">
                {
                    posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post._id} className="feed-post">
                                <img src={post.image} alt="Post" className="feed-post-image" />
                                <p className="feed-post-caption">{post.caption}</p>
                                <p className="feed-post-timestamp">Posted at: {new Date(post.createdAt).toLocaleString()}</p>
                            </div>
                        ))
                    ) : (
                        <p>No posts available.</p>
                    )

                }
            </div>

        </section>

    )
}

export default FeedPage

