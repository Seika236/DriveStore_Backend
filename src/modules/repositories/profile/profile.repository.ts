import { ProfileEntity } from '../../entities/profile.entity';

export interface ProfileRepository {
  getProfileById(id: number): Promise<ProfileEntity | null>;
  setProfileImg(file: Express.Multer.File, id: number): Promise<ProfileEntity>;
  createProfile(userId: number): Promise<ProfileEntity>;
}
