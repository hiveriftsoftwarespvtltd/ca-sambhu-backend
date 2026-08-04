import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { DownloadsService } from "./downloads.service";
import { CreateDownloadDto } from "./dto/create-download.dto";
import { UpdateDownloadDto } from "./dto/update-download.dto";
import { Public } from "../../common/decorators/public.decorator";

@Controller(["downloads", "downloadable-resources"])
export class DownloadsController {
  constructor(private readonly downloadsService: DownloadsService) {}

  @Public()
  @Get()
  async findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.downloadsService.findAll(category, search);
  }

  @Get("admin/all")
  async findAllAdmin() {
    return this.downloadsService.findAllAdmin();
  }

  @Public()
  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.downloadsService.findOne(id);
  }

  @Post()
  async create(@Body() createDownloadDto: CreateDownloadDto) {
    return this.downloadsService.create(createDownloadDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateDownloadDto: UpdateDownloadDto,
  ) {
    return this.downloadsService.update(id, updateDownloadDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.downloadsService.remove(id);
  }

  @Public()
  @Post("seed")
  async seed() {
    return this.downloadsService.seedDefaults();
  }
}
