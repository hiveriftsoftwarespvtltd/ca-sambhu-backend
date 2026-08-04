import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ComplianceDocument = Compliance & Document;

@Schema({ collection: 'compliance', timestamps: true })
export class Compliance {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  date: string;

  @Prop({ required: true, trim: true, default: "GST" })
  category: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({ required: true, trim: true, default: "Upcoming" })
  status: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const ComplianceSchema = SchemaFactory.createForClass(Compliance);
