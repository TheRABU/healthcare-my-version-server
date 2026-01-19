import { prisma } from "../../shared/prisma";
import { createPatientInputParams } from "./user.interface";
import bcrypt from "bcryptjs";

const createPatientService = async (payload: createPatientInputParams) => {
  const hashedPassword = await bcrypt.hash(payload.password, 12);
  const result = await prisma.$transaction(async (tnx) => {
    await tnx.user.create({
      data: {
        email: payload.email,
        password: hashedPassword,
      },
    });

    await tnx.patient.create({
      data: {
        name: payload.name,
        email: payload.email,
      },
    });
  });
  console.log(payload);
};

export const PatientServices = {
  createPatientService,
};
