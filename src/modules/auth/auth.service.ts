import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import * as bcrypt from "bcryptjs";
import { UsersService } from "../users/users.service";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const inputEmail = (email || "").trim().toLowerCase();
    const inputPass = (pass || "").trim();

    const envAdminEmail = (this.configService.get<string>("admin.email") || "admin@shambhukumar.co.in").trim().toLowerCase();
    const envAdminPass = (this.configService.get<string>("admin.password") || "admin123").trim();
    const envAdminName = this.configService.get<string>("admin.name") || "CA Shambhu Kumar Admin";

    let user: any = null;

    try {
      user = await this.usersService.findByEmail(inputEmail);
    } catch (err) {
      console.warn("MongoDB user query warning during authentication:", err?.message || err);
    }

    // 1. Direct validation for env admin credentials
    if (inputEmail === envAdminEmail && inputPass === envAdminPass) {
      if (!user) {
        try {
          const hashedPassword = await bcrypt.hash(envAdminPass, 10);
          user = await this.usersService.create({
            email: envAdminEmail,
            password: hashedPassword,
            name: envAdminName,
            role: "admin",
            isActive: true,
          });
        } catch (createErr) {
          // Fallback object if MongoDB Atlas collection quota limit is reached
          user = {
            _id: "admin_env_id_101",
            email: envAdminEmail,
            password: await bcrypt.hash(envAdminPass, 10),
            name: envAdminName,
            role: "admin",
            isActive: true,
          };
        }
      }
      return user;
    }

    // 2. Database user validation
    if (!user) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const isMatch = await bcrypt.compare(inputPass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    if (user.isActive === false) {
      throw new UnauthorizedException("Your admin account is currently disabled.");
    }

    return user;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    const userId = user && user._id ? user._id.toString() : user.id || "admin_env_id_101";

    const payload = {
      email: user.email,
      sub: userId,
      role: user.role || "admin",
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      success: true,
      message: "Admin authentication successful",
      accessToken,
      user: {
        id: userId,
        email: user.email,
        name: user.name || "CA Shambhu Kumar Admin",
        role: user.role || "admin",
      },
    };
  }
}
