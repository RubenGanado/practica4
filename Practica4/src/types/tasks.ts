import { ObjectId } from "mongodb"






export type Task ={
  _id?: ObjectId;
  title: string;
  projectId: ObjectId;
  assignedTo?: ObjectId;
  status: String;
  priority: String;
  dueDate: String;
};