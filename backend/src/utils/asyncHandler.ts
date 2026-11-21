import type { NextFunction, Request, Response } from "express";

const asyncHandler =
  (
    fn: (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => Promise<unknown>,
  ): ((req: Request, res: Response, next: NextFunction) => void) =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };

export default asyncHandler;
