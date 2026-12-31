import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type HeroSlideDocument = HeroSlide & Document;

@Schema({ collection: 'hero_slides', timestamps: true })
export class HeroSlide {
  @Prop({ required: true, trim: true })
  eyebrow: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({ required: true, trim: true })
  imageUrl: string;

  @Prop({ trim: true, default: '' })
  altText: string;

  @Prop({ trim: true, default: 'Schedule Consultation' })
  primaryCtaLabel: string;

  @Prop({ trim: true, default: '/consultation' })
  primaryCtaLink: string;

  @Prop({ trim: true, default: 'Explore Our Services' })
  secondaryCtaLabel: string;

  @Prop({ trim: true, default: '/services' })
  secondaryCtaLink: string;

  @Prop({ default: 0 })
  order: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const HeroSlideSchema = SchemaFactory.createForClass(HeroSlide);
