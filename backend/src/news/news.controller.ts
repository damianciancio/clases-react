import { Request, Response } from "express";
import { NewsRepository } from "./news.repository.js";
import { NewEntity } from "./new.entity.js";

const repo = new NewsRepository();

const getOne = (req: Request, res: Response) => {

    const fetchedNew = repo.getOneByID(parseInt(req.params.id as string));
    if (fetchedNew === null) {
        res .status(404).send({message: 'not found'})
    }

    res.send({
        data: fetchedNew,
    });
}

const getAll = (req: Request, res: Response) => {

    req.query;
    const filters: any = {};
    if (req.query.pais) {
        filters.pais = req.query.pais;
    }

    res.send({
        data: repo.getAll({ filters})
    });
}

const deleteOne = (req: Request, res: Response) => {
    const deletedIndex = repo.deleteOne(parseInt(req.params.id as string));
    if (deletedIndex == -1) {
        res.status(404).send({
            message: "Not found"
        });
        return;
    }
    res.send({
        message: "Deleted",
    });
}

const createOne = (req: Request, res: Response) => {
    const payload = req.body;
    console.log((payload))
    const newEntity = new NewEntity(payload.title, payload.content, payload.pais);

    const created = repo.save(newEntity);
    res.send({
        data: created
    });
}

export {
    getAll,
    getOne,
    deleteOne,
    createOne
}