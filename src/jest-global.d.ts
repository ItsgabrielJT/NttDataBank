declare global {
  namespace jest {
    interface Mock<T = any> {
      (...args: any[]): T;
    }

    interface MockFunction<T = any> extends Mock<T> {
      mockImplementation(fn: (...args: any[]) => T): Mock<T>;
      mockReturnValue(value: T): Mock<T>;
      mockResolvedValue(value: T): Mock<Promise<T>>;
      mockRejectedValue(value: any): Mock<Promise<T>>;
    }
  }

  const jest: {
    fn: <T = any>() => jest.MockFunction<T>;
    spyOn: <T extends object, M extends keyof T>(object: T, method: M) => jest.MockFunction<T[M]>;
    clearAllMocks: () => void;
    resetAllMocks: () => void;
    restoreAllMocks: () => void;
  };

  const describe: jest.Describe;
  const it: jest.It;
  const test: jest.It;
  const expect: jest.Expect;
  const beforeEach: jest.Lifecycle;
  const afterEach: jest.Lifecycle;
  const beforeAll: jest.Lifecycle;
  const afterAll: jest.Lifecycle;
}

export {};
