import { Link, Button, Box, Stack, Typography } from "@mui/material";

const User = ({ user }) => {
  if (!user) {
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
        {user.name}
      </Typography>
      <Typography variant="h6" gutterBottom>
        added blogs
      </Typography>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </Box>
  );
};

export default User;
