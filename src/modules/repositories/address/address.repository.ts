import { CreateAddressDto } from './DTO/create-address.dto';
import { AddressEntity } from '../../entities/address.entity';
import { ChangeAddressDto } from './DTO/change-address.dto';

export interface AddressRepository {
  getAddressById(id: number): Promise<AddressEntity | null>;
  getAddressByUserId(id: number): Promise<AddressEntity | null>;
  getAllAddresses(): Promise<AddressEntity[]>;
  createAddress(address: CreateAddressDto): Promise<AddressEntity>;
  changeAddress(changeAddressDto: ChangeAddressDto): Promise<AddressEntity>;
}
