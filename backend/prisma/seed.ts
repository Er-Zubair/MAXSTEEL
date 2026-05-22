import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products = [
  {
    name: "MaxSteel Hospital Bed Elite",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    description: "Anti-microbial coated, fully automated structural steel hospital bed.",
    specs: ["Load Capacity: 250kg", "Material: Cold Rolled Steel", "Finish: Powder Coated"],
    moq: 10,
    leadTimeWeeks: 4,
    featured: true,
  },
  {
    name: "Precision Hostel Bunk V2",
    category: "Institutional",
    image: "https://images.unsplash.com/photo-1555854817-cc0867f1396a?auto=format&fit=crop&q=80&w=800",
    description: "Heavy-duty bunk bed system for educational institutions.",
    specs: ["Joints: Precision Welded", "Safety: Side rails included", "Assembly: Modular"],
    moq: 20,
    leadTimeWeeks: 5,
    featured: true,
  },
  {
    name: "Industrial Dining Cluster",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    description: "Fixed seating system for high-traffic industrial canteens.",
    specs: ["Surface: Heat resistant", "Base: Reinforced Steel", "Seats: 4/6/8 configs"],
    moq: 15,
    leadTimeWeeks: 4,
    featured: false,
  },
];

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@maxsteel.com").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe!MaxSteel2024";
  const forceReset = process.env.FORCE_RESET_ADMIN === "true";

  const existing = await prisma.user.findUnique({ where: { email } });
  const passwordHash = await bcrypt.hash(password, 12);

  if (!existing) {
    await prisma.user.create({
      data: { email, passwordHash, role: "ADMIN" },
    });
    console.log(`✅ Admin user created: ${email}`);
  } else if (forceReset) {
    await prisma.user.update({
      where: { email },
      data: { passwordHash },
    });
    console.log(`✅ Admin password reset: ${email}`);
  } else {
    console.log(`ℹ️  Admin already exists: ${email} (use FORCE_RESET_ADMIN=true to reset password)`);
  }

  const productCount = await prisma.product.count();
  if (productCount === 0) {
    for (const p of products) {
      await prisma.product.create({ data: p });
    }
    console.log(`✅ Seeded ${products.length} products`);
  }

  const inquiryCount = await prisma.inquiry.count();
  if (inquiryCount === 0) {
    const firstProduct = await prisma.product.findFirst();
    await prisma.inquiry.create({
      data: {
        name: "Dr. Ramesh Sharma",
        email: "rsharma@apollohospitals.com",
        phone: "+91 98765 43210",
        company: "Apollo Hospitals",
        industry: "Healthcare",
        message: "Interested in bulk procurement of hospital beds for our new wing.",
        productId: firstProduct?.id,
        status: "in_progress",
      },
    });
    console.log("✅ Seeded sample inquiry");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
