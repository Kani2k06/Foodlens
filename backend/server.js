const express = require('express');
const cors = require('cors');
const path = require('path'); // Needed to handle file paths
const app = express();
const PORT = process.env.PORT || 3000;

const donorRoutes = require('./routes/donorRoutes');

app.use(cors());
app.use(express.json());

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api', donorRoutes);

// Optional: remove the previous root route
// app.get('/', (req, res) => {
//   res.send('FoodLens Backend is running 🚀');
// });

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
