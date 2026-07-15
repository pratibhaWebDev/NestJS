import { Injectable } from '@nestjs/common';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { r2 } from '../common/r2.service';

@Injectable()
export class UploadService {
  async upload(
    file: Express.Multer.File,
  ) {
    const fileName =
      `images/${Date.now()}-${file.originalname}`;

    await r2.send(
      new PutObjectCommand({
        Bucket:
          process.env.R2_BUCKET_NAME,

        Key: fileName,

        Body: file.buffer,

        ContentType:
          file.mimetype,
      }),
    );

    return {
      url:
        `${process.env.R2_PUBLIC_URL}/${fileName}`,
    };
  }
}