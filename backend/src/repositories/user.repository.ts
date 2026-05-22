import { prisma } from "../config/database.js";
import type { Role } from "@prisma/client";

export const userRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  },

  findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, role: true, createdAt: true, updatedAt: true },
    });
  },

  create(data: { email: string; passwordHash: string; role?: Role }) {
    return prisma.user.create({
      data: {
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
        role: data.role ?? "ADMIN",
      },
      select: { id: true, email: true, role: true, createdAt: true },
    });
  },

  count() {
    return prisma.user.count();
  },
};
