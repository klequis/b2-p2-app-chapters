import { DbEntity } from './index';

/**
 * User entity type for the users collection
 */
export interface User extends DbEntity {
  name: string;
  age?: number;
  isAdmin: boolean;
  isDefault: boolean;
}

/**
 * Car entity type for the cars collection
 */
export interface Car extends DbEntity {
  make: string;
  model: string;
  year: number;
  miles: number;
}

/**
 * You can add more entity types here as your application grows:
 * 
 * export interface Post extends DbEntity {
 *   title: string;
 *   content: string;
 *   authorId: number;
 *   createdAt: Date;
 * }
 * 
 * export interface Category extends DbEntity {
 *   name: string;
 *   description?: string;
 * }
 */