import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { InsightsService } from "./insights.service";
import { InsightsController } from "./insights.controller";
import { Insight, InsightSchema } from "./schemas/insight.schema";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Insight.name, schema: InsightSchema }]),
  ],
  controllers: [InsightsController],
  providers: [InsightsService],
  exports: [InsightsService],
})
export class InsightsModule {}
