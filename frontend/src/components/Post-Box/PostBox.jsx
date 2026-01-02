import PostHeaderBox from './components/PostHeaderBox.jsx';
import ContentBox from './components/ContentBox.jsx'
import CommentBox from './components/Comment-Box/CommentBox.jsx';
export default function PostBox() {
    return (
        <div className='post-box'>

            {/* POST HEADER BOX */}
            <PostHeaderBox />

            {/* CONTENT BOX */}
            <ContentBox />

            {/* COMMENT BOX */}
            <CommentBox />
        </div>
    )
}