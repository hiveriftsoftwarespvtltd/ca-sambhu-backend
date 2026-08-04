import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Insight, InsightDocument } from "./schemas/insight.schema";
import { CreateInsightDto } from "./dto/create-insight.dto";
import { UpdateInsightDto } from "./dto/update-insight.dto";

@Injectable()
export class InsightsService {
  constructor(
    @InjectModel(Insight.name) private insightModel: Model<InsightDocument>,
  ) {}

  private async generateSlug(title: string): Promise<string> {
    const baseSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const existing = await this.insightModel.findOne({ slug: baseSlug }).exec();
    if (existing) {
      return `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }
    return baseSlug;
  }

  async create(createInsightDto: CreateInsightDto): Promise<InsightDocument> {
    try {
      const slug = createInsightDto.slug || (await this.generateSlug(createInsightDto.title));
      const newInsight = new this.insightModel({
        ...createInsightDto,
        slug,
      });
      return await newInsight.save();
    } catch (error: any) {
      console.error("Error creating insight:", error);
      if (error.code === 11000) {
        throw new BadRequestException("An insight with a similar title already exists.");
      }
      throw new BadRequestException(error.message || "Failed to create insight.");
    }
  }

  async findAll(category?: string, search?: string): Promise<InsightDocument[]> {
    const filter: any = { isActive: true };
    if (category && category !== "All") {
      filter.category = category;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { summary: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }
    return this.insightModel.find(filter).sort({ createdAt: -1 }).exec();
  }

  async findAllAdmin(): Promise<InsightDocument[]> {
    return this.insightModel.find().sort({ createdAt: -1 }).exec();
  }

  async findBySlug(slug: string): Promise<InsightDocument> {
    const insight = await this.insightModel.findOne({ slug, isActive: true }).exec();
    if (!insight) {
      throw new NotFoundException(`Insight with slug '${slug}' not found`);
    }
    return insight;
  }

  async findOne(id: string): Promise<InsightDocument> {
    const insight = await this.insightModel.findById(id).exec();
    if (!insight) {
      throw new NotFoundException(`Insight with ID '${id}' not found`);
    }
    return insight;
  }

  async update(id: string, updateInsightDto: UpdateInsightDto): Promise<InsightDocument> {
    if (updateInsightDto.title && !updateInsightDto.slug) {
      updateInsightDto.slug = await this.generateSlug(updateInsightDto.title);
    }
    const updated = await this.insightModel
      .findByIdAndUpdate(id, updateInsightDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Insight with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.insightModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Insight with ID '${id}' not found`);
    }
    return { message: "Insight deleted successfully" };
  }

  async seedDefaults(): Promise<Insight[]> {
    try {
      const defaultInsights = [
        {
          category: "GST",
          date: "June 18, 2026",
          title: "GST Return Due Date Extended for May 2026",
          summary: "The Central Board of Indirect Taxes and Customs (CBIC) has extended the due date for filing GSTR-3B for the tax period of May 2026 due to technical difficulties faced by taxpayers on the GST portal.",
          content: "In response to technical representation from taxpayers and professional associations, the CBIC has officially extended the due date for filing GSTR-3B for May 2026 from June 20, 2026, to June 25, 2026. This extension applies to all taxpayers registered under the regular scheme. Taxpayers are advised to file within the extended timeline to prevent interest charges and late fees.",
          source: "Source: Official Government Circular Gazettes",
          featuredImage: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&h=400&q=80",
          slug: "gst-due-date-extension-may-2026"
        },
        {
          category: "Income Tax",
          date: "June 10, 2026",
          title: "New Rule Mandates Disclosing Foreign Bank Accounts in ITR",
          summary: "The Income Tax Department has updated the ITR forms for FY 2025-26 (AY 2026-27), introducing stricter compliance requirements regarding foreign asset disclosure.",
          content: "Under the new schedule FA (Foreign Assets), taxpayers holding beneficial interest in foreign assets, overseas bank accounts, or equity investments in foreign companies must disclose detailed transaction histories and closing balances. Failure to disclose foreign assets can lead to a penalty of ₹10 Lakhs under the Black Money Act, even if the income is fully taxed.",
          source: "Source: CBDT Notification Circulars",
          featuredImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&h=400&q=80",
          slug: "foreign-bank-accounts-disclosure-itr"
        },
        {
          category: "TDS",
          date: "May 28, 2026",
          title: "TDS Rate Reduction on Rent & Professional Fees Announced",
          summary: "The Finance Ministry has revised the TDS rates for specific services under Sections 194I and 194J to support small businesses.",
          content: "To improve liquidity for MSMEs, the TDS rates under Section 194J (fees for professional services) have been reduced from 10% to 5% for specified categories. Similarly, TDS on rent of plant and machinery has been rationalized. These rates are effective from the current fiscal quarter.",
          source: "Source: Ministry of Finance Press Release",
          featuredImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&h=400&q=80",
          slug: "tds-rate-reduction-rent-professional-fees"
        },
        {
          category: "Company Law",
          date: "May 15, 2026",
          title: "MCA Extends Timeline for Filing Form ACTIVE (INC-22A)",
          summary: "The Ministry of Corporate Affairs (MCA) has released a circular extending the timeline for completing director KYC and active company filings.",
          content: "To assist companies in adapting to the new MCA V3 portal version, the ministry has extended the deadline for filing Form ACTIVE (INC-22A) without late fees until August 31, 2026. Companies failing to register this form will face a penalty of ₹10,000.",
          source: "Source: Ministry of Corporate Affairs (MCA)",
          featuredImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=400&q=80",
          slug: "mca-timeline-extension-active-form"
        },
        {
          category: "GST",
          date: "April 30, 2026",
          title: "E-invoicing Threshold Lowered to ₹1 Crore for Businesses",
          summary: "Effective from June 1, 2026, the government will mandate GST e-invoicing for all businesses with a turnover exceeding ₹1 Crore.",
          content: "The GST Council has approved lowering the aggregate turnover threshold for mandatory e-invoice generation from ₹5 Crore to ₹1 Crore. Businesses falling into this category must integrate their ERP or billing systems with the Invoice Registration Portal (IRP).",
          source: "Source: GSTN Advisory Board",
          featuredImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=400&q=80",
          slug: "e-invoicing-threshold-lowered-1-crore"
        },
        {
          category: "Startups",
          date: "April 12, 2026",
          title: "Tax Exemption Scheme for DPIIT Registered Startups Extended",
          summary: "The Union Budget has extended the period of tax holiday eligibility for eligible startups under Section 80-IAC.",
          content: "Startups registered with the Department for Promotion of Industry and Internal Trade (DPIIT) can now avail of a 100% tax holiday on profits for any 3 consecutive years out of the first 10 years of incorporation. The eligibility window for startup incorporation has been extended to March 31, 2027.",
          source: "Source: DPIIT Ministry Gazette",
          featuredImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&h=400&q=80",
          slug: "tax-exemption-dpiit-startups-extended"
        }
      ];

      for (const item of defaultInsights) {
        try {
          await this.insightModel.updateOne(
            { slug: item.slug },
            { $set: item },
            { upsert: true }
          );
        } catch (e) {
          console.error("Single item seed error:", e);
        }
      }

      return this.insightModel.find().sort({ createdAt: -1 }).exec();
    } catch (err) {
      console.error("Error in seedDefaults (Insights):", err);
      throw err;
    }
  }
}
