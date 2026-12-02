import dotenv from 'dotenv';
import express from 'express';
import { connectDB } from './config/db.js';

dotenv.config();

const errHandler = (err, req, res, next) => {
  /* if the error in development then send stack trace to display whole error,
  if it's in production then just send error message  */
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`Hey!! You caught the error 👍👍. Here's the details: ${err.stack} `);
};

const app = express();

const port = process.env.PORT ?? 5000;

app.use(express.static('public'));
app.use(express.json());

// ---------------------------------------------------------------------------
// Routes mount here — above errHandler, which is what lets their errors reach it.
// ---------------------------------------------------------------------------

// Error handlers must be registered AFTER every route. Express walks middleware in
// registration order, so a route mounted below this line would never reach it.
app.use(errHandler);

await connectDB(process.env.MONGODB_URI);

app.listen(port, () => {
  console.info(`Server running at http://localhost:${port}`);
});
