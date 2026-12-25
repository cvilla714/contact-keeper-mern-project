// const express = require('express');
import express from 'express';
const app = express();
const PORT = process.env.PORT || 5000;
import connectDB from './config/db.js';
import path from 'path';
const __dirname = path.dirname(new URL(import.meta.url).pathname);
import usersRoutes from './routes/users.js';
import authRoutes from './routes/auth.js';
import contactsRoutes from './routes/contacts.js';

// Init Middleware
app.use(express.json({ extended: false }));

// Make sure the database is connected before handling an API request
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ msg: 'Database unavailable, please try again' });
  }
});

//Define routes
app.use('/api/users', usersRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactsRoutes);

//Server static assets in productions
if (process.env.NODE_ENV === 'production') {
  //set static folder
  app.use(express.static('client/build'));

  app.get('*', (req, res) =>
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html')),
  );
}

// On Vercel, api/index.js uses the exported app instead of a running server
if (!process.env.VERCEL) {
  connectDB().catch((error) => {
    console.log(error.message);
    process.exit(1);
  });
  app.listen(PORT, () => console.log(`Server started running on port ${PORT}`));
}

export default app;
