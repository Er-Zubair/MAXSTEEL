import { prisma } from "../config/database.js";
import type { Prisma } from "@prisma/client";

export const productRepository = {
  findMany(where?: Prisma.ProductWhereInput) {
    return prisma.product.findMany({ where, orderBy: { createdAt: "desc" } });
  },

  findById(id: string) {
    return prisma.product.findUnique({ where: { id } });
  },

  create(data: Prisma.ProductCreateInput) {
    return prisma.product.create({ data });
  },

  update(id: string, data: Prisma.ProductUpdateInput) {
    return prisma.product.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.product.delete({ where: { id } });
  },

  categories() {
    return prisma.product.findMany({
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    });
  },

  count(where?: Prisma.ProductWhereInput) {
    return prisma.product.count({ where });
  },
};
