import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ArticleDocument = Article & Document;

@Schema({ _id: false })
export class TocItem {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  text: string;
}

const TocItemSchema = SchemaFactory.createForClass(TocItem);

@Schema({ collection: 'articles', timestamps: true })
export class Article {
  @Prop({ required: true, unique: true, trim: true })
  slug: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true, default: "Tax Planning" })
  category: string;

  @Prop({ required: true, trim: true, default: "August 2026" })
  date: string;

  @Prop({ default: "5 min read" })
  readTime: string;

  @Prop({ default: "CA Shambhu Kumar & Team" })
  author: string;

  @Prop({ required: true, trim: true })
  excerpt: string;

  @Prop({ default: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&h=630&q=80" })
  featuredImage: string;

  @Prop({ type: [TocItemSchema], default: [] })
  toc: TocItem[];

  @Prop({ required: true, trim: true })
  content: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
