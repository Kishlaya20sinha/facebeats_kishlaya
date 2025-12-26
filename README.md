# FaceBeats – Music Recommendation System Based on Facial Emotion

## Author
**Kishlaya Sinha**

---

## Description

FaceBeats is a full-stack web application that recommends music based on a user’s facial emotions.
The system analyzes facial expressions from uploaded images and suggests music tracks that match the detected mood.

The project is built using **React (Vite)** for the frontend, **Node.js & Express** for the backend, and **MongoDB** for database management.
Facial emotion recognition concepts are implemented using deep learning frameworks such as **PyTorch** and **TensorFlow**.

This project was **rebranded, configured, debugged, and extended independently**, including backend setup, database configuration, frontend routing, UI improvements, and deployment readiness.

---

## Features

- 🔐 **User Authentication** (Signup & Login)
- 😊 **Facial Emotion Detection** from Images
- 🎵 **Music Recommendation** based on Emotion
- 🗄️ **MongoDB Database Integration**
- 📱 **Responsive UI** with React

---

## Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Recommendation Page
![Recommendation Page](screenshots/recommendation.png)

### Spotify Search
![Spotify Search](screenshots/spotifySearch.png)



## Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Kishlaya20sinha/facebeats.git
cd facebeats

```

### 2️⃣ Install Dependencies

**Frontend**

```bash
cd frontend
npm install

```

**Backend**

```bash
cd ../backend
npm install

```

### 3️⃣ Configure Environment Variables

Create a `.env` file inside the **backend** directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key

```

### 4️⃣ Run the Application

**Start Backend**

```bash
cd backend
npm start

```

*Backend runs on: `http://localhost:5000*`

**Start Frontend**

```bash
cd frontend
npm run dev

```

*Frontend runs on: `http://localhost:5173*`

---

## Usage

1. Register or log in to the application.
2. Upload an image containing your face.
3. The system analyzes your facial expression.
4. Receive music recommendations based on your mood.

---

## Tech Stack

* **Frontend:** React (Vite), JavaScript, CSS
* **Backend:** Node.js, Express
* **Database:** MongoDB
* **AI / ML:** PyTorch, TensorFlow
* **Tools:** Git, GitHub, npm

---

## Contributions

Contributions are welcome. Feel free to fork the repository and submit a pull request.

---

## Contact

**Kishlaya Sinha**

* 📧 **Email:** kishlaya20sinha@gmail.com
* 🔗 **GitHub:** [Kishlaya20sinha](https://github.com/Kishlaya20sinha)
* 🔗 **LinkedIn:** [kishlaya_sinha](https://www.google.com/search?q=https://www.linkedin.com/in/kishlaya-sinha-84883424a/)