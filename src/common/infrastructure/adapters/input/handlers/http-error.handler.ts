import { Response } from "express";
import { ManagerError } from "../../../../domain/errors/manager.error";

export class HttpErrorHandler {

    public error(error: unknown, res: Response){

        if( error instanceof ManagerError ){
            res.status(error.code).json({ message: error.message, code: error.code, status: error.status });
            return;
        }

        if( error instanceof Error ){
            console.error(error);
            res.status(500).json({ message: error.message, code: 500, status: "INTERNAL_SERVER_ERROR" });
            return;
        }

        res.status(500).json({ message: "Interval Server Error", code: 500, status: "INTERNAL_SERVER_ERROR" });
        return;
    }
}
