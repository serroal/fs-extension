import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useNotify from "../hooks/useNotify";
import blogService from "../services/blogs";

export const useBlogs = () => {
  const queryClient = useQueryClient();
  const { showNotification } = useNotify();

  const { isPending, isError, data } = useQuery({
    queryKey: ["blogs"],
    queryFn: blogService.getAll,
    refetchOnWindowFocus: false,
  });

  const newBlogMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: (newBlog) => {
      const blogs = queryClient.getQueryData(["blogs"]);
      queryClient.setQueryData(["blogs"], [...blogs, newBlog]);
      showNotification({
        text: `a new blog ${newBlog.title} by ${newBlog.author} added`,
        type: "success",
      });
    },
    onError: (error) => {
      showNotification({
        text: error.response?.data?.error ?? error.message,
        type: "error",
      });
    },
  });

  const updateBlogMutation = useMutation({
    mutationFn: ({ id, blog }) => blogService.update(id, blog),
    onSuccess: (updatedBlog) => {
      const blogs = queryClient.getQueryData(["blogs"]);
      const updatedBlogs = blogs.map((b) =>
        b.id === updatedBlog.id ? updatedBlog : b,
      );
      queryClient.setQueryData(["blogs"], updatedBlogs);
    },
    onError: (error) => {
      showNotification({
        text: error.response?.data?.error ?? error.message,
        type: "error",
      });
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: blogService.remove,
    onSuccess: (data, blogId) => {
      const blogs = queryClient.getQueryData(["blogs"]);
      const updatedBlogs = blogs.filter((b) => b.id !== blogId);
      queryClient.setQueryData(["blogs"], updatedBlogs);
    },
    onError: (error) => {
      showNotification({
        text: error.response?.data?.error ?? error.message,
        type: "error",
      });
    },
  });

  return {
    blogs: (data ?? []).toSorted((a, b) => b.likes - a.likes),
    isPending,
    isError,
    addBlog: (blog) => newBlogMutation.mutateAsync(blog),
    addLike: (blog) =>
      updateBlogMutation.mutateAsync({
        id: blog.id,
        blog: {
          ...blog,
          likes: blog.likes + 1,
        },
      }),
    deleteBlog: (blog) => deleteBlogMutation.mutateAsync(blog.id),
  };
};
