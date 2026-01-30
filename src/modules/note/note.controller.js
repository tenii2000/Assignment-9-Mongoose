import { Router } from "express";
import { authMiddleware } from '../../middleware/auth_middleware/auth.middleware.js'

import { successResponse } from "../../common/utils/response/success.response.js";
import { createNote, replaceNote, updateNote , updateAllTitles ,deleteNote,paginateSort ,getNoteById ,getNoteByContent,noteWithUser,aggregateNotes,deleteAllNotes} from "./note.service.js";

const router = Router();
router.post('/', authMiddleware, async (req, res, next) => {
    const result = await createNote({ userId: req.user.userId, ...req.body })
    return successResponse({ res, status: 201, message: "Note created", data: result })
})

router.patch("/all", authMiddleware, async (req, res, next) => {
    const result = await updateAllTitles({ userId: req.user.userId, title:req.body.title });
    return successResponse({ res, message: "All notes updated", data: result })
})
router.patch("/:noteId", authMiddleware, async (req, res, next) => {
    const result = await updateNote({ userId: req.user.userId, noteId: req.params.noteId, updates: req.body });
    return successResponse({ res, message: "Note updated successfully", data: result })
})
router.put("/replace/:noteId", authMiddleware, async (req, res, next) => {
    const result = await replaceNote({ userId: req.user.userId, noteId: req.params.noteId, body: req.body });
    return successResponse({ res, message: "Note replaced successfully", data: result })
})

router.get("/paginate-sort", authMiddleware, async (req, res, next) => {
    const result = await paginateSort({ userId: req.user.userId,page:req.query.page,limit:req.query.limit });
    return successResponse({ res, message: "Notes ", data: result })
})
router.get("/note-by-content", authMiddleware, async (req, res, next) => {
    const result = await getNoteByContent({ userId: req.user.userId,content:req.query.content });
    return successResponse({ res, message: "Note ", data: result })
})
router.get("/aggregate", authMiddleware, async (req, res, next) => {
    const result = await aggregateNotes({ userId: req.user.userId, title:req.query.title });
    return successResponse({ res, message: "Notes", data: result })
})
router.get("/note-with-user", authMiddleware, async (req, res, next) => {
    const result = await noteWithUser({ userId: req.user.userId});
    return successResponse({ res, message: "Notes ", data: result })
})
router.delete("/", authMiddleware, async (req, res, next) => {
    const result = await deleteAllNotes({ userId: req.user.userId});
    return successResponse({ res, message: "Deleted",data:result})
})
router.delete("/:noteId", authMiddleware, async (req, res, next) => {
    const result = await deleteNote({ userId: req.user.userId, noteId: req.params.noteId });
    return successResponse({ res, message: "Note deleted successfully", data: result })
})
router.get("/:noteId", authMiddleware, async (req, res, next) => {
    const result = await getNoteById({ userId: req.user.userId,noteId:req.params.noteId });
    return successResponse({ res, message: "Note ", data: result })
})







export default router;