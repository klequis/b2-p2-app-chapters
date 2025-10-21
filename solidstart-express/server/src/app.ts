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

app.use('/server/', indexRouter);
app.use('/server/users', usersRouter);
app.use('/server/users/:id', usersRouter);
app.use('/server/users/edit/:id', usersRouter);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
