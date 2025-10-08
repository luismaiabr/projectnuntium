const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  // 1) Categories
  const categories = [
    { name: 'Eletrônicos' },
    { name: 'Vestuário' },
    { name: 'Alimentos' },
  ];

  const createdCategories = {};
  for (const c of categories) {
    const cat = await prisma.productCategory.upsert({
      where: { name: c.name },
      update: {},
      create: c,
    });
    createdCategories[c.name] = cat.id;
  }

  // 2) Situations
  const situations = [
    { name: 'Ativo' },
    { name: 'Inativo' },
  ];

  const createdSituations = {};
  for (const s of situations) {
    const sit = await prisma.situation.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
    createdSituations[s.name] = sit.id;
  }

  // 3) Users (senha hasheada)
  const users = [
    { name: 'Admin', email: 'adriano@gmail.com.com', password: 'secure', situationName: 'Ativo' },
    { name: 'Ana', email: 'ana@gmail.com', password: 'secure', situationName: 'Ativo' },
  ];

  for (const u of users) {
    const hashed = await bcrypt.hash(u.password, 10);
    await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, password: hashed, situationId: createdSituations[u.situationName] },
      create: {
        name: u.name,
        email: u.email,
        password: hashed,
        situationId: createdSituations[u.situationName],
      },
    });
  }

  // 4) Products
  // 4) Products
  const products = [
    { name: 'Smartphone X', category: 'Eletrônicos', situation: 'Ativo' },
    { name: 'Camiseta Y', category: 'Vestuário', situation: 'Ativo' },
  ];

  for (const p of products) {
    // First, check if a product with this name already exists
    const existingProduct = await prisma.product.findFirst({
      where: { name: p.name },
    });

    // If it does NOT exist (!existingProduct), then create it
    if (!existingProduct) {
      await prisma.product.create({
        data: {
          name: p.name,
          productCategoryId: createdCategories[p.category],
          situationId: createdSituations[p.situation],
        },
      });
      console.log(`Created new product: ${p.name}`);
    } else {
      // Optional: If it already exists, you can just log it or even update it
      console.log(`Product "${p.name}" already exists. Skipping creation.`);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });