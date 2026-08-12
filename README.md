# FinFlow (formerly Finflow)
A real-time personal finance tracking and budgeting system.

## Demo Link
[Live Demo](https://finflow-cfzq.onrender.com)

## Steps to Run FinFlow
Make sure you have Node.js and MongoDB installed.

It will automatically manage your finances by tracking income, expenses, and budgets.

Make sure you are in the root directory (i.e. `finflow-master`).

### Backend Setup
Navigate to the backend folder:
```bash
cd backend
```
Download all the dependencies using:
```bash
npm install
```

Make a `.env` file, store it at `backend/.env`, it will include fields like:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/finance_tracker
JWT_SECRET=your_jwt_secret_here
```

Start the backend server:
```bash
npm run dev
```

### Frontend Setup
On another terminal, start the frontend app:
```bash
cd frontend
npm install
npm run dev
```

## Application Architecture
The application uses a modern stack with React (Vite) for the frontend and Node.js/Express for the backend.
All transactions are stored securely in MongoDB.

### Features
- **Dashboard:** Visualizes spending habits with intuitive charts and graphs.
- **Receipt Scanning:** Uses smart OCR technology to extract details from receipt photos.
- **Smart Categorization:** Automatically organize transactions with customizable categories.
- **Budgets:** Set limits and track spending to stay within your financial goals.

## API Endpoints
The backend provides RESTful endpoints.

### `/api/transactions`
Returns all transactions for the authenticated user.

Request JSON format (for creating a transaction):
```json
{
    "amount": 150.50,
    "category": "Groceries",
    "type": "expense",
    "date": "2026-07-27"
}
```

Response format:
```json
{
    "success": true,
    "data": {
        "_id": "60d21b4667d0d8992e610c85",
        "amount": 150.50,
        "category": "Groceries",
        "type": "expense"
    }
}
```

## Note:-
For advanced budgeting or multi-user sharing features, further configuration is required.
You can customise the UI via the Tailwind config or by tweaking the React components in `frontend/src`.