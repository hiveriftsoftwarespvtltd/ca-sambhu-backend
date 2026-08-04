import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname, join } from "path";
import { existsSync, mkdirSync } from "fs";
import { Public } from "../../common/decorators/public.decorator";

const uploadDir = join(process.cwd(), "uploads");
if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir, { recursive: true });
}

@Controller("upload")
export class UploadController {
  @Public()
  @Post()
  @UseInterceptors(
    FileInterceptor("file", {
      storage: diskStorage({
        destination: uploadDir,
        filename: (req, file, callback) => {
          const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `file-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp|svg|pdf|xlsx|xls|docx|doc|zip|rar)$/i)) {
          return callback(
            new BadRequestException("Only document (PDF, Excel, Word, ZIP) and image files are allowed!"),
            false,
          );
        }
        callback(null, true);
      },
      limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB max
      },
    }),
  )
  uploadFile(@UploadedFile() file: any) {
    if (!file) {
      throw new BadRequestException("No file uploaded");
    }
    const serverUrl = process.env.SERVER_BASE_URL || "http://localhost:4005";
    const cleanServerUrl = serverUrl.replace(/\/+$/, "");
    const url = `${cleanServerUrl}/uploads/${file.filename}`;
    return {
      success: true,
      filename: file.filename,
      url,
    };
  }
}
