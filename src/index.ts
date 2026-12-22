import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { env } from './config/env.ts';
import healthRoutes from './routes/health.routes.ts';

const app = express();

app.use(morgan('dev'));
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.redirect('/api/health');
});

app.use('/api/health', healthRoutes);

app.listen(env.PORT, () => {
  console.log(`${env.APP_NAME} running at http://localhost:${env.PORT}`);
});
