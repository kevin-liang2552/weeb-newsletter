import express from 'express';
import feedRouter from './routes/feed';
import topicsRouter from './routes/topics';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/feed', feedRouter);
app.use('/api/topics', topicsRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
