import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param
} from '@nestjs/common';

import { EmployeeService } from './employee.service';

import { CreateEmployeeDto } from './dto/create-employee.dto';

import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employee')
export class EmployeeController {

  constructor(
    private readonly employeeService: EmployeeService
  ) {}

  @Post()
  create(@Body() dto: CreateEmployeeDto) {
    return this.employeeService.create(dto);
  }

  @Get()
  findAll() {
    return this.employeeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeeService.findOne(+id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateEmployeeDto
  ) {
    return this.employeeService.update(+id, dto);
  }

  @Patch(':id')
  patch(
    @Param('id') id: string,
    @Body() dto: Partial<UpdateEmployeeDto>,
  ) {
    return this.employeeService.patch(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeeService.delete(+id);
  }

}