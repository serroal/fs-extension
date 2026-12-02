import { useNavigate } from "react-router-dom";
import { Link, Button, Box, Stack, Typography, TextField } from "@mui/material";
import { useBlogsActions } from "../stores/blogs";
import { useNotificationActions } from "../stores/notification";
import { useUser } from "../stores/user";

const Blog = ({ blog }) => {
  const navigate = useNavigate();
  const { addLike, deleteBlog, addComment } = useBlogsActions();
  const { showNotification } = useNotificationActions();
  const user = useUser();

  const handleLike = async () => {
    try {
      await addLike(blog.id);
    } catch (error) {
      showNotification({
        text: error.response.data.error,
        type: "error",
      });
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      try {
        await deleteBlog(blog.id);
        navigate("/");
      } catch (error) {
        showNotification({
          text: error.response.data.error,
          type: "error",
        });
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await addComment(blog.id, event.target.comment.value);
      event.target.reset();
    } catch (error) {
      showNotification({
        text: error.response.data.error,
        type: "error",
      });
    }
  };

  if (!blog) {
    return null;
  }

  return (
    <Box
      component="section"
      sx={{
        p: 3,
        mt: 3,
        border: "1px solid silver",
        boxShadow: "2px 2px 2px 1px rgba(0, 0, 0, 0.2)",
        borderRadius: 1,
      }}
    >
      <Typography variant="h4" component="h3" gutterBottom>
        {blog.title}
      </Typography>
      <Typography variant="h6" color="textSecondary" gutterBottom>
        by {blog.author}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <Link href={blog.url} target="_blank">
          {blog.url}
        </Link>
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        {blog.user ? `Added by ${blog.user.name}` : ""}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 1 }}>
        <Typography variant="body1">
          <span data-testid="likes">{blog.likes}</span> likes
        </Typography>
        {user && (
          <Button onClick={handleLike} variant="outlined">
            like
          </Button>
        )}
        {blog.user && user && user.username === blog.user.username && (
          <Button onClick={handleDelete} variant="outlined" color="error">
            remove
          </Button>
        )}
      </Stack>
      <h3>comments</h3>
      {user && (
        <form onSubmit={handleSubmit}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mt: 1 }}
          >
            <TextField
              label="add a comment"
              name="comment"
              size="small"
              margin="dense"
            />
            <Button type="submit" variant="contained">
              add comment
            </Button>
          </Stack>
        </form>
      )}
      <ul>
        {blog.comments.map((comment) => (
          <li key={comment}>{comment}</li>
        ))}
      </ul>
    </Box>
  );
};

export default Blog;
