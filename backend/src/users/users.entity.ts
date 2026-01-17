import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type UserRole = 'Admin' | 'User' | 'Editor';
export type UserStatus = 'Enabled' | 'Disabled' | 'Deleted';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ type: 'simple-json', default: '["User"]' })
  roles: UserRole[];

  @Column({ default: 'Enabled' })
  status: UserStatus;
}
