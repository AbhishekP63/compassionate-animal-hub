# 🚀 Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
cd ..
```

### Step 2: Start MongoDB
Make sure MongoDB is running on your system:
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### Step 3: Seed the Database (Optional but Recommended)
```bash
cd server
node seed.js
cd ..
```

This will populate your database with 12 sample animals!

### Step 4: Start the Application
```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 3000).

### Step 5: Open Your Browser
Navigate to: http://localhost:3000

## 🎯 What You Can Do

1. **Browse Animals** - View all available pets
2. **Filter Animals** - Search by species, size, and status
3. **View Details** - Click on any animal to see full profile
4. **Apply for Adoption** - Fill out the adoption application form
5. **Become a Volunteer** - Join the team through the volunteer page
6. **Learn About Us** - Read our mission and story

## 📝 Sample Data

The seed script creates:
- 8 Dogs (various breeds and sizes)
- 3 Cats (different breeds)
- 1 Rabbit

All with realistic descriptions, images, and rescue stories!

## 🛠️ Troubleshooting

### Port Already in Use
If you get "Port 3000 is already in use":
```bash
# Kill the process on port 3000
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Error
Ensure MongoDB is running and accessible at:
`mongodb://localhost:27017`

### Module Not Found
Make sure you've installed all dependencies:
```bash
npm run install-all
```

## 📱 Features to Try

1. **Home Page**
   - Beautiful hero section with statistics
   - Feature cards explaining our services
   - Call-to-action sections

2. **Animals Page**
   - Grid layout of all animals
   - Filter by species, status, and size
   - Smooth animations

3. **Animal Detail Page**
   - Large hero image
   - Detailed information
   - Adoption application form
   - Success confirmation

4. **Volunteer Page**
   - Select areas of interest
   - Multi-step form with validation
   - Success message

5. **About Page**
   - Our story and mission
   - Core values
   - Team members
   - Impact statistics

## 🎨 Design Highlights

- **Warm Color Scheme**: Earth tones with sunset accents
- **Custom Fonts**: Fraunces (headings) + Karla (body)
- **Smooth Animations**: Framer Motion for page transitions
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Accessible**: Semantic HTML and proper ARIA labels

## 🔄 Development Workflow

### Make Changes to Frontend
The React app will hot-reload automatically when you save changes.

### Make Changes to Backend
The server uses nodemon and will restart automatically.

### Add New Animals
You can use the API directly:
```bash
curl -X POST http://localhost:5000/api/animals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Your Pet Name",
    "species": "Dog",
    "breed": "Breed",
    "age": "2 years",
    "gender": "Male",
    "size": "Medium",
    "description": "Description here",
    "location": "City, State"
  }'
```

## 📊 API Testing

Use tools like Postman or curl to test the API:

**Get all animals:**
```bash
curl http://localhost:5000/api/animals
```

**Filter animals:**
```bash
curl http://localhost:5000/api/animals?species=Dog&status=Available
```

**Get adoption requests:**
```bash
curl http://localhost:5000/api/adoptions
```

## 🎓 Learning Resources

- **React**: https://react.dev
- **Express**: https://expressjs.com
- **MongoDB**: https://www.mongodb.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion

---

Enjoy building with Compassionate Animal Hub! 🐾
