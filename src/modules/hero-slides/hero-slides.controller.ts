import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { HeroSlidesService } from './hero-slides.service';
import { CreateHeroSlideDto } from './dto/create-hero-slide.dto';
import { UpdateHeroSlideDto } from './dto/update-hero-slide.dto';
import { Public } from '../../common/decorators/public.decorator';

@Controller('hero-slides')
export class HeroSlidesController {
  constructor(private readonly heroSlidesService: HeroSlidesService) {}

  @Public()
  @Get()
  async findAllActive() {
    return this.heroSlidesService.findAllActive();
  }

  @Get('admin/all')
  async findAllAdmin() {
    return this.heroSlidesService.findAllAdmin();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.heroSlidesService.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateHeroSlideDto) {
    return this.heroSlidesService.create(dto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateHeroSlideDto) {
    return this.heroSlidesService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.heroSlidesService.remove(id);
  }

  @Public()
  @Post('seed')
  async seed() {
    return this.heroSlidesService.seedDefaults();
  }
}
