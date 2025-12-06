import { BadGatewayException, BadRequestException, Body, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '@/models/user.model';
import { InjectModel } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    private readonly jwtService: JwtService,
  ) { }

  async Register(createUserDto: CreateUserDto) {
    const EmailExisted = await this.findByEmail(createUserDto.email);
    if (EmailExisted) {
      throw new BadRequestException("Tai khoan da ton tai");
    }
    const saltOrRounds = 10;
    const hashedPassword = await bcrypt.hash(createUserDto.password, saltOrRounds);
    const payload = {
      ...createUserDto,
      password: hashedPassword,
    }
    return await this.userModel.create(payload as any);

  }

  async findByEmail(email: string) {
    return await this.userModel.findOne({ where: { email }, })
  }


  async validateUser(email: string, password: string) {
    const alreadyExist = await this.findByEmail(email);
    //console.log(alreadyExist);
    if (!alreadyExist) {
      throw new BadRequestException("User not found")
    }
    //console.log({ alreadyExist });
    const passworddb = await alreadyExist.dataValues.password;
    const isMatch = await bcrypt.compare(password, passworddb);
    //bo password truoc khi tra ve
    const { password: pwd, ...rest } = alreadyExist.dataValues;
    if (!isMatch) {
      throw new BadGatewayException("Invalid credentials");
    }

    return { id: alreadyExist.dataValues.id, role: alreadyExist.dataValues.role };



  }


  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
