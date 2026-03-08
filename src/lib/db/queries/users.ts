import { db } from "..";
import { users } from "../schema";
import { eq } from "drizzle-orm";

// create a new user with the given name and return the created user
export async function createUser(name: string) {
  const [result] = await db
    .insert(users)
    .values({ name: name })
    .returning();

  return result;
}
// get a user by their name and return the user
export async function getUserByName(name: string) {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.name, name));

  return result[0]; // <-- important
}
// delete all users from the database
export async function deleteAllUsers() {
  await db.delete(users); 
}

// get all users from the database and return them ordered by createdAt ascending
export async function getUsers() {
  const result = await db
    .select()
    .from(users)
    .orderBy(users.createdAt); // order by createdAt ascending
  return result;
}
export{users};