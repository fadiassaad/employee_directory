import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import * as sharp from 'sharp';
import * as fs from 'fs';
import { Employee } from '../entities/employee.entity';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';
import { EmployeeGender } from '../constants/app.constants';

export interface EmployeeFilters {
  search?: string;
  gender?: EmployeeGender;
  country?: string;
  city?: string;
}

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeesRepository: MongoRepository<Employee>,
  ) {}

  private async validateImageFile(filePath: string): Promise<void> {
    try {
      const metadata = await sharp(filePath).metadata();

      // Check if it's a valid image format
      if (!metadata.format || !['jpeg', 'png'].includes(metadata.format)) {
        throw new Error('Invalid image format');
      }

      // Check image dimensions
      const maxWidth = 2000;
      const maxHeight = 2000;

      if (metadata.width && metadata.height) {
        if (metadata.width > maxWidth || metadata.height > maxHeight) {
          throw new Error('Image dimensions too large');
        }
      }
    } catch (error) {
      // Delete the invalid file
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
      }
      throw new BadRequestException(`Invalid image file: ${error.message}`);
    }
  }

  async create(
    createEmployeeDto: CreateEmployeeDto & { createdAt?: Date; updatedAt?: Date },
    picturePath?: string
  ): Promise<Employee> {
    const { createdAt, updatedAt, ...employeeDto } = createEmployeeDto;

    // Validate uploaded image if present
    if (picturePath) {
      const fullPath = `.${picturePath}`;
      await this.validateImageFile(fullPath);
    }

    const employee = this.employeesRepository.create({
      ...employeeDto,
      picture: picturePath,
      dob: employeeDto.dob ? new Date(employeeDto.dob) : undefined,
      // Use provided timestamps for seeding, or default behavior for regular usage
      createdAt: createdAt || new Date(),
      updatedAt: updatedAt || new Date(),
    });

    return this.employeesRepository.save(employee);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    filters: EmployeeFilters = {}
  ): Promise<{
    employees: Employee[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const skip = (page - 1) * limit;

    // Build optimized query conditions
    const whereConditions: any = {};
    const orConditions: any[] = [];

    // Sanitize and optimize search
    if (filters.search) {
      const sanitizedSearch = filters.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const searchRegex = new RegExp(sanitizedSearch, 'i');
      orConditions.push(
        { firstName: searchRegex },
        { lastName: searchRegex },
        { email: searchRegex },
        { phone: searchRegex }
      );
    }

    if (orConditions.length > 0) {
      whereConditions.$or = orConditions;
    }

    if (filters.gender) {
      whereConditions.gender = filters.gender;
    }

    if (filters.country) {
      whereConditions.country = filters.country;
    }

    if (filters.city) {
      const sanitizedCity = filters.city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      whereConditions.city = new RegExp(sanitizedCity, 'i');
    }

    // Traditional skip-based pagination
    const [employees, total] = await this.employeesRepository.findAndCount({
      where: whereConditions,
      skip,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    const totalPages = Math.ceil(total / limit);

    return {
      employees,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async findOne(id: string): Promise<Employee | null> {
    if (!ObjectId.isValid(id)) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }

    const employee = await this.employeesRepository.findOne({
      where: { _id: new ObjectId(id) }
    });

    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }

    return employee;
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto, picturePath?: string): Promise<Employee> {
    await this.findOne(id); // Validate employee exists

    // Validate uploaded image if present
    if (picturePath) {
      const fullPath = `.${picturePath}`;
      await this.validateImageFile(fullPath);
    }

    const updateData: any = {
      ...updateEmployeeDto,
      updatedAt: new Date(),
    };

    if (picturePath) {
      updateData.picture = picturePath;
    }

    await this.employeesRepository.update({ _id: new ObjectId(id) }, updateData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // This will throw if not found

    await this.employeesRepository.delete({ _id: new ObjectId(id) });
  }
}