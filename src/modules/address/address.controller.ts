import { Body, Controller } from '@nestjs/common';
import { CreateAddressDto } from '../repositories/address/DTO/create-address.dto';
import { AddressService } from './address.service';

@Controller('address')
export class AddressController {
  constructor(private addressService: AddressService) {}

  async getAddressById(id: number) {
    return this.addressService.getAddressById(id);
  }

  async getAllAddresses() {
    return this.addressService.getAllAddresses();
  }

  async createAddress(@Body() createAddressDto: CreateAddressDto) {
    return this.addressService.createAddress(createAddressDto);
  }
}
