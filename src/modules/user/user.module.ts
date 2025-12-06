import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from '@/models/user.model';
import { SequelizeModule } from "@nestjs/sequelize"
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [SequelizeModule.forFeature([User]),
  //jwt 
  JwtModule.registerAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => ({
      secret: configService.get<string>('JWT_SECRET'),  // Lấy giá trị từ biến môi trường JWT_SECRET
      signOptions: { expiresIn: '60s' }, // Tùy chọn khác như thời gian hết hạn của token
    }),
  }),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule { }
