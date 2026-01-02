import { useState } from 'react';
import CommentInputBox from './components/CommentInputBox.jsx';
import CommentDisplayBox from './components/Comment-Display-Box/CommentDisplayBox.jsx'; 
export default function CommentBox() {
    const [ comments, setComments ] = useState([]);

    const addComment = (text) => {
        setComments(prev => [ ...prev, text ]);
    }

    return (
        <div className='comment-box'>

                {/* COMMENT INPUT BOX */}
                <CommentInputBox onAddComment = { addComment }/>

                {/* COMMENT DISPLAY BOX */}
                <CommentDisplayBox comments = { comments } />
                
        </div>
    )
}