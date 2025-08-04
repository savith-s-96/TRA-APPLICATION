// src/tests__/testProcessWorker.test.js
const { processTask } = require('../workers/taskProcessWorker');
const db = require('../config/db');

// ✅ Mock DB
jest.mock('../config/db', () => {
  const mockDb = jest.fn(() => mockDb);
  mockDb.where = jest.fn(() => mockDb);
  mockDb.update = jest.fn(() => Promise.resolve(1));
  return mockDb;
});

jest.setTimeout(15000); // 15 seconds

// ✅ Mock global.io
global.io = { emit: jest.fn() };

describe("Task Process Worker", () => {
  it("should process a task and update the database", async () => {
    const fakeJob = { data: { taskId: 123 } };

    await processTask(fakeJob);

    expect(db).toHaveBeenCalledWith("tasks");
    expect(db.where).toHaveBeenCalledWith("task_id", 123);
    expect(db.update).toHaveBeenCalledWith({ status: "completed" });
    expect(global.io.emit).toHaveBeenCalledWith("taskUpdated", { taskId: 123, status: "completed" });
  });
});
