import request from 'supertest';
import express from 'express';

// Mock the database functions before importing the router
const mockGetItems = jest.fn();
const mockAddItem = jest.fn();
const mockUpdateItem = jest.fn();
const mockDeleteItem = jest.fn();

jest.mock('../../db/index.js', () => ({
  getItems: mockGetItems,
  addItem: mockAddItem,
  updateItem: mockUpdateItem,
  deleteItem: mockDeleteItem,
}));

// Mock the utility functions
jest.mock('../../utils/index.js', () => ({
  log: jest.fn(),
}));

jest.mock('../../utils/logFn.js', () => ({
  logFn: jest.fn(),
}));

jest.mock('../../utils/isArray.js', () => ({
  isArray: jest.fn(),
}));

// Import the router after mocking
import usersRouter from '../users.js';

describe('Users Router', () => {
  let app: express.Application;

  beforeEach(() => {
    // Create a fresh Express app for each test
    app = express();
    app.use(express.json());
    app.use('/users', usersRouter);
    
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('GET /users', () => {
    it('should return all users when users exist', async () => {
      const mockUsers = [
        { id: 1, name: 'John Doe', age: 25, isadmin: false, isdefault: false },
        { id: 2, name: 'Jane Smith', age: 30, isadmin: true, isdefault: false },
      ];
      
      mockGetItems.mockResolvedValue(mockUsers);

      const response = await request(app)
        .get('/users')
        .expect(200);

      expect(response.body).toEqual(mockUsers);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should return empty array when no users exist', async () => {
      mockGetItems.mockResolvedValue([]);

      const response = await request(app)
        .get('/users')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should return empty array when getItems returns null', async () => {
      mockGetItems.mockResolvedValue(null);

      const response = await request(app)
        .get('/users')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should handle database errors gracefully', async () => {
      mockGetItems.mockRejectedValue(new Error('Database error'));

      await request(app)
        .get('/users')
        .expect(500);

      expect(mockGetItems).toHaveBeenCalledWith('users');
    });
  });

  describe('GET /users/:id', () => {
    const mockUsers = [
      { id: 1, name: 'John Doe', age: 25, isadmin: false, isdefault: false },
      { id: 2, name: 'Jane Smith', age: 30, isadmin: true, isdefault: false },
    ];

    it('should return specific user when user exists', async () => {
      mockGetItems.mockResolvedValue(mockUsers);

      const response = await request(app)
        .get('/users/1')
        .expect(200);

      expect(response.body).toEqual([{ id: 1, name: 'John Doe', age: 25, isadmin: false, isdefault: false }]);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should handle invalid ID parameter', async () => {
      const response = await request(app)
        .get('/users/invalid')
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Invalid ID parameter',
        message: 'ID must be a valid positive number',
      });
      expect(mockGetItems).not.toHaveBeenCalled();
    });

    it('should return empty array when user does not exist', async () => {
      mockGetItems.mockResolvedValue(mockUsers);

      const response = await request(app)
        .get('/users/999')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should return empty array when no users exist', async () => {
      mockGetItems.mockResolvedValue([]);

      const response = await request(app)
        .get('/users/1')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should return empty array when getItems returns null', async () => {
      mockGetItems.mockResolvedValue(null);

      const response = await request(app)
        .get('/users/1')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('users');
    });

    it('should handle string ID parameters correctly', async () => {
      mockGetItems.mockResolvedValue(mockUsers);

      const response = await request(app)
        .get('/users/2')
        .expect(200);

      expect(response.body).toEqual([{ id: 2, name: 'Jane Smith', age: 30, isadmin: true, isdefault: false }]);
    });
  });

  describe('POST /users', () => {
    it('should create a new user successfully', async () => {
      const newUser = { name: 'Bob Johnson', isadmin: true, isdefault: false };
      const createdUser = { id: 3, name: 'Bob Johnson', isadmin: true, isdefault: false };
      
      mockAddItem.mockResolvedValue(createdUser);

      const response = await request(app)
        .post('/users')
        .send({ name: 'Bob Johnson', isadmin: true })
        .expect(201);

      expect(response.body).toEqual({ success: true, data: createdUser });
      expect(mockAddItem).toHaveBeenCalledWith('users', newUser);
    });

    it('should handle missing name field', async () => {
      const response = await request(app)
        .post('/users')
        .send({ isadmin: true })
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Validation failed',
        message: 'Invalid user data provided',
      });
      expect(mockAddItem).not.toHaveBeenCalled();
    });

    it('should handle missing isadmin field', async () => {
      const newUser = { name: 'Bob Johnson', isadmin: false, isdefault: false };
      const createdUser = { id: 3, name: 'Bob Johnson', isadmin: false, isdefault: false };
      
      mockAddItem.mockResolvedValue(createdUser);

      const response = await request(app)
        .post('/users')
        .send({ name: 'Bob Johnson' })
        .expect(201);

      expect(response.body).toEqual({ success: true, data: createdUser });
      expect(mockAddItem).toHaveBeenCalledWith('users', newUser);
    });

    it('should handle database errors during creation', async () => {
      const newUser = { name: 'Bob Johnson', isadmin: false, isdefault: false };
      
      mockAddItem.mockRejectedValue(new Error('Database error'));

      await request(app)
        .post('/users')
        .send({ name: 'Bob Johnson' })
        .expect(500);

      expect(mockAddItem).toHaveBeenCalledWith('users', newUser);
    });

    it('should handle empty request body', async () => {
      const response = await request(app)
        .post('/users')
        .send({})
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Validation failed',
        message: 'Invalid user data provided',
      });
      expect(mockAddItem).not.toHaveBeenCalled();
    });
  });

  describe('PATCH /users/:id', () => {
    it('should update user successfully', async () => {
      const updateData = { name: 'Updated Name', isadmin: true, age: 30 };
      const expectedUserData = { id: 1, name: 'Updated Name', isadmin: true, age: 30, isdefault: false };
      
      mockUpdateItem.mockResolvedValue(expectedUserData);

      const response = await request(app)
        .patch('/users/1')
        .send(updateData)
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockUpdateItem).toHaveBeenCalledWith('users', expectedUserData);
    });

    it('should handle invalid ID parameter', async () => {
      const updateData = { name: 'Updated Name' };

      const response = await request(app)
        .patch('/users/invalid')
        .send(updateData)
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Validation failed',
        message: 'Invalid user data provided',
      });
      expect(mockUpdateItem).not.toHaveBeenCalled();
    });

    it('should handle empty ID parameter', async () => {
      const updateData = { name: 'Updated Name' };

      const response = await request(app)
        .patch('/users/')
        .send(updateData)
        .expect(404); // Express will return 404 for missing route parameter

      expect(mockUpdateItem).not.toHaveBeenCalled();
    });

    it('should handle empty request body', async () => {
      const expectedUserData = { id: 1, isadmin: false, isdefault: false };
      
      mockUpdateItem.mockResolvedValue(expectedUserData);

      const response = await request(app)
        .patch('/users/1')
        .send({})
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockUpdateItem).toHaveBeenCalledWith('users', expectedUserData);
    });

    it('should handle database errors during update', async () => {
      const updateData = { name: 'Updated Name' };
      
      mockUpdateItem.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .patch('/users/1')
        .send(updateData)
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Server: Database error',
      });
    });

    it('should handle non-Error exceptions', async () => {
      const updateData = { name: 'Updated Name' };
      
      mockUpdateItem.mockRejectedValue('String error');

      const response = await request(app)
        .patch('/users/1')
        .send(updateData)
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Server; Unknown error',
      });
    });

    it('should handle all update fields', async () => {
      const updateData = { 
        name: 'Full Update', 
        isadmin: false, 
        age: 25, 
        isdefault: true 
      };
      const expectedUserData = { 
        id: 5, 
        name: 'Full Update', 
        isadmin: false, 
        age: 25, 
        isdefault: true 
      };
      
      mockUpdateItem.mockResolvedValue(expectedUserData);

      const response = await request(app)
        .patch('/users/5')
        .send(updateData)
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockUpdateItem).toHaveBeenCalledWith('users', expectedUserData);
    });
  });

  describe('DELETE /users/:id', () => {
    it('should delete user successfully', async () => {
      mockDeleteItem.mockResolvedValue(true);

      const response = await request(app)
        .delete('/users/1')
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockDeleteItem).toHaveBeenCalledWith('users', 1);
    });

    it('should handle invalid ID parameter', async () => {
      const response = await request(app)
        .delete('/users/invalid')
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Invalid ID parameter',
        message: 'ID must be a valid positive number',
      });
      expect(mockDeleteItem).not.toHaveBeenCalled();
    });

    it('should handle database errors during deletion', async () => {
      mockDeleteItem.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .delete('/users/1')
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Database error',
      });
      expect(mockDeleteItem).toHaveBeenCalledWith('users', 1);
    });

    it('should handle non-Error exceptions during deletion', async () => {
      mockDeleteItem.mockRejectedValue('String error');

      const response = await request(app)
        .delete('/users/1')
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Unknown error',
      });
    });

    it('should handle string ID parameters', async () => {
      mockDeleteItem.mockResolvedValue(true);

      const response = await request(app)
        .delete('/users/42')
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockDeleteItem).toHaveBeenCalledWith('users', 42);
    });

    // Note: ID validation is commented out in the actual route
    // If it gets uncommented, add these tests:
    /*
    it('should handle invalid ID parameter', async () => {
      const response = await request(app)
        .delete('/users/invalid')
        .expect(400);

      expect(response.body).toEqual({
        success: false,
        error: 'Invalid ID parameter',
        message: 'ID must be a valid number',
      });
      expect(mockDeleteItem).not.toHaveBeenCalled();
    });
    */
  });

  describe('Catch-all route', () => {
    it('should handle unmatched routes with proper error message', async () => {
      const response = await request(app)
        .put('/users/1') // PUT is not supported
        .expect(404);

      expect(response.body).toEqual({
        success: false,
        error: 'Route not found',
        message: 'PUT /1 is not a valid endpoint',
        availableRoutes: [
          'GET /users',
          'GET /users/:id',
          'POST /users',
          'PATCH /users/:id',
          'DELETE /users/:id',
        ],
      });
    });

    it('should handle unmatched paths', async () => {
      const response = await request(app)
        .get('/users/1/invalid')
        .expect(404);

      expect(response.body).toEqual({
        success: false,
        error: 'Route not found',
        message: 'GET /1/invalid is not a valid endpoint',
        availableRoutes: [
          'GET /users',
          'GET /users/:id',
          'POST /users',
          'PATCH /users/:id',
          'DELETE /users/:id',
        ],
      });
    });
  });
});