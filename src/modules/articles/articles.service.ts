import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Article, ArticleDocument } from "./schemas/article.schema";
import { CreateArticleDto } from "./dto/create-article.dto";
import { UpdateArticleDto } from "./dto/update-article.dto";

@Injectable()
export class ArticlesService {
  constructor(
    @InjectModel(Article.name) private articleModel: Model<ArticleDocument>,
  ) {}

  private async generateSlug(title: string): Promise<string> {
    const baseSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const existing = await this.articleModel.findOne({ slug: baseSlug }).exec();
    if (existing) {
      return `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }
    return baseSlug;
  }

  async create(createArticleDto: CreateArticleDto): Promise<ArticleDocument> {
    try {
      const slug = createArticleDto.slug || (await this.generateSlug(createArticleDto.title));
      const newArticle = new this.articleModel({
        ...createArticleDto,
        slug,
      });
      return await newArticle.save();
    } catch (error: any) {
      console.error("Error creating article:", error);
      if (error.code === 11000) {
        throw new BadRequestException("An article with a similar title already exists.");
      }
      throw new BadRequestException(error.message || "Failed to create article.");
    }
  }

  async findAll(category?: string, search?: string): Promise<ArticleDocument[]> {
    const filter: any = { isActive: true };
    if (category && category !== "All") {
      filter.category = category;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }
    return this.articleModel.find(filter).sort({ createdAt: -1 }).exec();
  }

  async findAllAdmin(): Promise<ArticleDocument[]> {
    return this.articleModel.find().sort({ createdAt: -1 }).exec();
  }

  async findBySlug(slug: string): Promise<ArticleDocument> {
    const article = await this.articleModel.findOne({ slug, isActive: true }).exec();
    if (!article) {
      throw new NotFoundException(`Article with slug '${slug}' not found`);
    }
    return article;
  }

  async findOne(id: string): Promise<ArticleDocument> {
    const article = await this.articleModel.findById(id).exec();
    if (!article) {
      throw new NotFoundException(`Article with ID '${id}' not found`);
    }
    return article;
  }

  async update(id: string, updateArticleDto: UpdateArticleDto): Promise<ArticleDocument> {
    if (updateArticleDto.title && !updateArticleDto.slug) {
      updateArticleDto.slug = await this.generateSlug(updateArticleDto.title);
    }
    const updated = await this.articleModel
      .findByIdAndUpdate(id, updateArticleDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Article with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.articleModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Article with ID '${id}' not found`);
    }
    return { message: "Article deleted successfully" };
  }

  async seedDefaults(): Promise<Article[]> {
    try {
      const defaultArticles = [
        {
          slug: "complete-guide-gst-registration-small-business",
          category: "GST",
          date: "June 20, 2026",
          readTime: "6 min read",
          author: "CA Shambhu Kumar & Team",
          title: "A Complete Guide to GST Registration for Small Businesses in India",
          excerpt: "Learn everything about eligibility, documentation, registration steps, and common mistakes to avoid when registering under the GST regime.",
          featuredImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&h=630&q=80",
          toc: [
            { id: "introduction", text: "Introduction" },
            { id: "who-needs-gst", text: "Who Needs Mandatory GST Registration?" },
            { id: "benefits-of-registration", text: "Benefits of Voluntary Registration" },
            { id: "documents-required", text: "Required Documents Checklist" },
            { id: "common-mistakes", text: "Common Mistakes to Avoid" },
            { id: "conclusion", text: "Conclusion & Next Steps" }
          ],
          content: `## Introduction\n\nRegistering under the Goods and Services Tax (GST) is one of the most significant steps for small businesses in India.\n\n## Who Needs Mandatory GST Registration?\n\nUnder Indian tax law, GST registration is compulsory for businesses exceeding 40 Lakhs turnover.`
        },
        {
          slug: "old-vs-new-tax-regime-fy-2026-27",
          category: "Tax Planning",
          date: "June 12, 2026",
          readTime: "8 min read",
          author: "CA Shambhu Kumar",
          title: "Old vs New Tax Regime: Which One Should You Choose in FY 2026-27?",
          excerpt: "An in-depth analysis of the tax slabs, exemptions, and deductions available under both regimes to help you make the right choice.",
          featuredImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&h=630&q=80",
          toc: [
            { id: "overview", text: "Overview of Both Tax Regimes" },
            { id: "new-regime-slabs", text: "New Tax Regime Slabs & Benefits" }
          ],
          content: `## Overview of Both Tax Regimes\n\nWith the introduction of dual tax structures in India, taxpayers face a crucial choice every year.`
        },
        {
          slug: "register-private-limited-company-india-step-by-step",
          category: "Startups",
          date: "June 05, 2026",
          readTime: "7 min read",
          author: "CA Shambhu Kumar & Team",
          title: "How to Register a Private Limited Company in India: Step-by-Step",
          excerpt: "Thinking of starting a startup? Here is a simple, comprehensive walkthrough of the company incorporation process under the MCA guidelines.",
          featuredImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&h=630&q=80",
          toc: [
            { id: "why-pvt-ltd", text: "Why Choose a Private Limited Company?" }
          ],
          content: `## Why Choose a Private Limited Company?\n\nWhen launching a new business, choosing the structure determines your fundraising capabilities.`
        }
      ];

      for (const item of defaultArticles) {
        await this.articleModel.updateOne(
          { slug: item.slug },
          { $set: item },
          { upsert: true }
        );
      }

      return this.articleModel.find().sort({ createdAt: -1 }).exec();
    } catch (err) {
      console.error("Error in seedDefaults (Articles):", err);
      throw err;
    }
  }
}
