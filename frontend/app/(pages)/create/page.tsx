"use client";

import api from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { LuArrowLeft } from "react-icons/lu";

export default function CreatePage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required!");
      return;
    }
    setLoading(true);
    try {
      await api.post("/notes", {
        title,
        content,
      });
      toast.success("Note created successfully!");
      router.push("/");
    } catch (error: any) {
      console.log("Error creating note", error);
      if (error.response.status === 429) {
        toast.error("Too many requests, please try again later");
      } else {
        toast.error("Failed to create note");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center p-8">
      <div className="w-full max-w-lg h-full flex flex-col gap-8">
        <Link href={"/"} className="w-fit h-fit flex items-center gap-1">
          <LuArrowLeft className="text-lg" />
          Back to Notes
        </Link>
        <div className="w-full h-fit flex flex-col gap-8 p-8 rounded-2xl bg-neutral-200/50">
          <h1 className="text-xl font-semibold">Create New Note</h1>
          <form
            onSubmit={handleSubmit}
            className="w-full h-fit flex flex-col gap-4"
          >
            <div className="w-full h-fit flex flex-col gap-2">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                placeholder="Note title..."
                spellCheck="false"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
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
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-5 rounded-xl resize-none bg-neutral-200"
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-fit h-fit flex self-end px-6 py-3 rounded-full disabled:bg-neutral-300 bg-neutral-200"
            >
              {loading ? "Creating..." : "Create Note"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
