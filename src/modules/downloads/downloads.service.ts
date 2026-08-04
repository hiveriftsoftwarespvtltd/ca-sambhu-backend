import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Download, DownloadDocument } from "./schemas/download.schema";
import { CreateDownloadDto } from "./dto/create-download.dto";
import { UpdateDownloadDto } from "./dto/update-download.dto";

@Injectable()
export class DownloadsService {
  constructor(
    @InjectModel(Download.name) private downloadModel: Model<DownloadDocument>,
  ) {}

  async create(createDownloadDto: CreateDownloadDto): Promise<DownloadDocument> {
    const newDownload = new this.downloadModel(createDownloadDto);
    return newDownload.save();
  }

  async findAll(category?: string, search?: string): Promise<DownloadDocument[]> {
    const filter: any = { isActive: true };
    if (category && category !== "All") {
      filter.category = category;
    }
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }
    return this.downloadModel.find(filter).sort({ createdAt: -1 }).exec();
  }

  async findAllAdmin(): Promise<DownloadDocument[]> {
    return this.downloadModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<DownloadDocument> {
    const download = await this.downloadModel.findById(id).exec();
    if (!download) {
      throw new NotFoundException(`Download resource with ID '${id}' not found`);
    }
    return download;
  }

  async update(id: string, updateDownloadDto: UpdateDownloadDto): Promise<DownloadDocument> {
    const updated = await this.downloadModel
      .findByIdAndUpdate(id, updateDownloadDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Download resource with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.downloadModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Download resource with ID '${id}' not found`);
    }
    return { message: "Resource deleted successfully" };
  }

  async seedDefaults(): Promise<Download[]> {
    try {
      const existing = await this.downloadModel.find().exec();
      if (existing && existing.length > 0) {
        return existing;
      }

      const defaultDownloads = [
        { title: "New Pvt Ltd Registration Checklist", format: "PDF", size: "1.2 MB", category: "Checklists", link: "#", isActive: true },
        { title: "GST ITC Reconciliation Worksheet", format: "XLSX", size: "2.5 MB", category: "Worksheets", link: "#", isActive: true },
        { title: "Tax Audit Documentation Guide", format: "PDF", size: "980 KB", category: "Guides", link: "#", isActive: true },
        { title: "Startup Compliance Monthly Calendar", format: "PDF", size: "1.8 MB", category: "Calendars", link: "#", isActive: true },
      ];

      for (const item of defaultDownloads) {
        await this.downloadModel.create(item);
      }

      return this.downloadModel.find().sort({ createdAt: -1 }).exec();
    } catch (err) {
      console.error("Error in seedDefaults (Downloads):", err);
      throw err;
    }
  }
}
