const userModel = require("../../../src/models/User.model");

const {
  checkuserName,
  createUser,
} = require("../../../src/services/auth.services");

const { ConflictException } = require("../../../src/utils/app.error");

jest.mock("../../../src/models/User.model", () => ({
  create: jest.fn(),
  findOne: jest.fn(),
}));


describe("registerUser", () => {

  describe("Services", () => {

    beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when user created", () => {
    it("should create and return the user", async () => {
      const mockUser = {
        name: "John",
        userName: "John123",
        email: "test@example.com",
        password: "Example@123",
      };

      userModel.create.mockResolvedValue(mockUser);

      //act
      const result = await createUser(mockUser);
      //assert
      expect(userModel.create).toHaveBeenCalledTimes(1);

      const createdUser = userModel.create.mock.calls[0][0];

      expect(createdUser.name).toBe(mockUser.name);
      expect(createdUser.userName).toBe(mockUser.userName);
      expect(createdUser.email).toBe(mockUser.email);
      expect(createdUser.password).not.toBe(mockUser.password);
      expect(result).toEqual(mockUser);
    });
  });

  describe("when email already registered", () => {
    it("should throw conflictError", async () => {
      const mockEmail = { email: "test@example.com" };

      const mockUser = {
        name: "John",
        userName: "John123",
        email: "test@example.com",
        password: "Example@123",
      };
      userModel.findOne.mockResolvedValue(mockEmail);

      const result = createUser(mockUser);

      await expect(result).rejects.toThrow("email already registered");

      await expect(result).rejects.toBeInstanceOf(ConflictException);

      expect(userModel.findOne).toHaveBeenCalledWith(mockEmail);

      expect(userModel.findOne).toHaveBeenCalledTimes(1);

      expect(userModel.create).not.toHaveBeenCalled();
    });
  });

  describe("when userName already registered", () => {
    it("should throw conflictError", async () => {
      const mockUserName = { email: "test@example.com", userName: "John123" };

      const mockUser = {
        name: "John",
        userName: "John123",
        email: "test@example.com",
        password: "Example@123",
      };
      userModel.findOne
        .mockResolvedValueOnce(null)
        .mockResolvedValue(mockUserName);

      const result = createUser(mockUser);

      await expect(result).rejects.toThrow("userName already taken");

      await expect(result).rejects.toBeInstanceOf(ConflictException);

      expect(userModel.findOne).toHaveBeenNthCalledWith(1, {
        email: mockUser.email,
      });

      expect(userModel.findOne).toHaveBeenNthCalledWith(2, {
        userName: mockUser.userName,
      });

      expect(userModel.findOne).toHaveBeenCalledTimes(2);

      expect(userModel.create).not.toHaveBeenCalled();
    });
  });

  describe("when database operation fails", () => {
    it("should propagate the error", async () => {
      const mockUser = {
        name: "John",
        userName: "John123",
        email: "test@example.com",
        password: "Example@123",
      };

      const error = new Error("Database connection failed");
      userModel.findOne.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
      userModel.create.mockRejectedValue(error);
      await expect(createUser(mockUser)).rejects.toThrow(
        "Database connection failed",
      );

      expect(userModel.findOne).toHaveBeenCalledTimes(2);
      expect(userModel.create).toHaveBeenCalledTimes(1);
    });
  });

  });

  

  describe("Error Handling", () => {

    describe("when email is already registered", () => {});

    describe("when username is already registered", () => {});

    describe("when database lookup fails", () => {});

    describe("when database creation fails", () => {});

    describe("when unexpected errors occur", () => {});

  });

});