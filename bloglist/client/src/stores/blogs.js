import { create } from "zustand";
import blogService from "../services/blogs";

const useBlogsStore = create((set, get) => ({
  blogs: [],
  actions: {
    addLike: async (id) => {
      const blog = get().blogs.find((b) => b.id === id);
      const updated = await blogService.update(id, {
        ...blog,
        likes: blog.likes + 1,
      });
      set((state) => ({
        blogs: state.blogs
          .map((blog) => (blog.id === id ? updated : blog))
          .toSorted((a, b) => b.likes - a.likes),
      }));
    },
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
    deleteBlog: async (id) => {
      await blogService.remove(id);
      set((state) => ({
        blogs: state.blogs.filter((b) => b.id !== id),
      }));
    },
    addComment: async (id, comment) => {
      const updated = await blogService.addComment(id, comment);
      set((state) => ({
        blogs: state.blogs.map((blog) => (blog.id === id ? updated : blog)),
      }));
    },
  },
}));

export const useBlogs = () => useBlogsStore((state) => state.blogs);

export const useBlogsActions = () => useBlogsStore((state) => state.actions);
