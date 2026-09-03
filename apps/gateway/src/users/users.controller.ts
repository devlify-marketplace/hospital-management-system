import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RbacGuard } from '../common/guards/rbac.guard';
import { RequirePermission } from '../common/decorators/require-permission.decorator';
import { UsersService } from './users.service';
import { Role } from '../rbac/roles.enum';

class CreateUserDto {
  email: string;
  password: string;
  fullName: string;
  hospitalId: string;
  role: Role;
  phone?: string;
}

@Controller('users')
@UseGuards(AuthGuard('jwt'), RbacGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @RequirePermission({ resource: 'user_management', action: 'write', scope: 'all' })
  async list(@Req() req: any) {
    // Admin-only staff directory, scoped to the admin's own hospital —
    // powers the "Staff" table/add-staff flow on the admin dashboard.
    return { staff: await this.usersService.listStaff(req.user.hospitalId) };
  }

  @Post()
  @RequirePermission({ resource: 'user_management', action: 'write', scope: 'all' })
  async create(@Body() dto: CreateUserDto, @Req() req: any) {
    // Only Admins hold user_management:write:all per the seeded role matrix,
    // so only Admins can hit this endpoint successfully. Force hospitalId to
    // the caller's own hospital — never trust a hospitalId from the client.
    return this.usersService.createUser({ ...dto, hospitalId: req.user.hospitalId });
  }
}
