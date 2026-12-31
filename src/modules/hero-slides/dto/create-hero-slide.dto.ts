import { IsString, IsNotEmpty, IsOptional, IsBoolean, IsNumber } from 'class-validator';

export class CreateHeroSlideDto {
  @IsString()
  @IsNotEmpty()
  eyebrow: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  imageUrl: string;

  @IsString()
  @IsOptional()
  altText?: string;

  @IsString()
  @IsOptional()
  primaryCtaLabel?: string;

  @IsString()
  @IsOptional()
  primaryCtaLink?: string;

  @IsString()
  @IsOptional()
  secondaryCtaLabel?: string;

  @IsString()
  @IsOptional()
  secondaryCtaLink?: string;

  @IsNumber()
  @IsOptional()
  order?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
