import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { HeroSlide, HeroSlideDocument } from './schemas/hero-slide.schema';
import { CreateHeroSlideDto } from './dto/create-hero-slide.dto';
import { UpdateHeroSlideDto } from './dto/update-hero-slide.dto';

@Injectable()
export class HeroSlidesService {
  constructor(
    @InjectModel(HeroSlide.name) private heroSlideModel: Model<HeroSlideDocument>,
  ) {}

  async create(dto: CreateHeroSlideDto): Promise<HeroSlideDocument> {
    const slide = new this.heroSlideModel(dto);
    return slide.save();
  }

  async findAllActive(): Promise<HeroSlideDocument[]> {
    return this.heroSlideModel
      .find({ isActive: true })
      .sort({ order: 1, createdAt: 1 })
      .exec();
  }

  async findAllAdmin(): Promise<HeroSlideDocument[]> {
    return this.heroSlideModel.find().sort({ order: 1, createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<HeroSlideDocument> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid hero slide ID '${id}'`);
    }
    const slide = await this.heroSlideModel.findById(id).exec();
    if (!slide) {
      throw new NotFoundException(`Hero slide with ID '${id}' not found`);
    }
    return slide;
  }

  async update(id: string, dto: UpdateHeroSlideDto): Promise<HeroSlideDocument> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid hero slide ID '${id}'`);
    }
    const updated = await this.heroSlideModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Hero slide with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid hero slide ID '${id}'`);
    }
    const deleted = await this.heroSlideModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Hero slide with ID '${id}' not found`);
    }
    return { message: 'Hero slide deleted successfully' };
  }

  async seedDefaults(): Promise<HeroSlide[]> {
    const existing = await this.heroSlideModel.countDocuments().exec();
    if (existing > 0) {
      return this.findAllAdmin();
    }

    const defaults = [
      {
        eyebrow: 'CHARTERED ACCOUNTANTS & FINANCIAL ADVISORS',
        title: 'Financial Clarity. Strategic Direction. Sustainable Growth.',
        description:
          'Professional audit, taxation, financial advisory, and business funding services for startups, MSMEs, and growing enterprises.',
        imageUrl:
          'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1920&q=85',
        altText: 'Modern corporate boardroom prepared for financial advisory meetings',
        primaryCtaLabel: 'Schedule Consultation',
        primaryCtaLink: '/consultation',
        secondaryCtaLabel: 'Explore Our Services',
        secondaryCtaLink: '/services',
        order: 1,
        isActive: true,
      },
      {
        eyebrow: 'AUDIT, TAXATION & REGULATORY ADVISORY',
        title: 'Independent Assurance & Disciplined Tax Governance',
        description:
          'Structured statutory audits, GST reconciliation, and corporate compliance designed for clarity and stakeholder trust.',
        imageUrl:
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85',
        altText: 'Financial professionals discussing taxation, audit, and compliance strategy',
        primaryCtaLabel: 'Schedule Consultation',
        primaryCtaLink: '/consultation',
        secondaryCtaLabel: 'Explore Our Services',
        secondaryCtaLink: '/services',
        order: 2,
        isActive: true,
      },
      {
        eyebrow: 'BUSINESS GROWTH & FINANCIAL STRATEGY',
        title: 'Empowering MSMEs & Startups With Financial Clarity',
        description:
          'From entity structuring and DPIIT support to Virtual CFO reporting and project finance documentation.',
        imageUrl:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85',
        altText: 'Contemporary corporate towers symbolizing enterprise growth and capital strategy',
        primaryCtaLabel: 'Schedule Consultation',
        primaryCtaLink: '/consultation',
        secondaryCtaLabel: 'Explore Our Services',
        secondaryCtaLink: '/services',
        order: 3,
        isActive: true,
      },
    ];

    await this.heroSlideModel.insertMany(defaults);
    return this.findAllAdmin();
  }
}
