import {
    BadRequestException,
    Controller,
    Delete,
    Param,
    Post,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { StorageService } from 'src/common/storage/storage.service';
import { UploadDto } from './dto/upload.dto';

@Controller('upload')
export class UploadController {
  constructor(private readonly storage: StorageService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: (req, file, callback) => {
        const allowedTypes = [
          'image/jpeg',
          'image/png',
          'image/gif',
          'image/webp',
          'video/mp4',
        ];
        if (!allowedTypes.includes(file.mimetype)) {
          return callback(new BadRequestException('Invalid file type'), false);
        }
        callback(null, true);
      },
    }),
  )
  @ApiBody({ type: UploadDto })
  async upload(@UploadedFile() file: Express.Multer.File) {
    const filename = await this.storage.saveFile(file);
    return { filename };
  }

  @Delete(':filename')
  async delete(@Param('filename') filename: string) {
    this.storage.deleteFile(filename);
    return { status: 'success' };
  }
}
