import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { PatientServices } from "./user.service";

const createPatient = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await PatientServices.createPatientService(req.body);
    } catch (error) {
      next(error);
    }
  }
);

export const UserControllers = {
  createPatient,
};
