import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from "@nestjs/core";

import configuration from "./config/configuration";
import { getDatabaseConfig } from "./config/database.config";
import { AppController } from "./app.controller";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { TransformInterceptor } from "./common/interceptors/transform.interceptor";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";
import { RolesGuard } from "./common/guards/roles.guard";
import { UsersModule } from "./modules/users/users.module";
import { AuthModule } from "./modules/auth/auth.module";
import { FaqsModule } from "./modules/faqs/faqs.module";
import { ArticlesModule } from "./modules/articles/articles.module";
import { DownloadsModule } from "./modules/downloads/downloads.module";
import { ComplianceModule } from "./modules/compliance/compliance.module";
import { InsightsModule } from "./modules/insights/insights.module";
import { UploadModule } from "./modules/upload/upload.module";
import { ConsultationsModule } from "./modules/consultations/consultations.module";
import { HeroSlidesModule } from "./modules/hero-slides/hero-slides.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: getDatabaseConfig,
    }),
    UsersModule,
    AuthModule,
    FaqsModule,
    ArticlesModule,
    DownloadsModule,
    ComplianceModule,
    InsightsModule,
    UploadModule,
    ConsultationsModule,
    HeroSlidesModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule { }
