import { ObjectId } from "mongodb";
import { Train, type TrainClass, type TrainDoc } from "./train.model.js";

export type CreateTrainInput = {
  name: string;
  number: string;
  fromStationId: string;
  toStationId: string;
  departureTime: string;
  arrivalTime: string;
  classes: TrainClass[];
  operatorId: string;
};

const createTrain = async (input: CreateTrainInput): Promise<TrainDoc> => {
  const now = new Date();
  const doc: TrainDoc = {
    _id: new ObjectId(),
    name: input.name.trim(),
    number: input.number.trim(),
    fromStationId: new ObjectId(input.fromStationId),
    toStationId: new ObjectId(input.toStationId),
    departureTime: input.departureTime,
    arrivalTime: input.arrivalTime,
    classes: input.classes,
    operatorId: input.operatorId,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  await Train.insertOne(doc);
  return doc;
};

const getTrainsByOperator = async (operatorId: string): Promise<TrainDoc[]> => {
  return Train.find({ operatorId }).sort({ createdAt: -1 }).toArray();
};

const getTrainById = async (id: string): Promise<TrainDoc | null> => {
  return Train.findOne({ _id: new ObjectId(id) });
};

export const trainService = {
  createTrain,
  getTrainsByOperator,
  getTrainById,
};
