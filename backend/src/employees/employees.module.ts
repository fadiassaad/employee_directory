import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { Employee } from '../entities/employee.entity';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { CountriesModule } from '../countries/countries.module';
import { IsValidCountryCodeConstraint } from '../validators/is-valid-country-code.validator';
import { UPLOAD_CONFIG, VALIDATION_MESSAGES } from '../constants/app.constants';

@Module({
  imports: [
    TypeOrmModule.forFeature([Employee]),
    CountriesModule,
    MulterModule.register({
      storage: diskStorage({
        destination: UPLOAD_CONFIG.EMPLOYEES_DIR,
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        // 1. MIME type validation
        if (!UPLOAD_CONFIG.ALLOWED_MIME_TYPES.includes(file.mimetype as any)) {
          return cb(new Error(VALIDATION_MESSAGES.FILE_TYPE_INVALID), false);
        }

        // 2. File extension validation
        const fileExtension = extname(file.originalname).toLowerCase();
        const allowedExtensions = UPLOAD_CONFIG.ALLOWED_TYPES.map(type => `.${type}`);

        if (!allowedExtensions.includes(fileExtension)) {
          return cb(new Error('Invalid file extension. Only .jpg, .jpeg, .png files are allowed.'), false);
        }

        cb(null, true);
      },
      limits: {
        fileSize: UPLOAD_CONFIG.MAX_FILE_SIZE,
      },
    }),
  ],
  controllers: [EmployeesController],
  providers: [EmployeesService, IsValidCountryCodeConstraint],
})
export class EmployeesModule {}