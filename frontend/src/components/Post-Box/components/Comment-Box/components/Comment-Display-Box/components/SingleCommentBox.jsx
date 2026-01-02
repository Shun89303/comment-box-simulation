export default function SingleCommentBox( { text } ) {
    return (
        <div className='single-comment-box'>
                <img className='commentor-profile-image' src="../custom.jpeg" alt="custom" />
            
                {/* COMMENT CONTENT BOX */}
                <div className='comment-content-box'>
                    <h3>User</h3>
                    <p>{ text }</p>
                </div>
        </div>
    )
}