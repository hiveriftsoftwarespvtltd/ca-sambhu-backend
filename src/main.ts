import * as express from "express";
import { join } from "path";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";

async function bootstrap() {
  const logger = new Logger("Bootstrap");
  const app = await NestFactory.create(AppModule);

  // Serve uploaded static files
  app.use("/uploads", express.static(join(process.cwd(), "uploads")));

  const configService = app.get(ConfigService);
  const port = configService.get<number>("port") || 5000;

  // Global prefix for all API routes
  app.setGlobalPrefix("api");

  // Enable Cross-Origin Resource Sharing (CORS)
  const frontendUrl = configService.get<string>("frontendUrl");
  const allowedOrigins = [
    frontendUrl,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "https://shambhukumar.co.in",
    "https://www.shambhukumar.co.in",
    "https://api.shambhukumar.co.in",
  ].filter(Boolean);

  app.enableCors({
    origin: (origin, callback) => {
      // Explicitly allow https://shambhukumar.co.in and any subdomains
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.includes("shambhukumar.co.in") ||
        process.env.NODE_ENV !== "production"
      ) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"],
    credentials: true,
  });

  // Enable global DTO validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(port);
  logger.log(`===================================================`);
  logger.log(` CA Shambhu API Server is running successfully!`);
  logger.log(` URL: http://localhost:${port}/api`);
  logger.log(`===================================================`);
}

bootstrap();
