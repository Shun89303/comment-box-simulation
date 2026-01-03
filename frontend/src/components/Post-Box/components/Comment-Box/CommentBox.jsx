import { useState, useEffect } from 'react';
import CommentInputBox from './components/CommentInputBox.jsx';
import CommentDisplayBox from './components/Comment-Display-Box/CommentDisplayBox.jsx'; 
export default function CommentBox() {
    const [ comments, setComments ] = useState([]);

    const addComment = (text) => {
        fetch('http://localhost:3000/comments/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ desc: text })
        })
        .then(response => response.json())
        .then(data => {
            setComments([ ...comments, data ])
        })
        .catch(error => console.error(error))
    }

    useEffect(() => {
        fetch('http://localhost:3000/')
        .then(response => response.json())
        .then(data => setComments(data))
        .catch(error => console.error(error))
    }, [comments])

    return (
        <div className='comment-box'>

                {/* COMMENT INPUT BOX */}
                <CommentInputBox onAddComment = { addComment }/>

                {/* COMMENT DISPLAY BOX */}
                <CommentDisplayBox comments = { comments } />
                
        </div>
    )
}