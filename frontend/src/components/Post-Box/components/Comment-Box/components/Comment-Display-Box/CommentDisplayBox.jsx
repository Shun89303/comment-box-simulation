import SingleCommentBox from "./components/SingleCommentBox";
export default function CommentDisplayBox( { comments } ) {
    return (
        <div className='comment-display-box'>

            {/* SINGLE COMMENT BOX */}
            <div className='single-comment-box'>
                <img className='commentor-profile-image' src="../profile.webp" alt="profile" />
            
                {/* COMMENT CONTENT BOX */}
                <div className='comment-content-box'>
                    <h3>John Smith</h3>
                    <p>Wow, what a weird but fascinating art!!</p>
                </div>
            </div>

            <div className='single-comment-box'>
                <img className='commentor-profile-image' src="../flabbergasted.webp" alt="profile" />
            
                {/* COMMENT CONTENT BOX */}
                <div className='comment-content-box'>
                    <h3>Alastair Cavendish</h3>
                    <p>Damn, you NAILED it</p>
                </div>
            </div>

            <div className='single-comment-box'>
                <img className='commentor-profile-image' src="../danger.png" alt="profile" />
                
                {/* COMMENT CONTENT BOX */}
                <div className='comment-content-box'>
                    <h3>Rupert Windsor</h3>
                    <p>Bro wha 🗿🗿</p>
                </div>
            </div>

            <div className='single-comment-box'>
                <img className='commentor-profile-image' src="../struggle.jpeg" alt="profile" />
                
                {/* COMMENT CONTENT BOX */}
                <div className='comment-content-box'>
                    <h3>Winston Churchill</h3>
                    <p>New year new struggle 🗣🗣</p>
                </div>
            </div>

            { comments.map((comment, index) => (
                <SingleCommentBox key={ index } text={ comment.desc }/>
            )) }

        </div>
    )
}