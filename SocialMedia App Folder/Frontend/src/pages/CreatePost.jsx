import React from 'react';
import { useState, useEffect } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";



const CreatePost = () => {

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    axios.post('http://localhost:3000/create-post', formData)
      .then((res) => {
        // console.log(res);
        // alert("Post Created Successfully!");
        e.target.reset();

        navigate("/feed");

      })
      .catch((err) => {
        console.error(err);
        alert("Error creating post!");
      })

  }

  return (
    <section className="create-post-section">

      <div className="create-post-area">
        <form onSubmit={handleSubmit} className="create-post-form">
          <input type="file" placeholder="Upload Image" name="image" accept="image/*" className="post-input-field create-post-image-input" />

          <input type="text" placeholder="Enter caption" name="caption" className="post-input-field create-post-caption-input" />

          <button type="submit" className="create-post-submit-button">Submit</button>
        </form>
      </div>

    </section>
  )
}

export default CreatePost

