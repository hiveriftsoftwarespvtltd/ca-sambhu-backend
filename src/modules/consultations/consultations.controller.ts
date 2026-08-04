import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
} from "@nestjs/common";
import { ConsultationsService } from "./consultations.service";
import { CreateConsultationDto } from "./dto/create-consultation.dto";
import { UpdateConsultationDto } from "./dto/update-consultation.dto";
import { Public } from "../../common/decorators/public.decorator";

@Controller(["consultations", "consultation"])
export class ConsultationsController {
  constructor(private readonly consultationsService: ConsultationsService) {}

  @Public()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createConsultationDto: CreateConsultationDto) {
    const data = await this.consultationsService.create(createConsultationDto);
    return {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: "Consultation booked successfully",
      data,
    };
  }

  @Public()
  @Get("admin/all")
  async findAllAdmin() {
    const data = await this.consultationsService.findAllAdmin();
    return {
      success: true,
      statusCode: HttpStatus.OK,
      data,
    };
  }

  @Public()
  @Get(":id")
  async findOne(@Param("id") id: string) {
    const data = await this.consultationsService.findOne(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      data,
    };
  }

  @Public()
  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updateConsultationDto: UpdateConsultationDto,
  ) {
    const data = await this.consultationsService.update(id, updateConsultationDto);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: "Consultation updated successfully",
      data,
    };
  }

  @Public()
  @Delete(":id")
  async remove(@Param("id") id: string) {
    const result = await this.consultationsService.remove(id);
    return {
      success: true,
      statusCode: HttpStatus.OK,
      message: result.message,
    };
  }
}
