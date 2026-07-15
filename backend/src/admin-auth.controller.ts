import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Throttle } from "@nestjs/throttler";
import { IsString, MinLength } from "class-validator";
import type { Request, Response } from "express";
import { timingSafeEqual } from "crypto";

class AdminLoginDto {
  @IsString()
  @MinLength(1)
  password!: string;
}

const cookieName = "ayfa_admin";

@Controller("admin-auth")
export class AdminAuthController {
  constructor(private readonly config: ConfigService, private readonly jwt: JwtService) {}

  @Post("login")
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @HttpCode(HttpStatus.NO_CONTENT)
  login(@Body() body: AdminLoginDto, @Res({ passthrough: true }) response: Response) {
    const configuredPassword = this.config.get<string>("ADMIN_PASSWORD");
    const secret = this.config.get<string>("JWT_ACCESS_SECRET");
    if (!configuredPassword || !secret || !this.matches(body.password, configuredPassword)) {
      throw new UnauthorizedException("Invalid credentials");
    }
    const token = this.jwt.sign({ scope: "admin" }, { secret, expiresIn: "8h" });
    response.cookie(cookieName, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: this.config.get<string>("NODE_ENV") === "production",
      maxAge: 8 * 60 * 60 * 1000,
      path: "/",
    });
  }

  @Get("session")
  session(@Req() request: Request) {
    const token = request.cookies?.[cookieName];
    const secret = this.config.get<string>("JWT_ACCESS_SECRET");
    try {
      const payload = this.jwt.verify<{ scope?: string }>(token, { secret });
      if (payload.scope !== "admin") throw new Error("Invalid scope");
      return { authenticated: true };
    } catch {
      throw new UnauthorizedException();
    }
  }

  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie(cookieName, { httpOnly: true, sameSite: "lax", path: "/" });
  }

  private matches(input: string, expected: string) {
    const inputBuffer = Buffer.from(input);
    const expectedBuffer = Buffer.from(expected);
    return inputBuffer.length === expectedBuffer.length && timingSafeEqual(inputBuffer, expectedBuffer);
  }
}
