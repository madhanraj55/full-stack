import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';

@Injectable()
export class EmployeeService {

  constructor(
    @InjectRepository(Employee)
    private employeeRepo: Repository<Employee>,
  ) {}

  create(data: any) {
    return this.employeeRepo.save(data);
  }

  findAll() {
    return this.employeeRepo.find();
  }

  findOne(id: number) {
    return this.employeeRepo.findOneBy({ id });
  }

  async update(id: number, data:any) {
    await this.employeeRepo.update(id, data);
    return this.findOne(id);
  }

  delete(id: number) {
    return this.employeeRepo.delete(id);
  }
  async patch(id: number, data: Partial<Employee>) {
  await this.employeeRepo.update(id, data);
  return this.findOne(id);
 }
}

