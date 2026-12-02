import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import BlogForm from "./BlogForm";

const mocks = vi.hoisted(() => ({
  addBlog: vi.fn(),
}));

vi.mock("../hooks/useBlogs", () => ({
  useBlogs: () => ({ addBlog: mocks.addBlog }),
}));

describe("<BlogForm />", () => {
  beforeEach(() => {
    mocks.addBlog.mockReset().mockResolvedValue(undefined);
  });

  test("submits the blog", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <BlogForm />
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText("title"), "test title");
    await user.type(screen.getByLabelText("author"), "test author");
    await user.type(screen.getByLabelText("url"), "http://testurl");
    await user.click(screen.getByRole("button", { name: "create" }));

    expect(mocks.addBlog).toHaveBeenCalledWith({
      title: "test title",
      author: "test author",
      url: "http://testurl",
    });
  });
});
