Social Media Comment Section (MERN Stack)

A small full-stack project that simulates a social media post’s comment section.
Users can submit comments through the UI, see them rendered instantly, and have them persist via MongoDB so they do not disappear on refresh.

Features
	•	Add comments through a simple UI
	•	Display comments in real time
	•	Persist comments using MongoDB
	•	Component-based React structure
	•	Separate backend and frontend

Tech Stack
Frontend
	•	React (Vite)
	•	JavaScript (ES6+)
	•	CSS

Backend
	•	Node.js
	•	Express
	•	MongoDB
	•	REST API

Project Structure

backend/
├── index.js
├── package.json
├── package-lock.json
├── node_modules
└── routers
    └── routes.js

frontend/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── package-lock.json
├── node_modules
├── public
│   └── images...
└── src
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── components
        └── Post-Box
            ├── PostBox.jsx
            └── components
                ├── PostHeaderBox.jsx
                ├── ContentBox.jsx
                └── Comment-Box
                    ├── CommentBox.jsx
                    ├── CommentInputBox.jsx
                    └── Comment-Display-Box
                        └── CommentDisplayBox.jsx
                            └── SingleCommentBox.jsx


How It Works
1.	User types a comment in the input field.
2.	Frontend sends the comment to the backend via API.
3.	Backend saves the comment to MongoDB.
4.	Saved comments are fetched and rendered in the comment section.
5.	Comments persist after page refresh.
