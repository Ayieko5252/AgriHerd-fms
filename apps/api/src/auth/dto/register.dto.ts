import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

/** Registers a new organization + its OWNER user + a first farm in one call. */
export class RegisterDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  organizationName!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  @Matches(/[A-Za-z]/, { message: 'password must contain a letter' })
  @Matches(/[0-9]/, { message: 'password must contain a number' })
  password!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  farmName!: string;
}
