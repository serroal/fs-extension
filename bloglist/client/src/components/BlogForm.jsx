import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import { useBlogsActions } from "../stores/blogs";
import { useNotificationActions } from "../stores/notification";

const BlogForm = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");
  const navigate = useNavigate();
  const { addBlog: createBlog } = useBlogsActions();
  const { showNotification } = useNotificationActions();

  const addBlog = async (event) => {
    event.preventDefault();
    try {
      await createBlog({ title, author, url });
      showNotification({
        text: `a new blog ${title} by ${author} added`,
        type: "success",
      });
      setTitle("");
      setAuthor("");
      setUrl("");
      navigate("/");
    } catch (error) {
      showNotification({
        text: error.response.data.error,
        type: "error",
      });
    }
  };

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={addBlog} style={{ width: 500 }}>
        <div>
          <TextField
            label="title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            size="small"
            margin="dense"
            fullWidth
          />
        </div>
        <div>
          <TextField
            label="author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            size="small"
            margin="dense"
            fullWidth
          />
        </div>
        <div>
          <TextField
            label="url"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            size="small"
            margin="dense"
            fullWidth
          />
        </div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
          create
        </Button>
      </form>
    </div>
  );
};

export default BlogForm;
