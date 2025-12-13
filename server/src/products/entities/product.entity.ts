import { OrderDetails } from 'src/orders/entities/order-details.entity';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  title: string;
  @Column()
  stock: number;
  @Column('numeric')
  price: number;
  @Column()
  description: string;
  @Column()
  image: string;
  @Column()
  category: string;
  @OneToMany(() => OrderDetails, (orderDetails) => orderDetails.productId)
  orderDetailsArr: OrderDetails[];
}
