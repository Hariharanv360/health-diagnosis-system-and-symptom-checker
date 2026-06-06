# 🚀 Complete Setup Instructions

## Step-by-Step Guide to Run the Intelligent Health Diagnosis System

---

## ✅ Prerequisites Check

Before starting, ensure you have:

1. **Node.js** (v18 or higher)
   ```bash
   node --version
   ```

2. **Python** (v3.8 or higher)
   ```bash
   python --version
   # or
   python3 --version
   ```

3. **MongoDB** (Installed and running)
   ```bash
   mongod --version
   ```

4. **npm** (comes with Node.js)
   ```bash
   npm --version
   ```

5. **Angular CLI** (Optional but recommended)
   ```bash
   npm install -g @angular/cli
   ```

---

## 📂 Step 1: Extract the Project

Extract the `intelligent-health-diagnosis.zip` file to your desired location.

```bash
unzip intelligent-health-diagnosis.zip
cd intelligent-health-diagnosis
```

---

## 🐍 Step 2: Setup Flask API (Python ML Backend)

### 2.1 Navigate to flask-api folder
```bash
cd flask-api
```

### 2.2 Install Python dependencies
```bash
pip install -r requirements.txt --break-system-packages
# or
pip3 install -r requirements.txt --break-system-packages
```

### 2.3 Train the Machine Learning Model
```bash
python train_model.py
# or
python3 train_model.py
```

**Expected Output:**
```
Accuracy: 0.XX
Classification Report: ...
Confusion Matrix: ...
✅ Model saved successfully!
```

This creates the `model.pkl` file.

### 2.4 Start Flask API
```bash
python app.py
# or
python3 app.py
```

**Expected Output:**
```
✅ Model loaded successfully!
 * Running on http://0.0.0.0:5000
```

**Keep this terminal running!**

---

## 🟢 Step 3: Setup Node.js Backend

### 3.1 Open a NEW terminal and navigate to backend folder
```bash
cd intelligent-health-diagnosis/backend
```

### 3.2 Install Node.js dependencies
```bash
npm install
```

### 3.3 Make sure MongoDB is running
```bash
# In a new terminal
mongod
```

### 3.4 Start Node.js server
```bash
npm start
```

**Expected Output:**
```
✅ MongoDB Connected
🚀 Server running on port 3000
```

**Keep this terminal running!**

---

## 🅰️ Step 4: Setup Angular Frontend

### 4.1 Open a NEW terminal and navigate to frontend folder
```bash
cd intelligent-health-diagnosis/frontend
```

### 4.2 Install Angular dependencies
```bash
npm install
```

This may take a few minutes.

### 4.3 Start Angular development server
```bash
ng serve
# or if ng command not found:
npm start
```

**Expected Output:**
```
✔ Browser application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

**Keep this terminal running!**

---

## 🌐 Step 5: Access the Application

Open your browser and go to:

### Main Application
```
http://localhost:4200
```

### API Endpoints (for testing)
```
Node.js API:  http://localhost:3000
Flask API:    http://localhost:5000
```

---

## 🎯 Step 6: Test the Application

### 6.1 Register a User
1. Go to http://localhost:4200
2. Click "Get Started"
3. Click "Login" in navigation
4. Click "Register here"
5. Fill in:
   - Name: Test User
   - Email: user@test.com
   - Password: password123
   - Role: User
6. Click "Register"

### 6.2 Login as User
1. Login with:
   - Email: user@test.com
   - Password: password123
2. You'll be redirected to User Dashboard

### 6.3 Make a Prediction
1. Enter symptom values (0-1 range) in all 10 fields
2. Click "Get Prediction"
3. View the result

### 6.4 Register Admin (Optional)
1. Logout
2. Register again with Role: Admin
3. Login as admin
4. Access Admin Dashboard

---

## 🔧 Troubleshooting

### Problem: MongoDB Connection Failed
**Solution:**
```bash
# Start MongoDB
mongod

# Or in Windows:
net start MongoDB
```

### Problem: Flask API - Model not found
**Solution:**
```bash
cd flask-api
python train_model.py
```

### Problem: Port already in use
**Solution:**
```bash
# Kill process on port 3000 (Node)
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Kill process on port 4200 (Angular)
# Mac/Linux:
lsof -ti:4200 | xargs kill -9

# Windows:
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

### Problem: Angular CLI not found
**Solution:**
```bash
# Install globally
npm install -g @angular/cli

# Or use npx
npx ng serve
```

### Problem: Python package installation failed
**Solution:**
```bash
# Try without --break-system-packages
pip install -r requirements.txt

# Or use virtual environment
python -m venv venv
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows
pip install -r requirements.txt
```

---

## 📊 Testing Checklist

- [ ] Flask API is running on port 5000
- [ ] Node.js API is running on port 3000
- [ ] MongoDB is connected
- [ ] Angular app is running on port 4200
- [ ] Can access landing page
- [ ] Can register new user
- [ ] Can login
- [ ] Can make predictions
- [ ] Can view prediction history
- [ ] Can register admin
- [ ] Can access admin dashboard

---

## 🛑 Stopping the Application

### To stop all services:

1. **Stop Angular** (Ctrl+C in Angular terminal)
2. **Stop Node.js** (Ctrl+C in Node terminal)
3. **Stop Flask** (Ctrl+C in Flask terminal)
4. **Stop MongoDB** (Ctrl+C in MongoDB terminal or `mongod --shutdown`)

---

## 📞 Need Help?

If you encounter any issues:

1. Check all terminals for error messages
2. Ensure all ports (3000, 4200, 5000, 27017) are free
3. Verify all dependencies are installed
4. Check MongoDB is running
5. Review the README.md file

---

## 🎉 Success!

If all steps are completed, you should now have a fully functional AI-powered health diagnosis system running locally!

**Happy Testing! 🚀**
