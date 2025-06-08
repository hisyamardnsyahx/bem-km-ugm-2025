import { Department, PrismaClient } from '@prisma/client';
import { hash } from 'argon2';
const prisma = new PrismaClient();
async function main() {
  await prisma.user.upsert({
    where: { email: 'alice@prisma.io' },
    update: {},
    create: {
      fullname: 'Admin Litbang',
      email: 'litbang@admin.com',
      username: 'litbang',
      password: await hash('adminLitbang123'),
      department: Department.LITBANG,
    },
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
