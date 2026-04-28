import { Router } from 'express';

import {
getAll,
getOne,
deleteOne,
createOne
} from './news.controller.js'

const newsRouter = Router();

newsRouter.get('/', getAll);
newsRouter.get('/:id', getOne);
newsRouter.delete('/:id', deleteOne);
newsRouter.post('/', createOne);

export {
    newsRouter
}