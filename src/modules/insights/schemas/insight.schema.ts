import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type InsightDocument = Insight & Document;

@Schema({ collection: 'insights', timestamps: true })
export class Insight {
  @Prop({ required: true, unique: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true, default: "GST" })
  category: string;

  @Prop({ required: true, trim: true, default: "August 2026" })
  date: string;

  @Prop({ required: true, trim: true })
  summary: string;

  @Prop({ required: true, trim: true })
  content: string;

  @Prop({ default: "Source: Official Government Circular Gazettes" })
  source: string;

  @Prop({ default: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&h=400&q=80" })
  featuredImage: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const InsightSchema = SchemaFactory.createForClass(Insight);
