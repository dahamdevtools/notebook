"use client";

import { LuNotebook, LuSquarePen, LuTrash2 } from "react-icons/lu";
import RateLimited from "./components/RateLimited";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import api from "@/lib/axios";

interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

export default function Home() {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error: any) {
        console.log("Error fetching data");
        if (error.response.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  const handleDelete = async (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted successfully!");
    } catch (error) {
      console.log("Error in handleDelete", error);
      toast.error("Failed to delete the note");
    }
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center gap-8 p-8">
      {isRateLimited && (
        <div className="w-full h-full flex flex-1">
          <RateLimited />
        </div>
      )}
      {loading && (
        <div className="w-full h-full flex items-center justify-center">
          <p className="text-lg font-semibold">Loading Notes...</p>
        </div>
      )}
      {!loading && !isRateLimited && notes.length === 0 && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-full max-w-md h-fit flex flex-col items-center gap-6">
            <div className="w-20 aspect-square flex items-center justify-center shrink-0 rounded-full border-6 border-neutral-300 bg-neutral-200 text-neutral-500">
              <LuNotebook className="text-3xl" />
            </div>
            <p className="text-xl font-semibold">No notes yet</p>
            <p className="text-center">
              Ready to organize your thoughts? Create your first note to get
              started on you journey!
            </p>
            <Link
              href={"/create"}
              className="w-fit h-fit px-6 py-3 rounded-full disabled:bg-neutral-300 bg-neutral-200"
            >
              Create Your First Note
            </Link>
          </div>
        </div>
      )}
      {!loading && !isRateLimited && notes.length > 0 && (
        <div className="w-full h-full flex flex-1 flex-col">
          <div className="w-full h-fit grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {notes.map((note) => (
              <Link
                href={`/note/${note._id}`}
                key={note._id}
                className="w-full h-full flex flex-col justify-between gap-6 p-8 pb-0 rounded-r-2xl border-s-6 border-neutral-200 bg-neutral-200/50"
              >
                <div className="w-full h-fit flex flex-col gap-3">
                  <h3 className="text-xl text-ellipsis line-clamp-2 font-semibold">
                    {note.title}
                  </h3>
                  <p className="text-ellipsis line-clamp-3">{note.content}</p>
                </div>
                <div className="w-full h-fit flex items-center justify-between py-6 border-t border-neutral-200">
                  <p>
                    {new Date(note.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <div className="w-fit h-fit flex items-center gap-3 text-lg">
                    <LuSquarePen />
                    <button onClick={(e) => handleDelete(e, note._id)}>
                      <LuTrash2 className="text-rose-400" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
