import { create } from "zustand";
import blogService from "../services/blogs";

const useBlogsStore = create((set) => ({
  blogs: [],
  actions: {
    /*addVote: async id => {
      const anecdote = get().anecdotes.find(a => a.id === id)
      const updated = await anecdoteService.update(
        id, { ...anecdote, votes: anecdote.votes + 1 }
      )
      set(
        state => ({ 
          anecdotes: state.anecdotes.map(anecdote => 
            anecdote.id === id ? updated : anecdote
          ).toSorted((a, b) => b.votes - a.votes)
        })
      )
    },*/
    addBlog: async (blog) => {
      const createdBlog = await blogService.create(blog);
      set((state) => ({ blogs: [...state.blogs, createdBlog] }));
    },
    initialize: async () => {
      const blogs = await blogService.getAll();
      set(() => ({
        blogs: blogs.toSorted((a, b) => b.likes - a.likes),
      }));
    },
    /*deleteAnecdote: async id => {
      await anecdoteService.remove(id)
      set((state) =>({ anecdotes: state.anecdotes.filter( a => a.id !== id )}))
    }*/
  },
}));

export const useBlogs = () => useBlogsStore((state) => state.blogs);

export const useBlogsActions = () => useBlogsStore((state) => state.actions);
