import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ConsultationDocument = Consultation & Document;

@Schema({ collection: 'consultations', timestamps: true })
export class Consultation {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  phone: string;

  @Prop({ required: true, trim: true, default: "General Financial Consultation" })
  topic: string;

  @Prop({ required: true, trim: true })
  date: string;

  @Prop({ required: true, trim: true })
  time: string;

  @Prop({ trim: true, default: "" })
  message: string;

  @Prop({ default: "Pending" })
  status: string;
}

export const ConsultationSchema = SchemaFactory.createForClass(Consultation);
