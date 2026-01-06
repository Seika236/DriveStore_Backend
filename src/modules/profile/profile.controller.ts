import { Body, Controller, Get, Param, Patch, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { SetProfileImageDto } from '../repositories/profile/DTO/set-profile-image.dto';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get('/:id')
  async getProfileById(@Param('id') id: string) {
    return this.profileService.getProfileById(+id);
  }

  @Patch()
  @UseInterceptors(FileInterceptor('image'))
  async setProfileImg(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: SetProfileImageDto,
  ) {
    return this.profileService.setProfileImg(file, body.id);
  }
}
