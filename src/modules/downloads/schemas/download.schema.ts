import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type DownloadDocument = Download & Document;

@Schema({ collection: 'downloads', timestamps: true })
export class Download {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true, default: "PDF" })
  format: string;

  @Prop({ required: true, trim: true, default: "1.5 MB" })
  size: string;

  @Prop({ required: true, trim: true, default: "Checklists" })
  category: string;

  @Prop({ default: "#" })
  link: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const DownloadSchema = SchemaFactory.createForClass(Download);
