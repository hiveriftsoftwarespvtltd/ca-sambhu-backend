import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { UsersService } from "./modules/users/users.service";
import { ConfigService } from "@nestjs/config";
import * as bcrypt from "bcryptjs";
import { Logger } from "@nestjs/common";

async function bootstrap() {
  const logger = new Logger("SeedScript");
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);
  const configService = app.get(ConfigService);

  const adminEmail = configService.get<string>("admin.email") || "admin@shambhukumar.co.in";
  const adminPassword = configService.get<string>("admin.password") || "admin123";
  const adminName = configService.get<string>("admin.name") || "CA Shambhu Kumar Admin";

  const existingAdmin = await usersService.findByEmail(adminEmail);

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await usersService.create({
      email: adminEmail,
      password: hashedPassword,
      name: adminName,
      role: "admin",
      isActive: true,
    });
    logger.log(`✅ Default admin created: ${adminEmail} / ${adminPassword}`);
  } else {
    logger.log(`ℹ️ Admin account already exists: ${adminEmail}`);
  }

  await app.close();
}

bootstrap();
