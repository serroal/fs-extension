import { Alert } from "@mui/material";
import useNotify from "../hooks/useNotify";

const Notification = () => {
  const { content } = useNotify();

  if (content === null) {
    return null;
  }

  return (
    <Alert style={{ marginTop: 10, marginBottom: 10 }} severity={content.type}>
      {content.text}
    </Alert>
  );
};

export default Notification;
