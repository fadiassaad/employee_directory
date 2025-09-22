import { Entity, ObjectIdColumn, ObjectId, Column, Index } from 'typeorm';
import { EmployeeTitle, EmployeeGender } from '../constants/app.constants';

@Entity('employees')
@Index(['firstName'])
@Index(['lastName'])
@Index(['email'])
@Index(['phone'])
@Index(['gender'])
@Index(['country'])
@Index(['city'])
@Index(['createdAt'])
export class Employee {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  gender: EmployeeGender;

  @Column({ nullable: true })
  title?: EmployeeTitle;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  city?: string;

  @Column({ nullable: true })
  country?: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  dob?: Date;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  picture?: string;


  @Column({ default: () => new Date() })
  createdAt: Date;

  @Column({ default: () => new Date() })
  updatedAt: Date;

  get id(): string {
    return this._id.toString();
  }
}