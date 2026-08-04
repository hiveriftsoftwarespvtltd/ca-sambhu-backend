import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ComplianceService } from "./compliance.service";
import { ComplianceController } from "./compliance.controller";
import { Compliance, ComplianceSchema } from "./schemas/compliance.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Compliance.name, schema: ComplianceSchema }]),
  ],
  controllers: [ComplianceController],
  providers: [ComplianceService],
  exports: [ComplianceService],
})
export class ComplianceModule {}
