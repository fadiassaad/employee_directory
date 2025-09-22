import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Query,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import type { Express } from 'express';
import { EmployeesService, EmployeeFilters } from './employees.service';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';
import { UPLOAD_CONFIG, VALIDATION_MESSAGES, HTTP_MESSAGES, EmployeeGender } from '../constants/app.constants';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  @Throttle({ default: { limit: 10, ttl: 60000 } }) // 10 creates per minute
  @UseInterceptors(FileInterceptor('picture'))
  async create(
    @Body() createEmployeeDto: CreateEmployeeDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const picturePath = file ? `${UPLOAD_CONFIG.EMPLOYEES_PATH}/${file.filename}` : undefined;
    return this.employeesService.create(createEmployeeDto, picturePath);
  }

  @Get()
  async findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('search') search?: string,
    @Query('gender') gender?: EmployeeGender,
    @Query('country') country?: string,
    @Query('city') city?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    if (isNaN(pageNum) || pageNum < 1) {
      throw new BadRequestException(VALIDATION_MESSAGES.PAGE_INVALID);
    }

    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
      throw new BadRequestException(VALIDATION_MESSAGES.LIMIT_INVALID);
    }

    const filters: EmployeeFilters = {
      search,
      gender,
      country,
      city,
    };

    return this.employeesService.findAll(pageNum, limitNum, filters);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.employeesService.findOne(id);
  }

  @Put(':id')
  @Throttle({ default: { limit: 15, ttl: 60000 } }) // 15 updates per minute
  @UseInterceptors(FileInterceptor('picture'))
  async update(
    @Param('id') id: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const picturePath = file ? `${UPLOAD_CONFIG.EMPLOYEES_PATH}/${file.filename}` : undefined;
    return this.employeesService.update(id, updateEmployeeDto, picturePath);
  }

  @Delete(':id')
  @Throttle({ default: { limit: 5, ttl: 60000 } }) // 5 deletes per minute
  async remove(@Param('id') id: string) {
    await this.employeesService.remove(id);
    return { message: HTTP_MESSAGES.EMPLOYEE_DELETED };
  }
}