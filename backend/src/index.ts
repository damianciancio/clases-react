import express from 'express';
import cors from 'cors';

import { newsRouter } from "./news/news.routes.js"

const app = express();

app.use(express.json());
app.use(cors());
app.use('/news', newsRouter)

app.listen(3000, () => {
    console.log('Server running on port 3000')
});


