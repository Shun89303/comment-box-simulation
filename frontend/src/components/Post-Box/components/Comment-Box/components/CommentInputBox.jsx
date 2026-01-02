import { useState } from 'react';
export default function CommentInputBox( { onAddComment } ) {
    const [ text, setText ] = useState('');

    const handleSend = () => {
        if (!text.trim()) return;
        onAddComment(text);
        setText('');
    }

    return (
        <div className='comment-input-box'>
            <input 
                className='comment-input' 
                type="text" 
                placeholder='write comment'
                value={ text }
                onChange={ (e) => setText(e.target.value) }
            />
            <button 
                className='comment-send-btn'
                onClick={ handleSend }
            >
                Send
            </button>
        </div>
    )
}