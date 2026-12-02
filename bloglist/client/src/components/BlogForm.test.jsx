import { render, screen } from "@testing-library/react";
import { BrowserRouter as Router } from "react-router-dom";
import userEvent from "@testing-library/user-event";

import BlogForm from "./BlogForm";

const storeMocks = vi.hoisted(() => ({
  addBlog: vi.fn(),
}));

vi.mock("../stores/blogs", () => ({
  useBlogsActions: () => ({
    addBlog: storeMocks.addBlog,
  }),
}));

describe("<BlogForm />", () => {
  test("submitting the form calls the store action with the blog details", async () => {
    const user = userEvent.setup();

    render(
      <Router>
        <BlogForm />
      </Router>,
    );

    const titleInput = screen.getByLabelText("title");
    const authorInput = screen.getByLabelText("author");
    const urlInput = screen.getByLabelText("url");
    const sendButton = screen.getByText("create");

    await user.type(titleInput, "test title");
    await user.type(authorInput, "test author");
    await user.type(urlInput, "http://testurl");
    await user.click(sendButton);

    expect(storeMocks.addBlog).toHaveBeenCalledWith({
      title: "test title",
      author: "test author",
      url: "http://testurl",
    });
  });
});
