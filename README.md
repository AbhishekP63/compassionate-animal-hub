# 🐾 Compassionate Animal Hub

A full-stack web application for animal rescue and adoption, built with the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS.

## ✨ Features

- **Animal Listings**: Browse and search for animals available for adoption
- **Detailed Profiles**: View comprehensive information about each animal
- **Adoption System**: Submit adoption applications with detailed forms
- **Volunteer Program**: Join the team through volunteer registration
- **Filtering**: Filter animals by species, status, and size
- **Responsive Design**: Beautiful, user-friendly interface that works on all devices
- **Modern UI**: Distinctive design with warm colors and smooth animations

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Framer Motion (animations)
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- dotenv

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd compassionate-animal-hub
```

### 2. Install Root Dependencies
```bash
npm install
```

### 3. Setup Backend

Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the server directory (already created):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/compassionate-animal-hub
NODE_ENV=development
```

### 4. Setup Frontend

Navigate to the client directory and install dependencies:
```bash
cd ../client
npm install
```

### 5. Start MongoDB

Make sure MongoDB is running on your system:
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
net start MongoDB
```

### 6. Run the Application

You have two options:

#### Option A: Run Both Servers Simultaneously (Recommended)
From the root directory:
```bash
npm run dev
```

This will start both the backend (port 5000) and frontend (port 3000) servers.

#### Option B: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### 7. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

The backend API will be running at:
```
http://localhost:5000
```

## 📁 Project Structure

```
compassionate-animal-hub/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── AnimalCard.js
│   │   ├── pages/          # Page components
│   │   │   ├── Home.js
│   │   │   ├── Animals.js
│   │   │   ├── AnimalDetail.js
│   │   │   ├── Volunteer.js
│   │   │   └── About.js
│   │   ├── context/        # React Context
│   │   │   └── AppContext.js
│   │   ├── utils/          # Utility functions
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   └── package.json
├── server/                 # Express backend
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── models/            # Mongoose models
│   │   ├── Animal.js
│   │   ├── AdoptionRequest.js
│   │   └── Volunteer.js
│   ├── controllers/       # Route controllers
│   │   ├── animalController.js
│   │   ├── adoptionController.js
│   │   └── volunteerController.js
│   ├── routes/            # API routes
│   │   ├── animals.js
│   │   ├── adoptions.js
│   │   └── volunteers.js
│   ├── server.js          # Entry point
│   ├── .env              # Environment variables
│   └── package.json
└── package.json           # Root package.json
```

## 🔌 API Endpoints

### Animals
- `GET /api/animals` - Get all animals (with optional filters)
- `GET /api/animals/:id` - Get single animal
- `POST /api/animals` - Create new animal
- `PUT /api/animals/:id` - Update animal
- `DELETE /api/animals/:id` - Delete animal

### Adoption Requests
- `GET /api/adoptions` - Get all adoption requests
- `GET /api/adoptions/:id` - Get single adoption request
- `POST /api/adoptions` - Create adoption request
- `PUT /api/adoptions/:id/status` - Update adoption status

### Volunteers
- `GET /api/volunteers` - Get all volunteers
- `POST /api/volunteers` - Register as volunteer
- `PUT /api/volunteers/:id/status` - Update volunteer status

## 🎨 Design Features

- **Warm Color Palette**: Earth tones with sunset accents
- **Custom Typography**: Fraunces (headings) and Karla (body)
- **Smooth Animations**: Powered by Framer Motion
- **Responsive Layout**: Mobile-first design approach
- **Accessibility**: Semantic HTML and ARIA labels

## 🔧 Available Scripts

### Root Directory
- `npm run dev` - Run both client and server concurrently
- `npm run server` - Run server only
- `npm run client` - Run client only
- `npm run install-all` - Install all dependencies

### Client Directory
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Server Directory
- `npm start` - Start server
- `npm run dev` - Start server with nodemon

## 🧪 Testing the Application

### Add Sample Data

You can add animals through the API or create a seed script. Here's an example POST request:

```bash
curl -X POST http://localhost:5000/api/animals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Max",
    "species": "Dog",
    "breed": "Golden Retriever",
    "age": "3 years",
    "gender": "Male",
    "size": "Large",
    "description": "Friendly and energetic golden retriever looking for an active family.",
    "location": "New York, NY",
    "imageUrl": "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800"
  }'
```

## 🚢 Deployment

### Frontend (Vercel/Netlify)
1. Build the production version: `npm run build`
2. Deploy the `build` folder
3. Set environment variable: `REACT_APP_API_URL=<your-backend-url>`

### Backend (Heroku/Railway)
1. Set environment variables in hosting platform
2. Ensure MongoDB connection string is configured
3. Deploy the server directory

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Images from Unsplash
- Icons from React Icons
- Fonts from Google Fonts

## 📧 Contact

For questions or support, please contact: info@compassionatehub.org

---

Made with ❤️ for animals in need
