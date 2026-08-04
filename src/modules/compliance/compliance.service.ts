import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Compliance, ComplianceDocument } from "./schemas/compliance.schema";
import { CreateComplianceDto } from "./dto/create-compliance.dto";
import { UpdateComplianceDto } from "./dto/update-compliance.dto";

@Injectable()
export class ComplianceService {
  constructor(
    @InjectModel(Compliance.name) private complianceModel: Model<ComplianceDocument>,
  ) {}

  async create(createComplianceDto: CreateComplianceDto): Promise<ComplianceDocument> {
    const newEvent = new this.complianceModel(createComplianceDto);
    return newEvent.save();
  }

  async findAll(category?: string, search?: string): Promise<ComplianceDocument[]> {
    const filter: any = { isActive: true };
    if (category && category !== "All") {
      filter.category = category;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    return this.complianceModel.find(filter).sort({ createdAt: -1 }).exec();
  }

  async findAllAdmin(): Promise<ComplianceDocument[]> {
    return this.complianceModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<ComplianceDocument> {
    const item = await this.complianceModel.findById(id).exec();
    if (!item) {
      throw new NotFoundException(`Compliance event with ID '${id}' not found`);
    }
    return item;
  }

  async update(id: string, updateComplianceDto: UpdateComplianceDto): Promise<ComplianceDocument> {
    const updated = await this.complianceModel
      .findByIdAndUpdate(id, updateComplianceDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Compliance event with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.complianceModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Compliance event with ID '${id}' not found`);
    }
    return { message: "Compliance event deleted successfully" };
  }

  async seedDefaults(): Promise<Compliance[]> {
    try {
      const existing = await this.complianceModel.find().exec();
      if (existing && existing.length > 0) {
        return existing;
      }

      const defaultEvents = [
        {
          title: "TDS Payment Deposit",
          date: "July 07, 2026",
          category: "TDS",
          description: "Due date for depositing Tax Deducted at Source (TDS) for the month of June 2026.",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "GST GSTR-1 Filing (Monthly)",
          date: "July 11, 2026",
          category: "GST",
          description: "Due date for filing outward supplies statement in Form GSTR-1 for June 2026 (Monthly filers).",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "GST GSTR-3B Filing (Monthly)",
          date: "July 20, 2026",
          category: "GST",
          description: "Due date for filing monthly summary return GSTR-3B along with tax payments for June 2026.",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "TDS Quarterly Return (Q1 FY 2026-27)",
          date: "July 31, 2026",
          category: "TDS",
          description: "Due date for filing quarterly TDS statements (Form 24Q, 26Q, 27Q) for the quarter ending June 30, 2026.",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "Income Tax Return (ITR) Filing - Non-Audited Cases",
          date: "July 31, 2026",
          category: "Income Tax",
          description: "Due date for filing Income Tax Returns for individuals, HUFs, and non-audited businesses for FY 2025-26.",
          status: "Critical",
          isActive: true,
        },
        {
          title: "Tax Audit Report Filing (Sec 44AB)",
          date: "September 30, 2026",
          category: "Income Tax",
          description: "Due date for uploading the Tax Audit Report in Form 3CD for taxpayers liable to audit under Section 44AB.",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "ITR Filing - Audited Cases & Corporates",
          date: "October 31, 2026",
          category: "Income Tax",
          description: "Due date for filing Income Tax Returns for companies and audited entities for FY 2025-26.",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "ROC Form AOC-4 Filing",
          date: "October 30, 2026",
          category: "Company Law",
          description: "Due date for filing audited financial statements with ROC in Form AOC-4 within 30 days of the AGM.",
          status: "Upcoming",
          isActive: true,
        },
        {
          title: "ROC Form MGT-7 Filing",
          date: "November 29, 2026",
          category: "Company Law",
          description: "Due date for filing annual return with ROC in Form MGT-7 within 60 days of the AGM.",
          status: "Upcoming",
          isActive: true,
        },
      ];

      for (const item of defaultEvents) {
        await this.complianceModel.create(item);
      }

      return this.complianceModel.find().sort({ createdAt: -1 }).exec();
    } catch (err) {
      console.error("Error in seedDefaults (Compliance):", err);
      throw err;
    }
  }
}
