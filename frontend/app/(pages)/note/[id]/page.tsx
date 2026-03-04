"use client";

import api from "@/lib/axios";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuArrowLeft, LuTrash2 } from "react-icons/lu";

interface Note {
  title: string;
  content: string;
}

export default function NoteDetailsPage() {
  const [note, setNote] = useState<Note>({ title: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const router = useRouter();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error fetching note", error);
        toast.error("Failed to fetch the note");
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`notes/${id}`);
      toast.success("Note deleted successfully");
      router.push("/");
    } catch (error) {
      console.log("Error deleting the note", error);
      toast.error("Failed to delete the note");
    }
  };

  const handleSave = async () => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("All fields are required!");
      return;
    }
    setSaving(true);
    try {
      await api.put(`notes/${id}`, note);
      toast.success("Note updated successfully!");
      router.push("/");
    } catch (error) {
      console.log("Error saving the note", error);
      toast.error("Failed to update the note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full h-full flex flex-1 items-center justify-center">
        <p className="text-lg font-semibold">Loading Note...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center p-8">
      <div className="w-full max-w-lg h-full flex flex-col gap-8">
        <div className="w-full h-fit flex items-center justify-between gap-8">
          <Link href={"/"} className="w-fit h-fit flex items-center gap-1">
            <LuArrowLeft className="text-lg" />
            Back to Notes
          </Link>
          <button
            onClick={handleDelete}
            className="w-fit h-fit flex items-center gap-2.5 ps-4 pe-6 py-3 rounded-full bg-rose-200 text-rose-500"
          >
            <LuTrash2 className="text-lg" />
            Delete Note
          </button>
        </div>
        <div className="w-full h-fit flex flex-col gap-8 p-8 rounded-2xl bg-neutral-200/50">
          <div className="w-full h-fit flex flex-col gap-4">
            <div className="w-full h-fit flex flex-col gap-2">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                placeholder="Note title..."
                spellCheck="false"
                value={note.title}
                onChange={(e) => setNote({ ...note, title: e.target.value })}
                className="w-full px-5 py-3 rounded-xl bg-neutral-200"
              />
            </div>
            <div className="w-full h-fit flex flex-col gap-2">
              <label htmlFor="content">Content</label>
              <textarea
                id="content"
                placeholder="Write your note here..."
                spellCheck="false"
                rows={5}
                value={note.content}
                onChange={(e) => setNote({ ...note, content: e.target.value })}
                className="w-full p-5 rounded-xl resize-none bg-neutral-200"
              ></textarea>
            </div>
            <button
              disabled={saving}
              onClick={handleSave}
              className="w-fit h-fit flex self-end px-6 py-3 rounded-full disabled:bg-neutral-300 bg-neutral-200"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
