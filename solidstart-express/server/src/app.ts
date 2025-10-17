import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import indexRouter from './routes/home.js';
import usersRouter from './routes/users.js';
const PORT = 4001;

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/users/:id', usersRouter);
app

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
