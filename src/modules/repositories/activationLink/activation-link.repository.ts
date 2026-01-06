import { ActivationLinkEntity } from '../../entities/activation-link.entity';

export interface ActivationLinkRepository {
  createLink(userId: number): Promise<string>;
  getActivationLinkByUserId(
    userId: number,
  ): Promise<ActivationLinkEntity | null>;
  getActivationLinkByLink(link: string): Promise<ActivationLinkEntity | null>;
}
