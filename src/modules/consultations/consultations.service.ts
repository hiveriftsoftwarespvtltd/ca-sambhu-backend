import { Injectable, NotFoundException, BadRequestException, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as nodemailer from "nodemailer";
import { ConfigService } from "@nestjs/config";
import { Consultation, ConsultationDocument } from "./schemas/consultation.schema";
import { CreateConsultationDto } from "./dto/create-consultation.dto";
import { UpdateConsultationDto } from "./dto/update-consultation.dto";

@Injectable()
export class ConsultationsService {
  private readonly logger = new Logger(ConsultationsService.name);
  private transporter: nodemailer.Transporter;

  constructor(
    @InjectModel(Consultation.name) private consultationModel: Model<ConsultationDocument>,
    private configService: ConfigService,
  ) {
    // Initialize Nodemailer SMTP Transporter
    const host = this.configService.get<string>("MAIL_HOST") || "smtp.gmail.com";
    const port = Number(this.configService.get<number>("MAIL_PORT")) || 587;
    const user = this.configService.get<string>("MAIL_USER") || "samunder2611@gmail.com";
    const pass = this.configService.get<string>("MAIL_PASS") || "mduyjcgftdzqkrvg";

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: false,
      auth: {
        user,
        pass,
      },
    });
  }

  private async sendEmailNotification(consultation: Consultation): Promise<void> {
    try {
      const receiverEmail =
        this.configService.get<string>("CONTACT_RECEIVER_EMAIL") ||
        "vineetvineet8006@gmail.com";

      const mailOptions = {
        from: `"CA Shambhu Consultation Portal" <${this.configService.get<string>("MAIL_USER")}>`,
        to: receiverEmail,
        subject: `🚨 New CA Consultation Booking: ${consultation.name} (${consultation.topic})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; rounded-radius: 12px; background-color: #ffffff;">
            <div style="background-color: #0e2a5e; color: #ffffff; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
              <h2 style="margin: 0; color: #cca32b; font-size: 22px;">CA Shambhu Kumar & Co.</h2>
              <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">New Client Advisory Consultation Request</p>
            </div>
            
            <div style="padding: 25px; color: #333333; line-height: 1.6;">
              <h3 style="color: #0e2a5e; border-bottom: 2px solid #cca32b; padding-bottom: 8px;">Client Details:</h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #555555;">Client Name:</td>
                  <td style="padding: 8px 0; color: #0e2a5e; font-weight: bold;">${consultation.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555555;">Phone Number:</td>
                  <td style="padding: 8px 0; color: #0e2a5e; font-weight: bold;"><a href="tel:${consultation.phone}" style="color: #0e2a5e;">${consultation.phone}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555555;">Email Address:</td>
                  <td style="padding: 8px 0;"><a href="mailto:${consultation.email}" style="color: #cca32b;">${consultation.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555555;">Consultation Topic:</td>
                  <td style="padding: 8px 0; color: #854d0e; font-weight: bold;">${consultation.topic}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555555;">Requested Date & Time:</td>
                  <td style="padding: 8px 0; font-weight: bold; color: #15803d;">📅 ${consultation.date} at ⏰ ${consultation.time}</td>
                </tr>
              </table>

              ${
                consultation.message
                  ? `
                <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-left: 4px solid #cca32b; border-radius: 4px;">
                  <strong style="color: #0e2a5e;">Client Message / Query:</strong>
                  <p style="margin: 8px 0 0 0; color: #475569; font-style: italic;">"${consultation.message}"</p>
                </div>
              `
                  : ""
              }

              <div style="margin-top: 30px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px;">
                This message was sent automatically from CA Shambhu Kumar & Co. Consultation Portal.
              </div>
            </div>
          </div>
        `,
      };

      await this.transporter.sendMail(mailOptions);
      this.logger.log(`Consultation notification email sent successfully to ${receiverEmail}`);
    } catch (err) {
      this.logger.error("Failed to send consultation email notification:", err);
      // We log error but don't crash database saving
    }
  }

  async create(createConsultationDto: CreateConsultationDto): Promise<ConsultationDocument> {
    try {
      const newConsultation = new this.consultationModel(createConsultationDto);
      const saved = await newConsultation.save();

      // Trigger Email Notification in background
      this.sendEmailNotification(saved);

      return saved;
    } catch (error: any) {
      this.logger.error("Error creating consultation booking:", error);
      throw new BadRequestException(error.message || "Failed to book consultation.");
    }
  }

  async findAllAdmin(): Promise<ConsultationDocument[]> {
    return this.consultationModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<ConsultationDocument> {
    const consultation = await this.consultationModel.findById(id).exec();
    if (!consultation) {
      throw new NotFoundException(`Consultation booking with ID '${id}' not found`);
    }
    return consultation;
  }

  async update(id: string, updateDto: UpdateConsultationDto): Promise<ConsultationDocument> {
    const updated = await this.consultationModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Consultation booking with ID '${id}' not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.consultationModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Consultation booking with ID '${id}' not found`);
    }
    return { message: "Consultation booking deleted successfully" };
  }
}
