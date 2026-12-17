import { config } from "dotenv";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

config({ path: ".env.local" });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

async function main() {
  const email = "admin@basalim-consulting.com";
  const user = await prisma.user.findFirst({
    where: { email: { equals: email, mode: "insensitive" } },
    select: {
      id: true,
      email: true,
      role: true,
      password: true,
      onboardingComplete: true,
    },
  });

  if (!user) {
    console.log("ADMIN NOT FOUND — run: npm run db:seed");
    return;
  }

  console.log({
    id: user.id,
    email: user.email,
    role: user.role,
    onboardingComplete: user.onboardingComplete,
    hasPassword: Boolean(user.password),
  });

  // Optional: verify a password WITHOUT storing it in the repo.
  //   PowerShell:  $env:CHECK_ADMIN_PASSWORD="..."; npx tsx scripts/check-admin.ts
  const candidate = process.env.CHECK_ADMIN_PASSWORD;
  if (user.password && candidate) {
    const ok = await bcrypt.compare(candidate, user.password);
    console.log("CHECK_ADMIN_PASSWORD matches:", ok);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
