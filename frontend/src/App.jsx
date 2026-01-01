
import './App.css'

function App() {
  

  return (
    <div>
      <div className='post-box'>

        {/* POST HEADER BOX */}
        <div className='post-header-box'>

          {/* AUTHOR PROFILE BOX */}
          <div className='author-profile-box'>
            <img className='author-image' src="../public/author.webp" alt="author" />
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

        {/* CONTENT BOX */}
        <div className='content-box'>
          <img className='content-image' src="../public/post.webp" alt="post" />
        </div>

        {/* COMMENT BOX */}
        <div className='comment-box'>

          {/* COMMENT INPUT BOX */}
          <div className='comment-input-box'>
            <input className='comment-input' type="text" placeholder='write comment'/>
            <button className='comment-send-btn'>Send</button>
          </div>

          {/* COMMENT DISPLAY BOX */}
          <div className='comment-display-box'>

            {/* SINGLE COMMENT BOX */}
            <div className='single-comment-box'>
              <img className='commentor-profile-image' src="../public/profile.webp" alt="" />
              
              {/* COMMENT CONTENT BOX */}
              <div className='comment-content-box'>
                <h3>John Smith</h3>
                <p>Wow, what a weird but fascinating art!!</p>
              </div>
            </div>

            <div className='single-comment-box'>
              <img className='commentor-profile-image' src="../public/flabbergasted.webp" alt="" />
              
              {/* COMMENT CONTENT BOX */}
              <div className='comment-content-box'>
                <h3>Alastair Cavendish</h3>
                <p>Damn, you NAILED it</p>
              </div>
            </div>

            <div className='single-comment-box'>
              <img className='commentor-profile-image' src="../public/danger.png" alt="" />
              
              {/* COMMENT CONTENT BOX */}
              <div className='comment-content-box'>
                <h3>Rupert Windsor</h3>
                <p>Bro wha 🗿🗿</p>
              </div>
            </div>

            <div className='single-comment-box'>
              <img className='commentor-profile-image' src="../public/struggle.jpeg" alt="" />
              
              {/* COMMENT CONTENT BOX */}
              <div className='comment-content-box'>
                <h3>Winston Churchill</h3>
                <p>New year new struggle 🗣🗣</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default App