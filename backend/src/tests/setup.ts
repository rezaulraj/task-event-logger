import mongoose from "mongoose";

export const connectTestDB = async () => {
  const testUri = process.env.MONGO_URI_TEST;

  if (!testUri) {
    throw new Error("MONGO_URI_TEST is missing in .env.test");
  }

  await mongoose.connect(testUri);
};

export const clearTestDB = async () => {
  if (mongoose.connection.readyState !== 1) return;

  const collections = mongoose.connection.collections;

  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
};

export const closeTestDB = async () => {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.close();
  }
};
