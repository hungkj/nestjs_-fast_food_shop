import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { User } from '@/models';
import { UserService } from '../user/user.service';


@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly userService: UserService) {
        super({
            usernameField: 'email',

        });
    }

    async validate(email: string, password: string): Promise<any> {
        const user = await this.userService.validateUser(email, password);

        return user;  // return ra cai j thi passport se gan vao req.user
    }
}