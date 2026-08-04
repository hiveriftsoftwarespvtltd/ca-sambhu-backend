import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Faq, FaqDocument } from "./schemas/faq.schema";
import { CreateFaqDto } from "./dto/create-faq.dto";
import { UpdateFaqDto } from "./dto/update-faq.dto";

@Injectable()
export class FaqsService {
  constructor(
    @InjectModel(Faq.name) private faqModel: Model<FaqDocument>,
  ) {}

  async create(createFaqDto: CreateFaqDto): Promise<FaqDocument> {
    const createdFaq = new this.faqModel(createFaqDto);
    return createdFaq.save();
  }

  async findAll(category?: string, search?: string): Promise<FaqDocument[]> {
    const filter: any = { isActive: true };
    if (category && category !== "All") {
      filter.category = category;
    }
    if (search) {
      filter.$or = [
        { question: { $regex: search, $options: "i" } },
        { answer: { $regex: search, $options: "i" } },
      ];
    }
    return this.faqModel.find(filter).sort({ order: 1, createdAt: -1 }).exec();
  }

  async findAllAdmin(): Promise<FaqDocument[]> {
    return this.faqModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<FaqDocument> {
    const faq = await this.faqModel.findById(id).exec();
    if (!faq) {
      throw new NotFoundException(`FAQ with ID ${id} not found`);
    }
    return faq;
  }

  async update(id: string, updateFaqDto: UpdateFaqDto): Promise<FaqDocument> {
    const updatedFaq = await this.faqModel
      .findByIdAndUpdate(id, updateFaqDto, { new: true })
      .exec();
    if (!updatedFaq) {
      throw new NotFoundException(`FAQ with ID ${id} not found`);
    }
    return updatedFaq;
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.faqModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`FAQ with ID ${id} not found`);
    }
    return { message: "FAQ deleted successfully" };
  }

  async seedDefaults(): Promise<Faq[]> {
    try {
      const existing = await this.faqModel.find().exec();
      if (existing && existing.length > 0) {
        return existing;
      }

      const defaultFaqs = [
        {
          category: "GST & Indirect Tax",
          question: "Who is required to obtain GST Registration in India?",
          answer: "GST registration is mandatory for businesses whose aggregate turnover exceeds ₹40 Lakhs for goods (₹20 Lakhs for Special Category States) or ₹20 Lakhs for services (₹10 Lakhs for Special Category States). Additionally, e-commerce sellers, casual taxable persons, and entities engaged in inter-state supply must register regardless of turnover.",
          order: 1,
          isActive: true,
        },
        {
          category: "GST & Indirect Tax",
          question: "What are the consequences of late filing of GSTR-1 and GSTR-3B?",
          answer: "Late filing attracts a late fee of ₹50 per day (₹20 per day for NIL returns) subject to a maximum cap per return. In addition, 18% per annum interest is levied on net unpaid tax liability for delayed payments.",
          order: 2,
          isActive: true,
        },
        {
          category: "Income Tax & ITR",
          question: "What is the turnover threshold for a Tax Audit under Section 44AB?",
          answer: "A tax audit applies to businesses with turnover exceeding ₹1 Crore (or ₹10 Crore if total cash receipts and cash payments do not exceed 5% of total transactions). For professionals, tax audit applies if gross receipts exceed ₹50 Lakhs.",
          order: 3,
          isActive: true,
        },
        {
          category: "Company & ROC Compliance",
          question: "What are the essential annual ROC filings for a Private Limited Company?",
          answer: "A Private Limited Company must file Form AOC-4 (Financial Statements) within 30 days of AGM and Form MGT-7/7A (Annual Return) within 60 days of AGM. Director KYC (Form DIR-3 KYC) and Form MSME-1 / DPT-3 are also mandatory annually.",
          order: 4,
          isActive: true,
        },
        {
          category: "Audits & Financials",
          question: "What is the objective of an Internal Audit vs a Statutory Audit?",
          answer: "A Statutory Audit is mandatory under law to provide an independent opinion on the truth and fairness of financial statements for shareholders and regulators. An Internal Audit is an operational review aimed at strengthening internal controls.",
          order: 5,
          isActive: true,
        },
        {
          category: "Payroll & Bookkeeping",
          question: "When is EPF and ESIC registration mandatory for employers?",
          answer: "EPF registration is mandatory for establishments employing 20 or more persons. ESIC registration is mandatory for establishments employing 10 or more persons earning gross monthly wages up to ₹21,000.",
          order: 6,
          isActive: true,
        },
      ];

      for (const faqData of defaultFaqs) {
        await this.faqModel.updateOne(
          { question: faqData.question },
          { $set: faqData },
          { upsert: true }
        );
      }

      return this.faqModel.find().sort({ order: 1 }).exec();
    } catch (error) {
      console.error("Error in seedDefaults:", error);
      throw error;
    }
  }
}
