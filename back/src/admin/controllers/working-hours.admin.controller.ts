import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { WorkingHoursService } from 'src/working-hours/working-hours.service';
import { AdminService } from '../admin.service';

@Controller('working-hours')
@UseGuards(JwtAuthGuard, AdminGuard)
export class WorkingHoursController {
  constructor(private adminService: AdminService) {}

  @Post()
  create(@Body() createWorkingHoursDto: any) {
    return this.adminService.createHours(createWorkingHoursDto);
  }

  @Get()
  findAll() {
    return this.adminService.findAllHours();
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.adminService.removeHours(+id);
  }
}
