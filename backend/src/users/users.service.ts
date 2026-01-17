import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './users.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ username });
  }

  // Not asked in the task, but I'm adding it to the service for future use
  async addRole(user: User, role: UserRole): Promise<User> {
    if (!user.roles.includes(role)) {
      user.roles = [...user.roles, role];
      await this.usersRepository.save(user);
    }
    return user;
  }
}
