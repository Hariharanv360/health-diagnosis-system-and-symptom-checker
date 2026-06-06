# 🏥 Intelligent Health Diagnosis System

AI-powered health diagnosis system using **MEAN Stack + Flask + Machine Learning**

## 🏗️ Architecture

- **Frontend**: Angular 17 (Mobile & Desktop Responsive)
- **Backend**: Node.js + Express + MongoDB
- **ML API**: Flask + scikit-learn (Random Forest)
- **Database**: MongoDB

## 📁 Project Structure

```
intelligent-health-diagnosis/
├── flask-api/              # Python ML API
│   ├── app.py
│   ├── train_model.py
│   ├── dataset.csv
│   ├── requirements.txt
│   └── .env
├── backend/                # Node.js API
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/               # Angular App
    ├── src/
    │   └── app/
    │       ├── pages/
    │       ├── components/
    │       ├── services/
    │       └── guards/
    ├── package.json
    └── angular.json
```

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- MongoDB (running on localhost:27017)

### 1️⃣ Flask API Setup

```bash
cd flask-api
pip install -r requirements.txt --break-system-packages
python train_model.py  # Train the model first (creates model.pkl)
python app.py          # Start Flask API on port 5000
```

### 2️⃣ Node.js Backend Setup

```bash
cd backend
npm install
npm start              # Start Node API on port 3000
```

### 3️⃣ Angular Frontend Setup

```bash
cd frontend
npm install
ng serve               # Start Angular app on port 4200
```

## 🌐 Access the Application

- **Frontend**: http://localhost:4200
- **Node API**: http://localhost:3000
- **Flask API**: http://localhost:5000

## 🔧 Configuration

### MongoDB Setup
Ensure MongoDB is running:
```bash
mongod
```

Or update the connection string in `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/health-diagnosis
```

### Environment Variables

**backend/.env**
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/health-diagnosis
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FLASK_API_URL=http://localhost:5000/predict
NODE_ENV=development
```

**flask-api/.env**
```
FLASK_PORT=5000
FLASK_ENV=development
```

## 📊 Features

✅ **User Authentication**
- User registration and login
- Role-based access (User/Admin)
- JWT token authentication

✅ **Health Prediction**
- AI-powered disease prediction
- Symptom input (10 features)
- Confidence score display
- Prediction history

✅ **Admin Dashboard**
- User statistics
- Problem patients table
- Healthy patients table
- Visual charts and graphs
- Real-time analytics

✅ **Responsive Design**
- Mobile-first approach
- Tablet support
- Desktop optimization

## 🚀 How to Use

### For Users:
1. Register/Login
2. Navigate to User Dashboard
3. Enter symptom values (0-1 range)
4. Click "Get Prediction"
5. View results and history

### For Admins:
1. Register with role="admin"
2. Login
3. Access Admin Dashboard
4. View all user predictions
5. Analyze statistics

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🔐 Default Credentials

Create an admin account by registering with:
- Role: Admin

## 🛠️ Tech Stack

### Frontend
- Angular 17
- TypeScript
- RxJS
- Inline CSS (Responsive)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### ML API
- Flask
- scikit-learn
- Pandas
- NumPy

## 📈 Dataset

The sample dataset includes 10 symptom features and 1 target column (diseases):
- Values range from 0 to 1
- Binary classification (0 = No Disease, 1 = Disease)

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Start MongoDB
mongod

# Or update MONGODB_URI in backend/.env
```

### Flask API Not Loading Model
```bash
# Ensure model.pkl exists
cd flask-api
python train_model.py
```

### Angular Build Errors
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules
npm install
```

## 📝 API Endpoints

### Node.js API

```
POST /api/register       - Register new user
POST /api/login          - User login
POST /api/predict        - Make prediction (Protected)
GET  /api/user/predictions - Get user predictions (Protected)
GET  /api/admin/dashboard  - Admin dashboard data (Admin only)
GET  /api/admin/users      - Get all users (Admin only)
```

### Flask API

```
GET  /                   - Health check
GET  /health            - Model status
POST /predict           - Make ML prediction
```

## 🔮 Future Enhancements

- [ ] Add more ML models
- [ ] Multi-language support
- [ ] Email notifications
- [ ] Export reports to PDF
- [ ] Advanced analytics
- [ ] Doctor consultation booking

## 📄 License

MIT License

## 👨‍💻 Developer

Created with ❤️ using MEAN Stack + Flask + ML

## 🆘 Support

For issues and questions, please create an issue in the repository.

---

**⚠️ Medical Disclaimer**: This system is for educational purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional.
