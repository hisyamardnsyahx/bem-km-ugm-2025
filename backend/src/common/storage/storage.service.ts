import { Injectable } from '@nestjs/common';
import { existsSync, unlinkSync, writeFileSync } from 'fs';

@Injectable()
export class StorageService {
  async saveFile(file: Express.Multer.File): Promise<string> {
    const ext = file.originalname.split('.').pop();
    const fileName = `${Date.now()}.${ext}`;
    const filePath = `./uploads/${fileName}`;
    writeFileSync(filePath, file.buffer);
    return fileName;
  }

  async deleteFile(filePath: string): Promise<void> {
    if (existsSync(`./uploads/${filePath}`)) {
      unlinkSync(`./uploads/${filePath}`);
    }
  }
}
