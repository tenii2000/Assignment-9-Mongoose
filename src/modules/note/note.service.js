import { NoteModel } from "../../DB/model/note.model.js";
import { ErrorException, NotFoundErrorException } from "../../common/utils/response/error.response.js";


export const createNote = async ({ userId, title, content }) => {
  return await NoteModel.create({ userId, title, content });
};

export const updateNote = async ({ userId, noteId, updates }) => {
  const note = await NoteModel.findOneAndUpdate({ _id: noteId, userId }, updates, { new: true });
  //findOneAndUpdate is handling (ownership and and existing note )
  if (!note) NotFoundErrorException("Note not found or not owner ");
  return {note};
};

export const replaceNote = async ({ userId, noteId, body }) => {
  const note = await NoteModel.findOneAndReplace({ _id: noteId, userId },{ title: body.title, content: body.content, userId },{ new: true }
  );
  
  if (!note) NotFoundErrorException("Note not found or not owner");
  return note;
};

export const updateAllTitles = async ({ userId, title }) => {
  const result = await NoteModel.updateMany({ userId }, { title });
  if (result.matchedCount === 0) NotFoundErrorException("No notes found");
  return { matched: result.matchedCount, modified: result.modifiedCount };
};

export const deleteNote = async ({ userId, noteId }) => {
  const note = await NoteModel.findOneAndDelete({ _id: noteId, userId });
  if (!note) NotFoundErrorException("Note not found or not owner");
  return {"deleted Note":note};
};

export async function paginateSort({ userId, page = 1, limit=5 }) {
  page = Number(page);
  limit = Number(limit);
  const skip = (page - 1) * limit;
  const notes = await NoteModel.find({ userId }).sort({ createdAt: -1 }).skip(skip).limit(limit);
  if (notes.length === 0) {
    NotFoundErrorException('Not found notes');
  }
  return notes;
}
export const getNoteById = async ({ userId, noteId }) => {
  const note = await NoteModel.findOne({ _id: noteId, userId });
  if (!note) NotFoundErrorException("Note not found or not owner");
  return note;
};

export const getNoteByContent = async ({ userId, content }) => {
  const note = await NoteModel.findOne({ userId, content });
  if (!note) NotFoundErrorException("No note found or not owner");
  return note;
};

export const noteWithUser = async ({ userId }) => {
  return await NoteModel.find({ userId })
    .select("title userId createdAt")
    .populate("userId", "email");
};


export const aggregateNotes = async ({ userId, title }) => {
  const match = { userId };
  if (title){
     match.title = { $regex: title, $options: "i" };
  }

  return await NoteModel.aggregate([
    { $match: match },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        content: 1,
        createdAt: 1,
        user: { email: "$user.email" }
      }
    },
    { $sort: { createdAt: -1 } }
  ]);
};


export const deleteAllNotes = async ({ userId }) => {
  const result = await NoteModel.deleteMany({ userId });
  return { deletedCount: result.deletedCount };
};