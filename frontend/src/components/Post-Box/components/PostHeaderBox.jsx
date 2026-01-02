export default function PostHeaderBox() {
    return (
        <div className='post-header-box'>
                {/* AUTHOR PROFILE BOX */}
                <div className='author-profile-box'>
                    <img className='author-image' src="../author.webp" alt="author" />
                    <div>
                        <h2>Harry Cromwell</h2>
                        <p>Jan 01 2026</p>
                    </div>
                </div>

                {/* POST CONTENT BOX */}
                <div className='post-content-box'>
                    <p>Ok...it's new year</p>
                </div>
        </div>
    )
}